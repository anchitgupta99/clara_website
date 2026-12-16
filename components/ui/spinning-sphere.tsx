"use client";

import { useEffect, useRef, useState } from "react";

/*
 * The hero's tiled metal sphere, turning on its own axis.
 *
 * The surface is computed, not a picture: a cube-sphere with 4x4 cushioned
 * tiles per face, after the Sphear Abstract Metal Ball render. A fragment
 * shader works out the height and slope of the metal at every pixel and lights
 * it with a fixed studio set-up, so every tile matches its neighbours and the
 * reflections slide over the tiles as they turn.
 *
 * Reduced motion gets one still frame. Without WebGL, the original recoloured
 * render (/hero/clara-sphere.webp) is shown instead.
 */

/* Brand ramp, shadow to highlight. */
const STOPS: [number, string][] = [
  [0.0, "#12122b"],
  [0.18, "#1b1b3c"],
  [0.36, "#2d2d5f"],
  [0.5, "#46468f"],
  [0.64, "#7373c5"],
  [0.78, "#a1a1ec"],
  [0.9, "#d9d9ff"],
  [1.0, "#ffffff"],
];

/** The ramp as a 256x1 RGBA image. */
function rampPixels() {
  const px = new Uint8Array(256 * 4);
  const rgb = STOPS.map(([, h]) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  for (let i = 0; i < 256; i++) {
    const l = i / 255;
    let k = 0;
    while (k < STOPS.length - 2 && l > STOPS[k + 1][0]) k++;
    const f = (l - STOPS[k][0]) / (STOPS[k + 1][0] - STOPS[k][0]);
    for (let c = 0; c < 3; c++) px[i * 4 + c] = Math.round(rgb[k][c] + (rgb[k + 1][c] - rgb[k][c]) * f);
    px[i * 4 + 3] = 255;
  }
  return px;
}

const VERT = `
attribute vec2 aPos;
varying vec2 vPos;
void main() {
  vPos = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vPos;
uniform sampler2D uRamp;
uniform float uTheta;
uniform float uPixel;        // one pixel, in sphere radii
const float TILT = 0.21;     // axis leans toward the viewer, ~12deg
const float EPS = 0.004;

// View space -> the turning sphere's own space.
vec3 toObject(vec3 n) {
  float ct = cos(TILT), st = sin(TILT), c = cos(uTheta), s = sin(uTheta);
  n = vec3(n.x, n.y * ct - n.z * st, n.y * st + n.z * ct);
  return vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
}

// x: height of the metal, y: how far out of the groove we are (0..1).
vec2 surface(vec3 viewDir) {
  vec3 n = toObject(viewDir);
  vec3 a = abs(n);
  vec2 uv = (a.z >= a.x && a.z >= a.y) ? n.xy / a.z : (a.x >= a.y ? n.zy / a.x : n.xz / a.y);
  vec2 p = fract(atan(uv) * 2.5464791) - 0.5;          // 4 tiles per 90deg face
  vec2 q = abs(p) - 0.40;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.085; // rounded square
  float e = clamp(-d / 0.13, 0.0, 1.0);
  float edge = 1.0 - (1.0 - e) * (1.0 - e) * (1.0 - e);
  float cushion = edge * (1.0 - 2.0 * dot(p, p));
  float disc = 1.0 - smoothstep(0.13, 0.21, length(p));
  return vec2(0.016 * edge + 0.018 * cushion - 0.0055 * disc, e);
}

// The studio: what a mirror pointing along r would see.
float studio(vec3 r) {
  float l = 0.56 + 0.15 * r.y;
  l += 0.28 * smoothstep(0.66, 1.00, dot(r, normalize(vec3(-0.52, 0.62, 0.58)))); // key softbox
  l += 0.20 * smoothstep(0.60, 1.00, dot(r, normalize(vec3(0.88, 0.10, 0.30))));  // side strip
  l -= 0.12 * smoothstep(0.45, 1.00, dot(r, normalize(vec3(0.35, -0.80, 0.30)))); // dark floor
  return l;
}

vec4 shade(vec2 p) {
  float len = length(p);
  // The outline follows the tiles, so the grooves notch it very slightly.
  float rim = 0.982 + 0.45 * surface(vec3(p / max(len, 1e-4), 0.0)).x;
  float alpha = 1.0 - smoothstep(rim - uPixel, rim, len);
  if (alpha <= 0.0) return vec4(0.0);

  vec2 s = p / 0.997; // fixed radius: the notched outline must not bend the surface
  vec3 n = normalize(vec3(s, sqrt(max(1.0 - dot(s, s), 0.0004))));
  vec3 t1 = normalize(cross(vec3(0.0, 1.0, 0.001), n));
  vec3 t2 = cross(n, t1);
  vec2 h = surface(n);
  float d1 = surface(normalize(n + EPS * t1)).x - h.x;
  float d2 = surface(normalize(n + EPS * t2)).x - h.x;
  vec3 m = normalize(n - (d1 * t1 + d2 * t2) / EPS);

  float light = dot(n, normalize(vec3(-0.45, 0.60, 0.66)));          // ball as a whole
  float l = studio(reflect(vec3(0.0, 0.0, -1.0), m));
  l *= 0.86 + 0.20 * light;
  l *= mix(0.32, 1.0, smoothstep(0.0, 0.40, h.y));                   // grooves sit in shade
  l += 0.10 * pow(1.0 - n.z, 3.0);                                   // soft rim
  return vec4(texture2D(uRamp, vec2(clamp(l, 0.004, 0.996), 0.5)).rgb * alpha, alpha);
}

void main() {
  // 4 samples a pixel keeps the grooves smooth as they turn.
  vec2 o = vec2(uPixel) * 0.375;
  gl_FragColor = 0.25 * (shade(vPos + vec2(-o.x, -o.y / 3.0)) + shade(vPos + vec2(o.x / 3.0, -o.y))
                       + shade(vPos + vec2(o.x, o.y / 3.0)) + shade(vPos + vec2(-o.x / 3.0, o.y)));
}`;

/** Compiles the sphere's program, or returns null if this browser can't run it. */
function createProgram(gl: WebGLRenderingContext) {
  const prog = gl.createProgram();
  if (!prog) return null;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  return gl.getProgramParameter(prog, gl.LINK_STATUS) ? prog : null;
}

export function SpinningSphere({
  className = "",
  /** Seconds for one full turn. */
  seconds = 32,
}: {
  className?: string;
  seconds?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    const prog = gl && createProgram(gl);
    if (!gl || !prog) {
      setFallback(true);
      return;
    }
    const still =
      navigator.webdriver ||
      /[?&]still/.test(location.search) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, rampPixels());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const uTheta = gl.getUniformLocation(prog, "uTheta");
    const uPixel = gl.getUniformLocation(prog, "uPixel");
    let theta = 0.3;
    const draw = () => {
      gl.uniform1f(uTheta, theta);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    // Draw at the sphere's real on-screen size (after the stage's scaling), so
    // the browser never resizes the picture and the grooves stay crisp.
    let size = 0;
    const fit = () => {
      const w = Math.min(1024, Math.max(128, Math.round(canvas.getBoundingClientRect().width * devicePixelRatio)));
      if (size === w) return;
      size = canvas.width = canvas.height = w;
      gl.viewport(0, 0, w, w);
      gl.uniform1f(uPixel, 2 / w);
      draw(); // resizing clears the canvas
    };

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    window.addEventListener("resize", fit);
    fit();

    let raf = 0;
    if (!still) {
      const t0 = performance.now();
      let n = 0;
      const frame = (now: number) => {
        // Transforms (the entrance animation, the stage's scaling) don't
        // trigger ResizeObserver, so re-check the size about once a second.
        if (++n % 60 === 0) fit();
        if (visible) {
          theta = 0.3 + (((now - t0) / 1000 / seconds) % 1) * Math.PI * 2;
          draw();
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [seconds]);

  return (
    <div className={`relative ${className}`}>
      {fallback ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/hero/clara-sphere.webp" alt="" className="absolute inset-0 size-full" />
      ) : (
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      )}
    </div>
  );
}
