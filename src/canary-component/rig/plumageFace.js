export const facePars = /* glsl */ `
  void shadeFace(inout vec3 color, inout float height, inout float rough,
    out float eye, out float beak, out float glint) {
    eye = 0.0;
    beak = 0.0;
    glint = 0.0;
    vec3 p = vPlumagePosition;
    vec2 pixel = fwidth(p.zy);
    if (p.z < 0.86 || p.y < 0.46) return;

    float side = abs(p.x - 0.5 * uPlumageExtent.x);
    if (p.z < 0.92) {
      vec2 q = (p.zy - vec2(0.887, 0.559)) / vec2(0.0094, 0.0102);
      float radius = length(q);
      float aa = clamp(57.0 * max(pixel.x, pixel.y), 0.035, 0.85);
      float socket = smoothstep(0.031, 0.046, side);
      eye = socket * (1.0 - smoothstep(1.0 - aa, 1.0 + aa, radius));
      float lid = socket * (1.0 - smoothstep(1.17 - aa, 1.23 + aa, radius));
      float shade = socket * (1.0 - smoothstep(1.08, 1.65 + aa, radius));
      color *= 1.0 - shade * 0.29;
      vec3 rim = mix(vec3(0.51, 0.31, 0.105), vec3(0.105, 0.048, 0.012),
        smoothstep(-0.85, 0.5, q.y));
      color = mix(color, rim, lid * 0.85);
      float iris = smoothstep(0.50 - aa, 0.66 + aa, radius)
        * (1.0 - smoothstep(0.78 - aa, 0.97 + aa, radius));
      float lidShadow = smoothstep(-0.48, 0.68, q.y);
      vec3 globe = vec3(0.002, 0.0016, 0.0013)
        + iris * (1.0 - 0.76 * lidShadow) * vec3(0.049, 0.022, 0.007);
      float membrane = 0.0;
      if (uBlink > 0.0 && eye > 0.0) {
        // Both eyes face the beak along +z. Bow the leading edge toward the rear.
        float span = 1.0 + aa;
        float softness = aa + 0.045;
        float front = (1.0 - 2.0 * uBlink) * (span + softness);
        float across = q.x + 0.28 * q.y * q.y / span;
        membrane = smoothstep(-softness, softness, across - front);
        vec3 film = vec3(0.105, 0.125, 0.13) * (1.0 - 0.42 * lidShadow);
        globe = mix(globe, film, 0.62 * membrane);
      }
      color = mix(color, globe, eye);
      rough = mix(rough, 0.20 + 0.14 * aa + 0.19 * membrane, eye);
      height = mix(height, -0.00034, lid);
      float dome = saturate(1.0 - radius * radius);
      height += eye * 0.0026 * dome * (1.35 - 0.35 * dome);

      // Broaden the corneal reflection as it falls below a pixel, preserving its energy.
      vec2 light = q - vec2(0.29, 0.36);
      float variance = 0.026 + 0.55 * aa * aa;
      glint = eye * (0.042 / variance) * exp2(-dot(light, light) / variance);
      #ifndef PLUMAGE_LOW
        float sky = smoothstep(0.02 - aa, 0.52 + aa, q.y + 0.28 * q.x * q.x)
          * (1.0 - smoothstep(0.56, 0.98 + aa, radius));
        glint += eye * 0.048 * sky * uPlumageDetail;
      #endif
      glint *= 1.0 - 0.88 * membrane;
      return;
    }

    float root = 0.934 + 0.32 * abs(p.y - 0.522) - 0.19 * side;
    float aa = clamp(0.55 * (pixel.y + 0.34 * pixel.x), 0.00025, 0.004);
    beak = smoothstep(root - 0.006, root + 0.004, p.z) * smoothstep(0.92, 0.927, p.z);
    float t = saturate((p.z - 0.93) / 0.053);
    float jaw = p.y - (0.521 - 0.009 * t * t);
    float lower = 1.0 - smoothstep(-aa, aa, jaw);
    float seam = (1.0 - smoothstep(0.0003, 0.00145 + aa, abs(jaw)))
      * (1.0 - smoothstep(0.72, 0.97, t)) / (1.0 + 430.0 * aa);
    vec2 pore = p.zy - vec2(0.946, 0.534);
    pore.y += 0.32 * pore.x;
    float distanceToPore = length(pore * vec2(0.56, 1.0));
    float flank = smoothstep(0.004, 0.012, side) / (1.0 + 240.0 * aa);
    float nostril = (1.0 - smoothstep(0.001, 0.0025 + aa, distanceToPore)) * flank;
    vec3 horn = mix(vec3(0.79, 0.435, 0.26), vec3(0.89, 0.657, 0.46), t);
    float ridge = (1.0 - smoothstep(0.0, 0.014, side)) * (1.0 - lower);
    float relief = 0.00018 * ridge;
    horn += vec3(0.055, 0.068, 0.052) * ridge;
    #ifndef PLUMAGE_LOW
      float rim = (1.0 - smoothstep(0.002, 0.0039 + aa, distanceToPore))
        * flank * uPlumageDetail;
      float grain = sin(1040.0 * jaw + 4.0 * t) * (1.0 - smoothstep(0.00045, 0.0015, aa))
        * uPlumageDetail * (1.0 - t);
      horn += vec3(0.064, 0.048, 0.032) * (rim + 0.24 * grain);
      relief += 0.00024 * rim + 0.000018 * grain;
    #endif
    horn *= (1.0 - 0.16 * lower - 0.72 * seam) * (1.0 - 0.88 * nostril);
    color = mix(color, horn, beak);
    rough = mix(rough, 0.42 - 0.085 * t + 0.18 * nostril, beak);
    height = mix(height, relief - 0.00045 * seam - 0.00094 * nostril, beak);
  }
`
