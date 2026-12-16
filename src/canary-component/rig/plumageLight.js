export const lightPars = /* glsl */ `
  vec3 lightPlumage(vec3 lit, vec3 albedo, vec3 n, vec3 viewDir,
                    vec3 shaftDir, float flight, float edge, float bare) {
    float down = 1.0 - flight;
    float under = down * (1.0 - smoothstep(-0.85, 0.25, vPlumageNormal.y));
    float grazing = pow2(1.0 - saturate(dot(n, viewDir)));
    float fill = saturate(uSurfaceFill);
    float occlusion = under * (1.0 - grazing) * (0.085 - 0.045 * fill);
    vec3 scattered = lit * (1.0 - occlusion);
    scattered += albedo * (under * fill * 0.025);

    // Wrap a little of the incident key around the body; thin vanes pass more.
    #if NUM_DIR_LIGHTS > 0
      vec3 through = vec3(0.0);
      for (int i = 0; i < NUM_DIR_LIGHTS; ++i) {
        vec3 lightDir = directionalLights[i].direction;
        float incidence = dot(n, lightDir);
        float back = saturate(0.18 - 0.82 * incidence);
        through += directionalLights[i].color * back;
        #ifndef PLUMAGE_LOW
          // A broad reflection across the barbs, narrow along the shaft.
          vec3 halfSum = lightDir + viewDir;
          vec3 h = halfSum * inversesqrt(max(dot(halfSum, halfSum), 1e-6));
          float nh = saturate(dot(n, h));
          float tilt = dot(shaftDir, h - n * nh);
          float lobe = exp2(-7.0 * (1.0 - nh) - 18.0 * tilt * tilt);
          scattered += directionalLights[i].color * mix(vec3(1.0), albedo, 0.55)
            * (0.022 * flight * lobe * saturate(incidence) * (1.0 - 0.7 * edge));
        #endif
      }
      float wrap = down * (0.018 + 0.038 * fill) * (0.65 + 0.35 * grazing);
      float vane = flight * (0.065 + 0.075 * edge + 0.025 * grazing);
      #ifndef PLUMAGE_LOW
        through *= mix(vec3(1.0), vec3(1.0, 0.94, 0.72), flight);
      #endif
      scattered += albedo * through * (wrap + vane);
    #endif

    // Keep the contour diffuse and in the local feather color.
    scattered *= 1.0 + grazing * (0.045 + 0.065 * down);

    // Roll off bright keys together so yellow highlights retain their hue.
    float peak = max(scattered.r, max(scattered.g, scattered.b));
    float excess = max(peak - 0.74, 0.0);
    scattered *= 1.0 - excess * excess / (max(peak, 0.74) * (0.26 + excess));
    return mix(scattered, lit, bare);
  }
`
