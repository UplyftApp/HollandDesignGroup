import React, { useEffect, useRef } from "react";

/* Liquid-chrome mercury hero — raymarched metaballs, raw WebGL, no deps.
   Orange-dominant / cyan-secondary studio reflections. Seamless loop,
   honors prefers-reduced-motion. Rendered as an Astro island. */

const FRAG = `
precision highp float;
uniform float uT;
uniform vec2 uR;
uniform vec2 uM;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }

float smin(float a, float b, float k){
  float h = clamp(0.5 + 0.5*(b-a)/k, 0.0, 1.0);
  return mix(b, a, h) - k*h*(1.0-h);
}

float map(vec3 p, float t){
  vec3 p1 = vec3(sin(t*0.62)*0.95,  cos(t*0.50)*0.42, sin(t*0.31)*0.30);
  vec3 p2 = vec3(cos(t*0.55+2.0)*0.85, sin(t*0.74+1.0)*0.50, cos(t*0.40+1.5)*0.30);
  vec3 p3 = vec3(sin(t*0.47+4.0)*0.70, sin(t*0.86+3.0)*0.38, sin(t*0.66+2.2)*0.25);
  vec3 p4 = vec3(sin(t*0.33)*0.18, cos(t*0.41)*0.15, 0.0);

  float d = length(p - p4) - 0.72;
  d = smin(d, length(p - p1) - 0.46, 0.42);
  d = smin(d, length(p - p2) - 0.38, 0.42);
  d = smin(d, length(p - p3) - 0.32, 0.42);

  // micro surface tension ripple
  d += 0.008 * sin(9.0*p.x + t*1.6) * sin(8.0*p.y - t*1.2) * sin(7.0*p.z + t);
  return d;
}

vec3 normalAt(vec3 p, float t){
  vec2 e = vec2(0.0015, 0.0);
  return normalize(vec3(
    map(p+e.xyy,t) - map(p-e.xyy,t),
    map(p+e.yxy,t) - map(p-e.yxy,t),
    map(p+e.yyx,t) - map(p-e.yyx,t)
  ));
}

/* fake studio environment: bone gradient, two softboxes, one orange brand card */
vec3 env(vec3 d){
  float y = d.y*0.5 + 0.5;
  vec3 c = mix(vec3(0.16,0.16,0.18), vec3(1.05,1.05,1.04), pow(y, 1.6));
  c += vec3(1.0) * 1.25 * (1.0 - smoothstep(0.00, 0.16, abs(d.y - 0.42)));            // key softbox (hot)
  c += vec3(1.0) * 0.55 * (1.0 - smoothstep(0.00, 0.10, abs(d.y + 0.25)));            // low strip light
  c += vec3(0.98) * 0.50 * (1.0 - smoothstep(0.00, 0.40, length(d.xz - vec2(0.7,0.4))));// fill
  c += vec3(0.95,0.40,0.13) * 0.30 * (1.0 - smoothstep(0.0, 0.50, length(d.xy - vec2(-0.85,0.1)))); // orange brand card (#F26522)
  c += vec3(0.34,0.84,1.00) * 0.16 * (1.0 - smoothstep(0.0, 0.42, length(d.xy - vec2(0.75,-0.35)))); // cyan secondary glint
  return c;
}

vec3 background(vec2 uv){
  vec3 c = mix(vec3(0.952,0.951,0.944), vec3(0.885,0.890,0.905), smoothstep(0.1,1.0,uv.y));
  c -= 0.06 * length(uv - 0.5); // vignette
  return c;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uR;
  vec2 sp = (gl_FragCoord.xy - 0.5*uR) / uR.y;

  float t = uT;
  vec3 ro = vec3(uM.x*0.25, uM.y*0.15, 3.1);
  vec3 rd = normalize(vec3(sp - vec2(uM.x*0.08, uM.y*0.05), -1.6));

  float dist = 0.0;
  float d;
  vec3 p;
  bool hit = false;
  for (int i = 0; i < 72; i++){
    p = ro + rd*dist;
    d = map(p, t);
    if (d < 0.002){ hit = true; break; }
    dist += d * 0.9;
    if (dist > 7.0) break;
  }

  vec3 col;
  if (hit){
    vec3 n = normalAt(p, t);
    vec3 r = reflect(rd, n);
    col = env(r);
    float fres = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
    col = col * mix(0.62, 1.18, fres);           // deeper core, hotter grazing edges
    col += fres * vec3(0.95,0.97,1.0) * 0.28;    // rim
    float spec1 = pow(max(dot(r, normalize(vec3(0.4,0.8,0.5))), 0.0), 90.0);
    float spec2 = pow(max(dot(r, normalize(vec3(-0.6,0.3,0.7))), 0.0), 140.0);
    col += spec1 * 0.55 + spec2 * vec3(1.0,0.55,0.22) * 0.42; // warm orange glint
    col = pow(col, vec3(1.08));                  // slight contrast curve — keeps it metallic
  } else {
    col = background(uv);
    // soft contact shadow under the mass
    float sh = exp(-3.0*length(sp - vec2(0.0,-0.05)));
    col -= sh * 0.05;
  }

  col += (hash(gl_FragCoord.xy + fract(uT)) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }
`;

function MercuryCanvas() {
  const ref = useRef(null);
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) return;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uT = gl.getUniformLocation(prog, "uT");
    const uR = gl.getUniformLocation(prog, "uR");
    const uM = gl.getUniformLocation(prog, "uM");

    /* raymarching is heavier than the prism shader — render at lower
       internal resolution; chrome stays sharp because it's all gradients */
    const dpr = Math.min(window.devicePixelRatio || 1, 1) * 0.85;
    const resize = () => {
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      mouse.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const frame = () => {
      resize();
      const m = mouse.current;
      m.x += (m.tx - m.x) * 0.04; // eased parallax
      m.y += (m.ty - m.y) * 0.04;
      const t = reduced ? 8.0 : ((performance.now() - start) / 1000) * 0.55; // slowed — heavy mercury
      gl.uniform1f(uT, t);
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform2f(uM, m.x, m.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}

export default MercuryCanvas;
