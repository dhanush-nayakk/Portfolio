import React, { useEffect, useRef } from 'react';

// WebGL aurora ribbon, adapted from React Bits "Aurora" (no ogl dependency).
const VERT = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform float uTime;
uniform float uAmplitude;
uniform float uBlend;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec2 uResolution;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec3 ramp = uv.x < 0.5 ? mix(uC0, uC1, uv.x * 2.0) : mix(uC1, uC2, (uv.x - 0.5) * 2.0);
  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = (uv.y * 2.0 - height + 0.2);
  float intensity = 0.6 * height;
  float alpha = smoothstep(0.2 - uBlend * 0.5, 0.2 + uBlend * 0.5, intensity);
  // Keep colour in range and output straight (non-premultiplied) alpha. Out-of-range
  // premultiplied values made some GPUs wash the whole aurora out to grey/white.
  vec3 col = clamp(intensity, 0.0, 1.0) * ramp;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`;

const hexToRgb = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const Aurora = ({
  colorStops = ['#3b82f6', '#8b5cf6', '#06b6d4'],
  amplitude = 1.0,
  blend = 0.5,
  speed = 1.0,
  className = '',
}) => {
  const hostRef = useRef(null);
  const propsRef = useRef({ colorStops, amplitude, blend, speed });
  propsRef.current = { colorStops, amplitude, blend, speed };

  useEffect(() => {
    // Create a fresh canvas on every mount. A canvas keeps the WebGL settings it was first
    // created with, so reusing one across hot reloads would keep stale settings.
    const host = hostRef.current;
    if (!host) return undefined;
    const canvas = document.createElement('canvas');
    canvas.className = `rb-aurora ${className}`.trim();
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false });
    if (!gl) {
      canvas.remove();
      return undefined;
    }

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const u = (name) => gl.getUniformLocation(program, name);
    const uTime = u('uTime');
    const uAmp = u('uAmplitude');
    const uBlend = u('uBlend');
    const uRes = u('uResolution');
    const uC = [u('uC0'), u('uC1'), u('uC2')];

    // Render at reduced resolution: the effect is soft, so this is invisible and much cheaper.
    const scale = 0.5;
    const resize = () => {
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Only animate while the hero is on screen; past it the aurora is barely visible.
    const nearTop = () => window.scrollY < window.innerHeight * 1.1;
    let raf = null;
    const start = performance.now();
    const draw = (now) => {
      const p = propsRef.current;
      gl.uniform1f(uTime, ((now - start) / 1000) * p.speed);
      gl.uniform1f(uAmp, p.amplitude);
      gl.uniform1f(uBlend, p.blend);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      p.colorStops.forEach((c, i) => gl.uniform3fv(uC[i], hexToRgb(c)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = !reduced && nearTop() ? requestAnimationFrame(draw) : null;
    };
    raf = requestAnimationFrame(draw);

    const onScroll = () => {
      if (!reduced && raf === null && nearTop()) raf = requestAnimationFrame(draw);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    };
  }, [className]);

  return <div ref={hostRef} className="rb-aurora-host" aria-hidden="true" />;
};

export default Aurora;
