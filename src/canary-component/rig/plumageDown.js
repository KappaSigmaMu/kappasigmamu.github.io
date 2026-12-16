export const downPars = /* glsl */ `
  float downFiber(vec2 uv) {
    #ifndef PLUMAGE_LOW
      if (uMaxDpr > 0.0) {
        // Split elongated footprints along the longer screen axis so the
        // receding flank keeps its transverse detail without a negative mip bias.
        vec2 dx = dFdx(uv), dy = dFdy(uv);
        float xx = dot(dx, dx), yy = dot(dy, dy);
        float ratio = min(xx, yy) / max(max(xx, yy), 1e-12);
        if (ratio < 0.64) {
          vec2 major = xx > yy ? dx : dy;
          vec2 minor = xx > yy ? dy : dx;
          float spread = 0.5 * (1.0 - smoothstep(0.25, 0.64, ratio));
          vec2 offset = 0.5 * spread * major;
          major *= 1.0 - spread;
          float a = textureGrad(uDownTexture, uv - offset, major, minor).r;
          float b = textureGrad(uDownTexture, uv + offset, major, minor).r;
          return clamp((0.5 * (a + b) - 0.515) * 12.0, -2.4, 2.0);
        }
        return clamp((textureGrad(uDownTexture, uv, dx, dy).r - 0.515) * 12.0, -2.4, 2.0);
      }
    #endif
    return clamp((texture2D(uDownTexture, uv).r - 0.515) * 12.0, -2.4, 2.0);
  }

  void shadeDown(inout vec3 color, inout float height) {
    vec3 p = vPlumagePosition;
    float x = p.x - 0.5 * uPlumageExtent.x;
    float side = abs(x);
    float sweep = 0.53 - p.z;
    float folded = smoothstep(0.085, 0.112, side)
      * (1.0 - smoothstep(0.145, 0.20, abs(sweep)))
      * (1.0 - smoothstep(0.065, 0.12, abs(p.y - 0.35 + 0.30 * sweep)));
    float covert = max(folded, smoothstep(0.08, 0.88, vPlumageContour.x));
    vec2 face = p.zy - vec2(0.887, 0.559);
    float cheek = 1.0 - smoothstep(0.012, 0.065, length(face + vec2(0.026, 0.026)));
    float belly = 1.0 - smoothstep(0.245, 0.41, p.y + 0.42 * side - 0.21 * (p.z - 0.58));
    float mantle = (1.0 - smoothstep(0.68, 0.86, p.z)) * smoothstep(0.29, 0.46, p.y);
    float crown = smoothstep(0.48, 0.60, p.y) * smoothstep(0.69, 0.84, p.z);
    color = mix(vec3(0.99, 0.755, 0.022), vec3(0.88, 0.565, 0.016), mantle);
    color = mix(color, vec3(1.0, 0.825, 0.065), crown);
    color = mix(color, vec3(1.0, 0.89, 0.24), max(belly, cheek * 0.46));
    color = mix(color, vec3(0.90, 0.65, 0.045), covert * 0.68);
    #ifdef PLUMAGE_LOW
      vec2 uv = vec2(x + 0.84 * p.y - 0.4 * p.z, p.z + 0.54 * p.y - 1.5 * x * x);
      float fiber = downFiber(uv * vec2(4.2, 2.7)) * uPlumageDetail;
      color *= 1.0 + vec3(0.068, 0.095, 0.11) * fiber;
      height = 0.0;
    #else
      // The photograph's overlapping tips point toward decreasing V. Fan them
      // out below the throat and turn them back over the crown toward the nape.
      float throat = max(face.y + 0.13, 0.0);
      float brow = max(face.x + 0.16, 0.0);
      vec2 groom = face + vec2(brow * brow, throat * throat) * 2.4;
      vec2 breast = vec2(x * (1.0 + 0.68 * face.y + 1.6 * throat),
                         groom.x + groom.y * (0.84 - 0.58 * crown) - 2.8 * x * x);
      vec2 flank = vec2(groom.y - 0.46 * groom.x - 0.44 * groom.x * groom.x,
                        groom.x + 0.47 * groom.y - 0.68 * groom.y * groom.y);
      vec2 wing = vec2(p.y - 0.35 + 0.32 * sweep + 0.70 * sweep * sweep + 0.55 * side,
                       sweep + 0.76 * side - 0.30 * p.y);

      float lateral = smoothstep(0.28, 0.86, abs(vPlumageNormal.x));
      float front = downFiber(breast * vec2(3.75, 2.85) + vec2(0.66, 0.18));
      float outer = downFiber(flank * vec2(3.65, 2.8) + vec2(0.47, 0.32));
      float coverts = downFiber(wing * vec2(2.65, -2.3) + vec2(0.28, 0.51));
      float tract = mix(mix(front, outer, lateral), coverts, covert);

      // Let the photographed clefts recess and warm the bases, rather than
      // drawing a regular rim around each feather.
      float recess = smoothstep(0.12, 1.65, -tract);
      float tip = smoothstep(0.08, 1.35, tract);
      float relief = (1.0 - 0.32 * crown) * uPlumageDetail;
      color *= 1.0 + (vec3(0.061, 0.074, 0.082) * tract
        - vec3(0.033, 0.066, 0.088) * recess) * relief;
      color += vec3(0.018, 0.031, 0.045) * tip * relief;

      vec2 wisps = vec2(x + flank.x, flank.y - 1.6 * x * x) * vec2(9.4, 2.1);
      vec2 footprint = fwidth(wisps);
      float resolved = 1.0 - smoothstep(0.012, 0.052, max(footprint.x, footprint.y));
      float fine = downFiber(wisps + vec2(0.19, 0.73))
        * resolved * (1.0 - 0.76 * covert) * uPlumageDetail;
      color *= 1.0 + 0.038 * fine;
      height = (0.00014 * tract + 0.00012 * tip - 0.00019 * recess) * relief
        + 0.000052 * fine;
      if (uMaxDpr > 0.0) {
        // A tighter, lengthwise grain follows each tract, including the folded wing.
        float chestGrain = downFiber(breast * vec2(15.5, 3.2) + vec2(0.17, 0.61));
        float sideGrain = downFiber(flank * vec2(14.5, 3.0) + vec2(0.32, 0.18));
        float wingGrain = downFiber(wing * vec2(11.5, -2.5) + vec2(0.58, 0.71));
        float grain = mix(mix(chestGrain, sideGrain, lateral), wingGrain, covert);
        float strands = grain * (0.65 + 0.35 * tip) * relief;
        color *= 1.0 + vec3(0.048, 0.058, 0.065) * strands
          - vec3(0.018, 0.035, 0.046) * recess * relief;
        height += 0.000075 * strands + 0.00006 * (tip - recess) * relief;
      }
    #endif
  }
`
