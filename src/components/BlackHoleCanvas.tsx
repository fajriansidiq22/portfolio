import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

// Original Gargantua-style gravitational lensing & accretion disk shader
// Tuned for dark-navy (#051424) / electric sky-blue (#38bdf8) harmony and 60fps mobile/desktop performance.
const FRAG_SRC = `
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;
uniform float uLightMode;

const vec3 DARK_BG = vec3(0.0196, 0.0784, 0.1412);   // #051424
const vec3 LIGHT_BG = vec3(0.9725, 0.9804, 0.9882);  // #f8fafc

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = rot * p * 2.06;
    amp *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

float stars(vec3 rd, float t) {
  vec2 uv = vec2(atan(rd.z, rd.x), asin(clamp(rd.y, -1.0, 1.0)));
  uv *= vec2(18.0, 18.0);
  uv.x += t * 0.035;
  vec2 id = floor(uv);
  vec2 gv = fract(uv) - 0.5;
  float n = hash21(id);
  if (n < 0.91) return 0.0;
  vec2 offs = vec2(fract(n * 34.5), fract(n * 91.7)) - 0.5;
  float d = length(gv - offs * 0.65);
  float twinkle = 0.7 + 0.3 * sin(t * (1.2 + fract(n * 19.0) * 2.0) + n * 40.0);
  return smoothstep(0.09, 0.0, d) * twinkle * smoothstep(0.91, 1.0, n);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = (frag - 0.5 * uResolution) / min(uResolution.x, uResolution.y);

  // Offset black hole toward the right on wide viewports so left hero typography stays ultra-legible
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 centerShift = vec2(aspect > 1.15 ? 0.28 : 0.0, aspect > 1.15 ? 0.02 : 0.14);
  uv -= centerShift;

  // Camera setup with gentle pointer-driven parallax tilt
  vec3 ro = vec3(uMouse.x * 0.42, 0.62 + uMouse.y * 0.32, -6.9);
  vec3 target = vec3(0.0, 0.0, 0.0);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
  vec3 up = cross(fwd, right);

  vec3 rd = normalize(fwd * 1.55 + uv.x * right + uv.y * up);

  // Subtle tilt of the accretion plane for cinematic Gargantua silhouette
  mat2 tilt = rot2(-0.18 + uMouse.x * 0.04);
  ro.xy = tilt * ro.xy;
  rd.xy = tilt * rd.xy;

  vec3 p = ro;
  vec3 accum = vec3(0.0);
  float glow = 0.0;
  float absorbed = 0.0;
  float minR = 100.0;

  // Lightweight 44-step raymarch with gravitational bending
  for (int i = 0; i < 44; i++) {
    float r = length(p);
    minR = min(minR, r);

    // Event horizon capture
    if (r < 1.06) {
      absorbed = 1.0;
      break;
    }

    // Adaptive step size: finer near photon sphere, coarser far away
    float stepSize = clamp(r * 0.115, 0.06, 0.48);

    // Relativistic gravitational deflection toward the singularity
    vec3 gravity = -p / max(r * r * r, 0.12);
    rd = normalize(rd + gravity * (1.42 * stepSize));

    vec3 nextP = p + rd * stepSize;

    // Accretion disk intersection / volumetric slab near y = 0
    float diskDist = abs(p.y);
    if (diskDist < 0.34 && r > 1.32 && r < 5.25) {
      float radialFade = smoothstep(1.32, 1.85, r) * (1.0 - smoothstep(3.45, 5.25, r));
      float verticalFade = exp(-diskDist * diskDist * 42.0);

      // Keplerian differential swirl
      float angle = atan(p.z, p.x);
      float swirl = angle + uTime * (0.55 / pow(r, 0.55)) + 2.4 / r;
      vec2 diskUv = vec2(swirl * 1.8, r * 2.1 - uTime * 0.12);
      float bands = fbm(diskUv);
      float streaks = 0.55 + 0.45 * sin(r * 10.5 - uTime * 0.7 + bands * 4.5);

      // Subtle relativistic Doppler beaming (approaching side slightly brighter)
      float doppler = clamp(1.0 - p.x * 0.11, 0.72, 1.34);

      float density = radialFade * verticalFade * (0.45 + 0.85 * bands) * streaks * doppler;

      // Dark-navy / electric-blue / icy cyan-white core palette
      float heat = smoothstep(4.6, 1.45, r);
      vec3 outerSlate = vec3(0.07, 0.24, 0.42);   // deep slate blue
      vec3 midSky     = vec3(0.22, 0.74, 0.97);   // #38bdf8 electric sky
      vec3 coreIce    = vec3(0.86, 0.96, 1.00);   // icy blue-white core

      vec3 diskCol = mix(outerSlate, midSky, smoothstep(0.0, 0.65, heat));
      diskCol = mix(diskCol, coreIce, smoothstep(0.62, 1.0, heat) * (0.55 + 0.45 * bands));

      accum += diskCol * density * stepSize * 1.45;
    }

    // Subtle photon ring energy grazing the photon sphere
    float photonShell = exp(-abs(r - 1.24) * 14.0);
    glow += photonShell * stepSize * 0.14;

    p = nextP;
    if (r > 13.5) break;
  }

  // Crisp photon ring rim right around the shadow edge
  float ringEdge = exp(-abs(minR - 1.13) * 26.0) * (1.0 - absorbed * 0.85);
  vec3 photonColor = vec3(0.62, 0.89, 1.0) * (glow * 0.55 + ringEdge * 0.95);

  // Lensed distant starfield for escaped rays
  float starField = (1.0 - absorbed) * stars(rd, uTime);
  vec3 starCol = vec3(0.75, 0.90, 1.0) * starField * 0.85;

  // Compose over deep navy background
  vec3 col = DARK_BG + starCol + accum + photonColor;

  // Keep event horizon truly pitch-black at the core
  col = mix(col, vec3(0.008, 0.024, 0.045), absorbed * smoothstep(1.16, 1.02, minR));

  // Soft tone-mapping to prevent harsh clipping
  col = col / (1.0 + col * 0.42);
  col = max(col, vec3(0.008, 0.024, 0.045) * absorbed + DARK_BG * (1.0 - absorbed));

  // Edge radial + bottom fade mask so the black hole melts seamlessly into the global starfield
  float edgeDist = length((vUv - 0.5) * vec2(1.12, 1.28));
  float vignette = smoothstep(0.84, 0.24, edgeDist);
  float bottomMask = smoothstep(0.0, 0.28, vUv.y);
  float topMask = smoothstep(1.0, 0.86, vUv.y);
  float mask = vignette * bottomMask * topMask;

  // Dark mode: output luminous disk, photon ring, and pitch-black shadow with smooth alpha
  float contentAlpha = clamp(
    absorbed * 0.98 + length(accum + photonColor) * 1.45 + starField * 0.75,
    0.0,
    1.0
  );
  float darkAlpha = clamp(mask * (0.28 + contentAlpha * 0.72), 0.0, 1.0);

  // Light mode harmonization: soft astronomical cyan-navy halo with smooth alpha
  float luma = dot(accum + photonColor, vec3(0.299, 0.587, 0.114));
  vec3 lightCol = mix(vec3(0.02, 0.36, 0.58), vec3(0.06, 0.11, 0.18), absorbed * 0.75);
  float lightAlpha = clamp((luma * 0.34 + absorbed * 0.16) * mask, 0.0, 0.42);

  vec3 finalCol = mix(col, lightCol, uLightMode);
  float finalAlpha = mix(darkAlpha, lightAlpha, uLightMode);
  gl_FragColor = vec4(finalCol * finalAlpha, finalAlpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface BlackHoleCanvasProps {
  className?: string;
}

export default function BlackHoleCanvas({ className = '' }: BlackHoleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallback(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setFallback(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uLightMode = gl.getUniformLocation(program, 'uLightMode');

    gl.useProgram(program);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouseTarget = { x: 0, y: 0 };
    const mouseCurrent = { x: 0, y: 0 };

    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();
    let lightBlend = themeRef.current === 'light' ? 1 : 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const drawFrame = (elapsedSec: number) => {
      resize();
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.055;
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.055;

      const targetLight = themeRef.current === 'light' ? 1 : 0;
      lightBlend += (targetLight - lightBlend) * (reducedMotion ? 1 : 0.12);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsedSec);
      gl.uniform2f(uMouse, mouseCurrent.x, mouseCurrent.y);
      gl.uniform1f(uLightMode, lightBlend);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      drawFrame((now - startTime) * 0.001);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawFrame(4.2);
        return;
      }
      if (!rafId) {
        startTime = performance.now() - 4200;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      mouseTarget.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      mouseTarget.y = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
    };

    // Pause automatically when Hero scrolls out of view
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(tick);
        } else if (!isVisible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 },
    );

    // Scroll-linked fade and gentle scale for depth
    let scrollRaf = 0;
    const onScroll = () => {
      if (reducedMotion || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const rect = wrap.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
        wrap.style.opacity = String(Math.max(0.15, 1 - progress * 0.85));
        wrap.style.transform = `scale(${(1 + progress * 0.06).toFixed(3)})`;
      });
    };

    const onResize = () => {
      resize();
      if (reducedMotion) drawFrame(4.2);
    };

    io.observe(wrap);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  // Re-render static frame on theme switch when prefers-reduced-motion is active
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.dispatchEvent(new Event('resize'));
  }, [theme]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 50%, rgba(2, 8, 16, 0.95) 0%, rgba(2, 8, 16, 0.95) 11%, rgba(56, 189, 248, 0.35) 13%, rgba(14, 58, 92, 0.2) 24%, transparent 55%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden will-change-transform ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
