export const vanePars = /* glsl */ `
  float vaneTailTip(float center, float offset) {
    return 0.1975 + 0.0175 * sin(center * 2.4)
      + 0.12 * sqrt(max(0.0, 1.0 - pow2(offset / 0.60)));
  }

  void shadeVanes(inout vec3 color, inout float height, out float flight,
                  out float edge, out float coverage) {
    vec4 vane = vPlumageVane;
    vec3 tip = vPlumageTip;
    vec3 tail = vPlumageTail;
    vec2 coverts = vPlumageContour.xy;
    float along = vane.z / max(mix(tip.x, 1.0, tail.z), 0.001);
    float primary = smoothstep(0.17, 0.23, tip.z);
    float taper = mix(0.19, 0.56, primary) * tip.y;
    float span = 1.06 - taper * smoothstep(0.72, 0.98, along);
    float cap = saturate((1.0 - along) / max(0.55 * tip.z, 0.001));
    float profile = mix(span * sqrt(cap * (2.0 - cap)), 1.0, tail.z);
    float margin = profile - abs(vane.w);
    float across = vane.x - 0.008 * along * (1.0 - along);
    // Take derivatives before region branches, in continuous bone-local coordinates.
    float marginAA = clamp(0.5 * fwidth(margin), 0.002, 0.14);
    float alongAA = clamp(fwidth(along), 0.0001, 0.025);
    float shaftAA = max(fwidth(across), 0.0001);
    vec2 pixel = fwidth(vane.xz);
    vec2 tailPixel = fwidth(tail.xy);
    #ifndef PLUMAGE_LOW
      // Barbs sweep farther toward the tip on the narrow web.
      float sweep = abs(across) * (420.0 + 245.0 * along + 95.0 * abs(vane.w))
        - 105.0 * across;
      float phase = 940.0 * vane.y - sweep;
      phase += 0.85 * sin(phase * 0.18 + 53.0 * across);
      float phaseAA = fwidth(phase);
      if (uMaxDpr > 0.0) {
        phaseAA = length(vec2(dFdx(phase), dFdy(phase)));
        shaftAA = max(length(vec2(dFdx(across), dFdy(across))), 0.0001);
      }
    #endif

    coverage = 1.0;
    edge = 0.0;
    flight = 0.0;
    // The proximal coverts and secondaries form a continuous trailing edge.
    // Clipping their bone-local tips separates the two sides of the wing.
    float lateral = abs(vPlumagePosition.x - 0.5 * uPlumageExtent.x);
    float outerWing = smoothstep(0.135, 0.195, lateral);
    if (coverts.x > 0.0 && outerWing > 0.0) {
      float strand = fract(vane.x * 110.0 + 0.5) * 2.0 - 1.0;
      float end = 0.94 + 0.06 * sqrt(max(0.0, 1.0 - strand * strand));
      end = mix(end, 0.987, smoothstep(0.002, 0.009, pixel.x));
      float aa = clamp(pixel.y, 0.018, 0.055);
      float lip = outerWing * coverts.x * smoothstep(end - aa, end + aa, vane.z);
      color *= 1.0 - 0.12 * lip;
      height -= 0.00035 * lip;
    }

    float tailDistance = 0.0;
    float tailReveal = 0.0;
    if (tail.z > 0.0) {
      // Only the nearest two overlapping scallops can reach this point.
      float lane = tail.x * 36.0;
      float center = floor(lane);
      float offset = lane - center;
      float end = max(vaneTailTip(center, offset), vaneTailTip(center + 1.0, offset - 1.0));
      tailDistance = tail.y - (0.14 + mix(end, 0.302, smoothstep(0.006, 0.028, tailPixel.x)));
      float aa = clamp(tailPixel.y, 0.012, 0.05);
      tailReveal = smoothstep(-aa, aa, tailDistance);
      // The tail core backs the fan, including the gaps between spread vanes.
      float underlap = coverts.y * tailReveal;
      vec3 tailBase = mix(vec3(0.74, 0.51, 0.09), vec3(0.72, 0.63, 0.39),
        smoothstep(0.0, 0.32, tailDistance));
      color = mix(color, tailBase, underlap);
      height = mix(height, -0.00035, underlap);
    }
    if (vPlumageFlight <= 0.0) return;

    float silhouette = smoothstep(-marginAA, 0.35 * marginAA, margin)
      * (1.0 - smoothstep(1.0 - 0.5 * alongAA, 1.0 + 0.5 * alongAA, along));
    silhouette = mix(1.0, silhouette, smoothstep(0.64, 0.80, along));
    // The authored fan and its backing stay opaque, even on mixed triangles.
    if (tail.z <= 0.0) {
      float trim = max(outerWing, primary) * smoothstep(0.96, 1.0, vPlumageFlight);
      coverage = mix(1.0, silhouette, trim);
    }
    float scallop = fract(vane.x * 140.0 + 0.5) - 0.5;
    float root = vane.z - mix(0.165 - 0.18 * pow2(scallop), 0.15, smoothstep(0.002, 0.007, pixel.x));
    float rootAA = max(0.045, pixel.y);
    flight = vPlumageFlight * mix(smoothstep(-rootAA, rootAA, root), tailReveal, tail.z);

    float rim = 1.0 - smoothstep(0.0, 0.38 * span + marginAA, margin);
    float endFade = smoothstep(0.78, 1.0, along);
    edge = max(rim, endFade);

    float width = mix(0.0016, 0.00035, saturate(along));
    float shaft = (1.0 - smoothstep(0.0, width + shaftAA, abs(across)))
      * width / (width + 0.45 * shaftAA) * (1.0 - endFade);
    #ifndef PLUMAGE_LOW
      float fine = 1.0 - smoothstep(0.36, 1.42, phaseAA);
      float resolved = 1.0 - smoothstep(0.8, 3.1, phaseAA);
      float bundle = 1.0 - smoothstep(2.5, 9.0, phaseAA);
      float barb = (sin(phase) * resolved + 0.38 * sin(2.13 * phase) * fine
        + 0.46 * sin(0.32 * phase) * bundle) * uPlumageDetail * (1.0 - shaft);
      if (uMaxDpr > 0.0) {
        // Narrow grooves separate bundles at the free edge of the vane.
        // Fade each frequency before it drops below two samples per period.
        float split = smoothstep(0.62, 1.0, sin(phase * 0.46 + 1.7 * sin(phase * 0.12)));
        split *= (1.0 - smoothstep(1.2, 4.4, phaseAA)) * edge;
        float rib = sin(phase * 3.4 + 0.6 * sin(phase * 0.51))
          * (1.0 - smoothstep(0.32, 0.82, phaseAA));
        barb += (0.54 * rib + 0.42 * sin(phase) * resolved - 2.15 * split)
          * uPlumageDetail * (1.0 - shaft);
      }
    #endif
    float overlap = 1.0 - smoothstep(0.0, 0.085, abs(mix(root, tailDistance, tail.z) - 0.018));
    float inner = smoothstep(-0.005, 0.006, across);
    float wash = smoothstep(0.16, 0.83, along + 0.12 * inner);
    vec3 pigment = mix(vec3(0.94, 0.68, 0.105), vec3(0.86, 0.79, 0.56), wash);
    float fringe = 1.0 - smoothstep(0.0, 0.12 + marginAA, abs(margin));
    fringe *= 0.12 / (0.12 + marginAA) * (1.0 - 0.68 * inner);
    pigment = mix(pigment, vec3(1.0, 0.93, 0.74), 0.18 * endFade + 0.36 * fringe);
    pigment = mix(pigment, vec3(0.99, 0.91, 0.70), shaft * 0.80);
    #ifdef PLUMAGE_LOW
      pigment *= 0.99 - 0.20 * overlap - 0.14 * rim - 0.085 * inner;
      color = mix(color, pigment, flight);
    #else
    float camber = mix(0.009, 0.016, inner) * span;
    float ridge = 1.0 - smoothstep(0.0, camber + shaftAA, abs(across));
    ridge *= (1.0 - smoothstep(0.004, 0.018, shaftAA)) * (1.0 - endFade);
    // One web catches light along its lip; the other sits under the next vane.
    float lip = rim * (1.0 - inner) * (1.0 - endFade);
    float occlusion = rim * inner * (1.0 - 0.62 * endFade);
    pigment *= 0.94 + 0.14 * ridge - 0.26 * overlap - 0.09 * rim
      - 0.085 * inner + 0.058 * barb + 0.10 * lip - 0.18 * occlusion;
    color = mix(color, pigment, flight);
    height = mix(height, 0.00029 * shaft + 0.00093 * ridge - 0.00042 * rim
      - 0.00024 * overlap + 0.000065 * barb + 0.00019 * lip - 0.00015 * occlusion
      + 0.000095 * fringe, flight);
    #endif
  }
`
