export const footPars = /* glsl */ `
  void shadeFeet(inout vec3 color, inout float height, inout float rough, out float foot) {
    foot = smoothstep(0.28, 0.88, vPlumageFoot);
    float shaft = vPlumageFootDetail.x;
    #ifndef PLUMAGE_LOW
      float footprint = fwidth(shaft);
    #endif
    if (foot == 0.0) return;

    float toe = vPlumageFootDetail.y;
    float horn = smoothstep(0.64, 0.82, toe);
    float joint = 1.0 - smoothstep(0.001, 0.011, abs(shaft));
    float upper = saturate(0.5 + 0.5 * vPlumageNormal.y);
    vec3 skin = mix(vec3(0.68, 0.30, 0.22), vec3(0.88, 0.50, 0.37), upper);
    skin -= vec3(0.08, 0.095, 0.065) * joint;
    float pad = (1.0 - smoothstep(0.04, 0.52, upper)) * (1.0 - horn);
    skin *= (0.82 + 0.18 * foot) * (1.0 - 0.17 * pad);
    skin -= vec3(0.075, 0.064, 0.046) * smoothstep(0.48, 0.68, toe);

    float relief = 0.0;
    #ifndef PLUMAGE_LOW
      // Bow the overlapping plates around the toe and fade at grazing angles.
      float side = pow2(vPlumageNormal.x);
      float resolved = uPlumageDetail * (1.0 - smoothstep(0.0016, 0.004, footprint));
      float row = shaft * 138.0 + 0.21 * side + 0.13 * sin(shaft * 205.0);
      float phase = fract(row) - 0.5;
      float groove = 1.0 - smoothstep(0.0, 0.25, abs(phase));
      float edge = 1.0 - smoothstep(0.0, 0.22, abs(phase + 0.22));
      float plate = (0.12 + 0.58 * edge - groove) * resolved
        * (0.35 + 0.65 * upper) * (1.0 - joint);
      skin += vec3(0.105, 0.085, 0.072) * plate;
      relief = 0.000068 * plate;
    #endif

    float tip = smoothstep(0.81, 1.0, toe);
    vec3 keratin = mix(vec3(0.86, 0.64, 0.43), vec3(0.24, 0.145, 0.085), tip);
    keratin += vec3(0.12, 0.095, 0.07) * upper * (1.0 - tip);
    color = mix(color, mix(skin, keratin, horn), foot);
    rough = mix(rough, mix(0.59 + 0.10 * pad, 0.36, horn), foot);
    height = mix(height, mix(relief - 0.00014 * joint, 0.00003 * (1.0 - tip), horn), foot);
  }
`
