import React, { useEffect, useRef } from "react";

/* Liquid-metal hero — raymarched metaballs, raw WebGL, no deps.
   Dark obsidian chrome with a thin-film (oil-slick) iridescence; honors
   prefers-reduced-motion. Rendered as an Astro island.

   The canvas is transparent outside the metal (the bone backdrop is CSS), so
   its alpha doubles as a silhouette. Each frame the [data-hero-invert] canvas
   draws a white copy of the headline clipped to that silhouette, on top of the
   ink headline. No CSS blend modes: iOS drops them over a WebGL canvas. */

const FRAG = `
precision highp float;
uniform float uT;
uniform vec2 uR;
uniform vec2 uM;
uniform float uL; // how far to raise the metal, as a share of the hero height
uniform vec4 uB; // headline block in uv space: min.xy, max.xy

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

/* dark studio: charcoal falloff, thin softboxes, one orange brand card */
vec3 env(vec3 d){
  float y = d.y*0.5 + 0.5;
  vec3 c = mix(vec3(0.015,0.015,0.020), vec3(0.20,0.20,0.23), pow(y, 2.2));
  c += vec3(1.0) * 0.85 * (1.0 - smoothstep(0.00, 0.13, abs(d.y - 0.46)));            // key softbox
  c += vec3(0.9,0.95,1.0) * 0.22 * (1.0 - smoothstep(0.00, 0.08, abs(d.y + 0.28)));  // low strip light
  c += vec3(0.95,0.40,0.13) * 0.55 * (1.0 - smoothstep(0.0, 0.60, length(d.xy - vec2(-0.85,0.1)))); // orange brand card (#F26522)
  return c;
}

/* thin-film interference: path difference vs. red/green/blue wavelengths (nm) */
vec3 film(float thickness, float cosT){
  float c2 = sqrt(1.0 - (1.0 - cosT*cosT) / (1.38*1.38)); // refraction inside the film
  vec3 phase = 4.0 * 3.14159 * 1.38 * thickness * c2 / vec3(650.0, 545.0, 450.0);
  return 0.5 - 0.5*cos(phase);
}

float relLum(vec3 c){
  return dot(pow(clamp(c, 0.0, 1.0), vec3(2.2)), vec3(0.2126, 0.7152, 0.0722));
}

vec3 shade(vec3 p, vec3 rd, float t, vec2 uv){
  vec3 n = normalAt(p, t);
  vec3 r = reflect(rd, n);
  float cosT = max(dot(n, -rd), 0.0);
  float fres = pow(1.0 - cosT, 2.6);

  // film drains and swirls slowly over the surface
  float th = 330.0 + 95.0*n.y
    + 60.0*sin(1.7*p.x + 1.3*p.y + t*0.35)
    + 35.0*sin(3.1*p.y - 2.2*p.x + 1.4*p.z - t*0.27);
  vec3 irid = film(th, cosT);
  // hold green back so the film stays in brand: ember, violet, steel blue
  irid.g = min(irid.g, mix(0.42*irid.r, 0.85, irid.b*irid.b));
  irid = mix(vec3(dot(irid, vec3(0.333))), irid, 0.72);

  vec3 col = env(r) * mix(vec3(0.75), 0.45 + 0.95*irid, 0.70);
  col += irid * (0.03 + 0.50*fres);            // color gathers at the grazing edges
  float spec1 = pow(max(dot(r, normalize(vec3(0.4,0.8,0.5))), 0.0), 90.0);
  float spec2 = pow(max(dot(r, normalize(vec3(-0.6,0.3,0.7))), 0.0), 140.0);
  col += spec1 * 0.55 + spec2 * vec3(1.0,0.55,0.22) * 0.50;

  // Behind the headline, roll luminance off below 0.18 so white type always
  // keeps at least 4.5:1, even when a highlight slides under it.
  col = clamp(col, 0.0, 1.0);
  vec2 q = smoothstep(uB.xy - 0.06, uB.xy, uv) * (1.0 - smoothstep(uB.zw, uB.zw + 0.06, uv));
  float L = relLum(col);
  vec3 calm = col * pow(1.0 / (1.0 + L/0.17), 1.0/2.2);
  return mix(col, calm, q.x*q.y);
}

void main(){
  vec2 uv = gl_FragCoord.xy / uR;
  // pull the camera back on portrait screens so the whole form stays in frame
  float zoom = max(1.0, 1.25 * uR.y / uR.x);
  vec2 sp = (gl_FragCoord.xy - vec2(0.5, 0.5 + uL)*uR) / uR.y * zoom;

  float t = uT;
  vec3 ro = vec3(uM.x*0.25, uM.y*0.15, 3.1);
  vec3 rd = normalize(vec3(sp - vec2(uM.x*0.08, uM.y*0.05), -1.6));

  float dist = 1.2;      // nothing is closer to the camera than this
  float d;
  vec3 p;
  bool hit = false;
  float near = 1e3;      // closest approach, in pixels, for edge antialiasing
  vec3 nearP = ro;
  float px = zoom / (uR.y * 1.6);
  for (int i = 0; i < 56; i++){
    p = ro + rd*dist;
    d = map(p, t);
    if (d < 0.002){ hit = true; break; }
    float gap = d / (max(dist, 0.5) * px);
    if (gap < near){ near = gap; nearP = p; }
    dist += d * 0.9;
    if (dist > 5.2) break; // past the back of the form
  }

  float grain = hash(gl_FragCoord.xy + fract(uT)) - 0.5;
  float a = hit ? 1.0 : 1.0 - smoothstep(0.0, 1.5, near);
  if (a > 0.0){
    vec3 col = shade(hit ? p : nearP, rd, t, uv) + grain*0.03;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0) * a, a); // premultiplied
  } else {
    gl_FragColor = vec4(0.0, 0.0, 0.0, max(grain, 0.0) * 0.03);
  }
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
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });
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
    const uL = gl.getUniformLocation(prog, "uL");
    const uB = gl.getUniformLocation(prog, "uB");
    // on phones the copy fills the lower half, so the metal sits above center
    const phone = window.matchMedia("(max-width: 639px)");

    const invert = document.querySelector("[data-hero-invert]");
    const ictx = invert?.getContext("2d");
    const copy = invert?.parentElement;
    const type = document.createElement("canvas"); // white headline, drawn once per layout
    const tctx = type.getContext("2d");
    let typeDirty = true;

    /* Trace the real headline in white, one character at a time at the position
       the browser laid it out, so wrapping, kerning and tracking always match. */
    const paintType = (b, w, h) => {
      type.width = w; // also clears it
      type.height = h;
      tctx.setTransform(w / b.width, 0, 0, h / b.height, 0, 0);
      tctx.fillStyle = "#fff";
      tctx.textBaseline = "alphabetic";
      const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const cs = getComputedStyle(node.parentElement);
        tctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const fm = tctx.measureText("H");
        const asc = fm.fontBoundingBoxAscent;
        const desc = fm.fontBoundingBoxDescent;
        for (let i = 0; i < node.length; i++) {
          const ch = node.data[i];
          if (!ch.trim()) continue;
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const r = range.getBoundingClientRect();
          if (!r.width) continue;
          const y = r.top - b.top + (r.height - asc - desc) / 2 + asc;
          tctx.fillText(cs.textTransform === "uppercase" ? ch.toUpperCase() : ch, r.left - b.left, y);
        }
      }
    };

    /* Clip the white headline to the metal's silhouette.
       Must run in the same task as drawArrays, while the GL buffer is intact. */
    const paintInvert = (c, b) => {
      if (!ictx || !b.width || !c.width) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(b.width * ratio);
      const h = Math.round(b.height * ratio);
      if (invert.width !== w || invert.height !== h) {
        invert.width = w;
        invert.height = h;
        typeDirty = true;
      }
      if (typeDirty) {
        paintType(b, w, h);
        typeDirty = false;
      }
      const k = canvas.width / c.width;
      ictx.globalCompositeOperation = "source-over";
      ictx.clearRect(0, 0, w, h);
      ictx.drawImage(canvas, (b.left - c.left) * k, (b.top - c.top) * k, b.width * k, b.height * k, 0, 0, w, h);
      ictx.globalCompositeOperation = "source-in";
      ictx.drawImage(type, 0, 0);
    };

    /* raymarching is heavier than the prism shader — render at lower
       internal resolution; chrome stays sharp because it's all gradients */
    const touch = window.matchMedia("(pointer: coarse)").matches;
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

    const onMove = (e) => {
      mouse.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = false;
    let clock = 0; // seconds of animation shown so far; stops while paused
    let last = 0;
    const minGap = touch ? 1000 / 30 - 4 : 0; // 30 frames a second on phones and tablets
    const frame = (now = performance.now()) => {
      if (running) raf = requestAnimationFrame(frame);
      if (running && now - last < minGap) return;
      clock += Math.min(now - last, 100) / 1000;
      last = now;
      resize();
      const m = mouse.current;
      m.x += (m.tx - m.x) * 0.04; // eased parallax
      m.y += (m.ty - m.y) * 0.04;
      const t = reduced ? 8.0 : clock * 0.55; // slowed — heavy mercury
      gl.uniform1f(uT, t);
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform2f(uM, m.x, m.y);
      gl.uniform1f(uL, phone.matches ? 0.13 : 0);
      const c = canvas.getBoundingClientRect();
      const b = invert?.getBoundingClientRect();
      if (b) {
        gl.uniform4f(uB,
          (b.left - c.left) / c.width, 1 - (b.bottom - c.top) / c.height,
          (b.right - c.left) / c.width, 1 - (b.top - c.top) / c.height);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (b) paintInvert(c, b);
    };
    frame();
    // animate only while the hero is on screen and the tab is in front
    let onScreen = true;
    const update = () => {
      const go = !reduced && onScreen && !document.hidden;
      if (go === running) return;
      running = go;
      cancelAnimationFrame(raf);
      if (go) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update(); });
    io.observe(canvas);
    document.addEventListener("visibilitychange", update);
    update();
    // retrace the headline once the web fonts have swapped in
    let alive = true;
    document.fonts?.ready.then(() => {
      if (!alive) return;
      typeDirty = true;
      if (reduced) frame();
    });
    // the animated loop picks up size changes itself; a still frame needs a redraw
    const redraw = () => frame();
    if (reduced) window.addEventListener("resize", redraw);

    return () => {
      alive = false;
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("resize", redraw);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}

export default MercuryCanvas;
