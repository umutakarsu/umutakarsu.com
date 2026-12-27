"use strict";
/* A redwood forest at sunrise, generated entirely in a fragment shader: no photograph, no video.
   Layers of trunks recede into mist; the camera glides slowly forward, so far trees keep emerging
   from the fog; light shafts fan out from the low sun and dust hangs in them. */

const FOREST_FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime;

float hash(float n) { return fract(sin(n) * 43758.5453123); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }

const float N = 9.0;            // layers of trees
const float NEAR = 1.15, FAR = 15.0;
const float EYE = 1.0;          // height of the eye above the forest floor
const float HORIZON = -0.22;

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;         // y up, x scaled by aspect
  float t = uTime;
  vec2 sun = vec2(0.22 + 0.03 * sin(t * 0.05), 0.48);
  vec2 toSun = uv - sun; float sd = length(toSun);

  // sky and mist behind everything: warm near the sun, cool green-grey away from it
  vec3 cool = vec3(0.50, 0.60, 0.55), warm = vec3(1.0, 0.86, 0.62);
  float glow = exp(-sd * 1.9);
  vec3 fogCol = mix(cool, warm, clamp(glow * 1.25, 0.0, 1.0));
  vec3 col = fogCol * (0.62 + 0.9 * glow) + warm * (exp(-sd * 7.0) * 0.9 + exp(-sd * 28.0) * 1.2);

  // light shafts: streaks in angle around the sun, slowly shifting
  float ang = atan(toSun.y, toSun.x);
  float streak = smoothstep(0.46, 0.82, fbm(vec2(ang * 4.2, t * 0.03)) * 0.9 + fbm(vec2(ang * 9.0 + 3.0, -t * 0.018)) * 0.28);
  float down = smoothstep(0.3, -0.7, toSun.y / (sd + 0.001));             // shafts fall downward and outward
  float shaft = streak * down * exp(-sd * 0.8) * smoothstep(0.02, 0.45, sd) * 0.95;

  float phase = fract(t * 0.022);                           // the slow walk forward
  float step0 = floor(t * 0.022);
  float camX = 0.35 * sin(t * 0.045);

  for (float j = 0.0; j < N; j += 1.0) {
    float zf = (j + phase) / N;                            // 0 = far, 1 = at the camera
    float d = FAR * pow(NEAR / FAR, zf);
    float id = j - step0;                                  // identity travels with the layer as it approaches
    float vis = exp(-d * 0.17);                            // how much of the tree survives the mist
    float fade = smoothstep(0.0, 0.1, zf) * smoothstep(1.0, 0.86, zf);
    float px = 1.5 * d / uRes.y;                           // one pixel, in this layer's world units
    vec2 p = vec2(uv.x * d + camX * (1.0 + 2.0 / d) + hash(id * 7.31) * 40.0, (uv.y - HORIZON) * d + EYE);   // world: p.y is height above the floor

    // in-scattered light and drifting mist in the air in front of this layer
    float air = 1.0 / N;
    float mist = fbm(vec2(p.x * 0.11 + t * 0.012 * (1.0 + hash(id)), p.y * 0.22 + id)) * smoothstep(5.5, 0.0, p.y);
    col = mix(col, fogCol * (0.7 + 0.6 * glow), air * 0.75 * mist * fade);
    col += warm * shaft * air * 1.5 * fade;

    // trunks
    float spacing = 2.3;
    float cell = floor(p.x / spacing), lx = fract(p.x / spacing) - 0.5;
    float seed = hash(cell * 13.7 + id * 91.3);
    float exists = step(0.3, seed);
    float r = (0.11 + 0.17 * hash(seed * 5.1)) / spacing;
    float lean = (hash(seed * 9.7) - 0.5) * 0.012;
    float cx = (hash(seed * 3.3) - 0.5) * 0.5 + lean * p.y;
    float taper = 1.0 + 0.55 * exp(-max(p.y, 0.0) * 1.6);   // the flare at the foot of a redwood
    float e = (lx - cx) / (r * taper);
    float trunk = exists * smoothstep(1.0 + px / (r * spacing), 1.0 - px / (r * spacing), abs(e)) * step(0.0, p.y + 0.02);
    float furrow = smoothstep(0.32, 0.68, fbm(vec2(e * 7.0 + seed * 20.0, p.y * 0.22 + seed * 9.0)));
    float sunSide = clamp(0.5 + 0.5 * e * sign(sun.x - uv.x), 0.0, 1.0);
    vec3 bark = mix(vec3(0.07, 0.035, 0.028), vec3(0.40, 0.19, 0.11), furrow);
    bark *= 0.45 + 0.9 * pow(sunSide, 1.6) * (0.5 + glow);
    bark += warm * pow(sunSide, 6.0) * 0.22 * glow;         // a warm rim where the light catches the bark
    bark *= 1.0 - 0.35 * (1.0 - abs(e)) * 0.0 - 0.25 * smoothstep(0.6, 1.0, abs(e)) * (1.0 - sunSide);

    // foliage: crowns high up, undergrowth and ferns low down
    float crown = smoothstep(0.50, 0.62, fbm(vec2(p.x * 0.42 + id * 5.0, p.y * 0.36))) * smoothstep(5.0, 8.5, p.y);
    float frond = 0.10 + 0.50 * fbm(vec2(p.x * 1.1 + id * 3.0, id)) * (0.55 + 0.6 * noise(vec2(p.x * 5.0, id))) + 0.07 * noise(vec2(p.x * 24.0, id * 3.0));
    float bush = smoothstep(0.0, 0.05, frond - p.y);
    vec3 leaf = mix(vec3(0.03, 0.07, 0.04), vec3(0.24, 0.40, 0.14), fbm(p * vec2(2.4, 5.0) + id) * (0.35 + 1.1 * glow));
    leaf += warm * 0.10 * glow * smoothstep(0.5, 1.0, p.y / max(frond, 0.05));   // light catching the tips
    vec3 floorCol = mix(vec3(0.045, 0.06, 0.04), vec3(0.20, 0.24, 0.12), glow * 0.8 + 0.25 * noise(p * vec2(1.3, 9.0)));
    float ground = step(p.y, 0.0);

    vec3 layer = bark; float a = trunk;
    layer = mix(layer, leaf, crown); a = max(a, crown * 0.92);
    layer = mix(layer, leaf * 1.15, bush); a = max(a, bush);
    a *= fade;
    layer = mix(layer, mix(floorCol, leaf * 0.85, 0.75), ground); a = max(a, ground * smoothstep(0.0, 0.1, zf));
    layer = mix(fogCol * (0.62 + 0.5 * glow), layer, vis);  // far things dissolve into the mist
    col = mix(col, layer, a);
  }

  // dust hanging in the light
  for (float k = 0.0; k < 3.0; k += 1.0) {
    vec2 g = uv * (5.0 + k * 3.0) + vec2(t * 0.02 * (k + 1.0), -t * 0.035 - k * 9.0);
    vec2 c = floor(g), f = fract(g) - 0.5;
    vec2 o = vec2(hash2(c + k) - 0.5, hash2(c + 17.0 + k) - 0.5) * 0.7;
    float m = smoothstep(0.035, 0.0, length(f - o)) * step(0.72, hash2(c + 5.0 + k));
    col += warm * m * (0.25 + 2.2 * shaft) * (0.5 + 0.5 * sin(t * 1.4 + hash2(c) * 40.0));
  }

  // grade: gentle contrast, a vignette, a trace of grain
  col = col / (1.0 + col * 0.35);
  col = pow(col, vec3(0.92));
  col = mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 1.28);
  col *= 1.0 - 0.32 * pow(length(uv * vec2(0.55, 0.8)), 2.2);
  col += (hash2(gl_FragCoord.xy + fract(t) * 91.0) - 0.5) * 0.018;
  gl_FragColor = vec4(col, 1.0);
}`;

function Forest(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; } return s; };
  const vs = compile(gl.VERTEX_SHADER, "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }");
  const fs = compile(gl.FRAGMENT_SHADER, FOREST_FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, "uRes"), uTime = gl.getUniformLocation(prog, "uTime");
  let raf = 0, on = false, t0 = 0, offset = 40;            // start a little way into the walk

  function size() {
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    const s = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1.1e6 / Math.max(1, cw * ch)));   // about a million pixels at most
    canvas.width = Math.max(2, Math.round(cw * s)); canvas.height = Math.max(2, Math.round(ch * s));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  function render(seconds) { gl.uniform2f(uRes, canvas.width, canvas.height); gl.uniform1f(uTime, seconds); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function frame(now) { if (!on) return; render(offset + (now - t0) / 1000); raf = requestAnimationFrame(frame); }
  return {
    start() { if (on) return; on = true; size(); t0 = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { if (!on) return; offset += (performance.now() - t0) / 1000; on = false; cancelAnimationFrame(raf); },
    still(seconds) { size(); render(seconds); },           // a single frame, for people who prefer no motion
    resize() { size(); if (!on) render(offset); },
  };
}
