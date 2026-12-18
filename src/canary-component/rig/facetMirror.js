import { Matrix4, Vector3 } from 'three'
import { DAVID_ORIGIN } from '../home/davidPlacement'

const origin = new Vector3()
const identity = new Matrix4()
const dryFeet = new Float32Array(6)
const dryDrops = new Float32Array(16)

export function createFacetUniforms() {
  // The floor can update after the rig in the same frame. Resolve its latest
  // scalars and matrices at upload time, even when the quality tier changes.
  const surface = { value: 0, water: null }
  const live = (name, fallback) => ({
    get value() { return surface.water ? surface.water.material.uniforms[name].value : fallback }
  })
  return {
    uFacetWaterOn: surface,
    uFacetWaterMap: { value: null },
    uFacetPedestal: { value: DAVID_ORIGIN },
    uFacetPlane: { get value() { return surface.water?.matrixWorld ?? identity } },
    uFacetProjection: live('textureMatrix', identity),
    uFacetOpacity: {
      get value() { return surface.water?.visible ? surface.water.material.uniforms.uOpacity.value : 0 }
    },
    uFacetTime: live('uTime', 0),
    uFacetDrops: live('uDrops', dryDrops),
    uFacetFeet: live('uFeet', dryFeet),
    uFacetRimColor: live('uRimColor', origin)
  }
}

export function setFacetWater(uniforms, water) {
  const surface = uniforms.uFacetWaterOn
  surface.water = water
  surface.value = water ? 1 : 0
  uniforms.uFacetWaterMap.value = water ? water.getRenderTarget().texture : null
}

export const facetPars = /* glsl */ `
  uniform float uFacetWaterOn, uFacetOpacity, uFacetTime;
  uniform sampler2D uFacetWaterMap;
  uniform mat4 uFacetPlane, uFacetProjection;
  uniform vec3 uFacetPedestal;
  uniform vec4 uFacetDrops[4];
  uniform vec3 uFacetFeet[2];
  uniform vec3 uFacetRimColor;

  vec2 facetWave(vec2 hit, vec4 drop) {
    float age = uFacetTime - drop.z;
    if (drop.w == 0.0 || age < 0.0 || age >= 3.8) return vec2(0.0);
    vec2 delta = hit - drop.xy;
    float dist = length(delta);
    float offset = dist - 0.39 * age;
    float band = offset / (0.095 + 0.045 * age);
    if (abs(band) > 3.0) return vec2(0.0);
    float envelope = exp(-band * band - 1.7 * dist - 0.45 * age);
    float amplitude = smoothstep(0.0, 0.13, age) * (1.0 - smoothstep(0.65, 3.8, age));
    return delta / max(dist, 0.045) * cos(offset * (50.0 - 18.0 * offset)) * envelope * amplitude * drop.w;
  }

  vec3 facetWater(vec3 base, vec3 ray, vec3 viewPosition) {
    vec3 world = cameraPosition + transpose(mat3(viewMatrix)) * viewPosition;
    vec3 center = uFacetPlane[3].xyz;
    float travel = (center.y - world.y) / ray.y;
    if (travel <= 0.0) return base;
    vec3 hit = world + ray * travel;
    vec2 local = hit.xz - center.xz;
    vec2 route = uFacetPedestal.xz - center.xz;
    float along = clamp(dot(local, route) / dot(route, route), 0.0, 1.0);
    float fade = 1.0 - smoothstep(1.4, 7.5, length(local - along * route));
    if (fade <= 0.0) return base;

    vec2 rings = facetWave(hit.xz, uFacetDrops[0]) + facetWave(hit.xz, uFacetDrops[1])
               + facetWave(hit.xz, uFacetDrops[2]) + facetWave(hit.xz, uFacetDrops[3]);
    rings *= inversesqrt(1.0 + 100.0 * dot(rings, rings));
    float foot = min(distance(hit, uFacetFeet[0]), distance(hit, uFacetFeet[1]));
    float freeWater = smoothstep(0.13, 0.38, foot);
    // Reflector projects local XY; the floor's -90 degree X rotation maps Y to -Z.
    local += rings * freeWater * 0.32;
    vec4 projected = uFacetProjection * vec4(local.x, -local.y, 0.0, 1.0);
    vec2 uv = projected.xy / max(projected.w, 0.0001);
    vec2 edge = min(uv, 1.0 - uv);
    float inFrame = smoothstep(0.0, 0.015, min(edge.x, edge.y));
    float cosine = clamp(dot(-ray, normalize(vec3(rings.x, 1.0, rings.y))), 0.0, 1.0);
    float fresnel = 0.02 + 0.98 * pow(1.0 - cosine, 5.0);
    float path = max(0.0, foot - 0.12);
    float strength = mix(0.48 + 0.16 * exp(-path * 7.0), 0.86, fresnel);
    vec4 mirror = textureLod(uFacetWaterMap, uv, 0.85 * smoothstep(0.075, 1.85, path))
                * (inFrame * strength * exp(-0.27 * path));

    vec3 sheen = (vec3(0.28, 0.65, 0.86) + 0.35 * uFacetRimColor) * length(rings) * (0.42 + fresnel);
    float film = (0.055 + 0.045 * fresnel) * (1.0 - mirror.a);
    vec3 sky = vec3(0.08, 0.18, 0.26) + 0.06 * uFacetRimColor;
    vec3 water = base * (1.0 - mirror.a - film) + mirror.rgb + sheen + sky * film;
    return mix(base, water, fade * uFacetOpacity);
  }

  vec3 facetMirror(vec3 ray, float fresnel, vec3 viewPosition) {
    float sky = smoothstep(0.025, 0.78, ray.y);
    vec3 silver = mix(vec3(0.006, 0.012, 0.021), vec3(0.20, 0.255, 0.29), sky);

    float cyan = dot(ray, vec3(-0.901, 0.365, 0.236));
    float pink = dot(ray, vec3(0.155, 0.450, -0.879));
    vec3 rims = vec3(0.008, 0.48, 0.56) * smoothstep(0.48, 0.99, cyan)
              + vec3(0.58, 0.012, 0.20) * smoothstep(0.52, 0.99, pink);
    silver += rims * smoothstep(0.015, 0.16, ray.y);

    // Long studio panel facing the warm key.
    float across = abs(dot(ray.xz, vec2(0.868, -0.496)));
    float along = dot(ray.xz, vec2(0.496, 0.868));
    float panel = max(across * 1.85, abs(ray.y - 0.73) * 5.5);
    float key = smoothstep(0.0, 0.38, along) * (1.0 - smoothstep(0.70, 1.16, panel));
    silver += vec3(0.88, 0.84, 0.75) * key;
    if (uFacetWaterOn > 0.5 && uFacetOpacity > 0.0 && ray.y < -0.0001) {
      silver = facetWater(silver, ray, viewPosition);
    }
    return silver * (0.78 + 0.22 * fresnel) + vec3(0.055, 0.078, 0.09) * fresnel;
  }
`
