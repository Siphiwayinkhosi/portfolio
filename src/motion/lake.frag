precision highp float;

uniform sampler2D uAlps;
uniform vec2 uSize;
uniform vec2 uPointer;
uniform vec3 uRipple;
uniform float uTime;
uniform float uFlight;
uniform bool uPortrait;

// A full-screen ray for each pixel, looking towards +Z. The lake is at Y = 0
// and the upright light is a circle on the plane Z = 1.
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.0 - 2.0*f);
  return mix(mix(hash(cell), hash(cell + vec2(1,0)), f.x),
             mix(hash(cell + vec2(0,1)), hash(cell + vec2(1,1)), f.x), f.y);
}

float flecks(vec2 p, float density, float seed) {
  vec2 cell = floor(p);
  float n = hash(cell + seed);
  vec2 center = vec2(hash(cell), hash(cell + 23.0)) * .76 + .12;
  vec2 d = fract(p) - center;
  return step(density, n) * (.6 + .4 * sin(n * 137.0 + uTime * 1.2))
       * (.12 / (1.0 + dot(d,d) * 200.0) + .86 * exp(-dot(d,d) * 1650.0));
}

vec3 light(vec2 pos, float radius, float pixel, bool reflection) {
  float r = length(pos);
  float edge = abs(r - radius);
  if (edge > .18) return vec3(0);
  vec2 dir = pos / max(r, .0001);
  float phase = uTime * .39;
  float glint = max(dot(dir, vec2(cos(phase), sin(phase))), 0.0);
  float filament = noise(dir * 8.0 + phase);
  float power = .78 + .37 * filament + .7 * pow(glint, 24.0);
  vec3 tint = mix(vec3(.33,.62,1.), vec3(1.,.64,.37), .5 + .5*dir.x);

  // A white core, a shifting fine thread and a broad falloff through mist.
  float width = reflection ? .004 : max(.0013, pixel * .91);
  vec3 glow = vec3(1.,.98,.91) * (1.0 - smoothstep(0., width * 1.9, edge));
  glow += tint * (.56 * exp(-edge * 148.) + .19 * exp(-edge * 31.));
  if (!reflection) {
    float thread = r - radius - .006 * sin(filament * 6.28 + phase);
    glow += tint * .31 * exp(-abs(thread) * 760.);
    glow += tint * .6 * pow(glint, 195.) * exp(-edge * 80.);
  }
  return power * glow;
}

void main() {
  float aspect = uSize.x / uSize.y;
  vec2 screen = gl_FragCoord.xy / uSize;
  vec2 view = (screen - .5) * vec2(aspect, 1.);
  float f = uFlight;
  float lift = smoothstep(.18, .87, f);
  float fade = 1. - smoothstep(.25, .78, f);
  float radius = uPortrait ? min(aspect * .31, .144) : min(.175 * aspect, .242);
  vec2 center = vec2((uPortrait ? .07 : .22) * aspect, radius + .019);

  // Pan into the pass, skim the surface, then lift through the circle.
  vec3 eye = vec3(center.x * smoothstep(0., .91, f),
                  mix(uPortrait ? .06 : .084, center.y, lift),
                  f * (.56 + .44 * f));
  eye.xy += (vec2(.022,.012) * uPointer + vec2(.003 * sin(uTime*.32), .002 * sin(uTime*.45))) * fade;
  float horizon = (uPortrait ? .315 : .173) * (1. - lift) - .095 * sin(3.14159 * f);
  vec2 ray = view + vec2(0., horizon);
  float distanceZ = max(1. - eye.z, .001);
  vec2 portal = eye.xy + ray * distanceZ - center;
  float aperture = length(portal) / radius;
  float open = smoothstep(.52,.83,f) * (1. - smoothstep(.91, 1., aperture));

  // Far environment. Frame the same mountain pass on wide and tall displays.
  float height = uPortrait ? .59 : max(1.045, aspect * .584);
  vec2 frame = vec2(uPortrait ? .655 : .5, .677);
  vec2 projected = ray * (1. - eye.z * .21) + vec2(eye.x * .21, 0.);
  vec2 uv = frame + projected * vec2(.563, -1.) / height;
  vec3 glow;
  float pixel = distanceZ/uSize.y;
  if (ray.y < 0.) {
    // Intersect the water. World-space waves perturb the reflection ray,
    // so the highlights retain perspective while the camera moves.
    float travel = eye.y / max(-ray.y, .001);
    vec2 water = eye.xz + vec2(ray.x, 1.) * travel;
    vec2 wave = water * vec2(26., 86.);
    float t = uTime * .55;
    float slope = noise(wave + vec2(t, -t)) - .5;
    slope += .5 * (noise(wave * 2.3 + t) - .5);
    slope += .27 * (noise(wave * 5. - t) - .5);
    float wake = 0.;
    if (uRipple.z < 2.2) {
      float d = length(water - uRipple.xy);
      float phase = d - .19 * uRipple.z;
      wake = sin(phase * 265.) * exp(-abs(phase) * 23. - 1.35 * uRipple.z);
      slope += wake * .78;
    }
    float depth = smoothstep(0., .32, -ray.y);
    uv.y += slope * .035 * depth;
    uv.x += slope * .01 * depth;
    vec2 bounce = vec2(ray.x, -ray.y) + vec2(.09, .24) * slope;
    vec2 reflected = vec2(water.x, 0.) + bounce * (1. - water.y) - center;
    float visible = smoothstep(0., .1, 1. - water.y);
    glow = light(reflected, radius, pixel, true) * visible * (.33 + .23 * slope);
    glow += vec3(.54,.74,1.) * max(slope,0.) * .16 * depth;
    glow += vec3(.58,.78,1.) * max(wake,0.) * .52;
  } else {
    glow = vec3(.75,.85,1.) * flecks(projected * 30., .72, 8.7)
         * smoothstep(.30,.65,ray.y);
  }

  // The aperture reveals the existing HTML film behind the WebGL layer.
  if (aperture < 1.) uv += portal * vec2(-.038,.071) * (1. - aperture);
  vec3 scene = texture2D(uAlps, clamp(uv, .001, .999)).rgb;
  scene = mix(scene, vec3(.015,.043,.092), 1. - smoothstep(-.43, 0., uv.y));
  scene *= 1. - .33 * smoothstep(.76, 1., uv.y);
  float above = smoothstep(0., .012, eye.y + ray.y * distanceZ);
  glow += light(portal, radius, pixel, false) * above;
  float dust = flecks(portal * 53. + vec2(0., -uTime * .18), .57, 3.7);
  glow += dust * vec3(.88,.93,1.) * exp(-abs(aperture - 1.) * 3.6);
  gl_FragColor = vec4(scene * (1. - open) + glow, 1. - open);
}
