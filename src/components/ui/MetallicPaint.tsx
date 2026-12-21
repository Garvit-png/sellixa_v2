'use client';

import { useEffect, useRef } from 'react';
import './MetallicPaint.css';

const WORKING_SIZE = 512;
const MAX_SIDE = 2048;
const MAX_PIXELS = 2560 * 1600 * 2;
const STRIP_PIXELS = 1 << 18;
const RELAX_BUDGET = 1 << 21;

const VERTEX = `#version 300 es
layout(location = 0) in vec2 a_position;
uniform vec2 u_resolution;
uniform float u_imageAspect;
uniform float u_scale;
uniform float u_rotation;
out vec2 v_imageUV;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  vec2 uv = a_position * 0.5;
  float r = u_rotation * 3.14159265358979323846 / 180.0;
  mat2 turn = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 imageBox;
  imageBox.x = min(u_resolution.x / u_imageAspect, u_resolution.y) * u_imageAspect;
  imageBox.y = imageBox.x / u_imageAspect;
  v_imageUV = uv * (u_resolution / imageBox) / u_scale;
  v_imageUV.x *= u_imageAspect;
  v_imageUV = turn * v_imageUV;
  v_imageUV.x /= u_imageAspect;
  v_imageUV += 0.5;
  v_imageUV.y = 1.0 - v_imageUV.y;
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D u_image;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec4 u_colorBack;
uniform vec4 u_colorTint;
uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;
uniform vec2 u_tilt;
uniform float u_reveal;
uniform float u_light;
in vec2 v_imageUV;
out vec4 fragColor;
#define PI 3.14159265358979323846
vec2 rotate(vec2 uv, float th) { return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv; }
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
  m = m * m; m = m * m;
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
float getColorChanges(float c1, float c2, float stripe, vec3 w, float blur, float bump, float tint) {
  float ch = mix(c2, c1, smoothstep(0.0, 2.0 * blur, stripe));
  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2.0 * blur, stripe));
  bump = smoothstep(0.2, 0.8, bump);
  border = w[0] + 0.4 * (1.0 - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2.0 * blur, stripe));
  border = w[0] + 0.5 * (1.0 - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2.0 * blur, stripe));
  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2.0 * blur, stripe));
  float gradientT = (stripe - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0.0, 1.0, gradientT));
  ch = mix(ch, gradient, smoothstep(border, border + 0.5 * blur, stripe));
  ch = mix(ch, 1.0 - min(1.0, (1.0 - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}
float getImgFrame(vec2 uv, float th) {
  float frame = 1.0;
  frame *= smoothstep(0.0, th, uv.y);
  frame *= 1.0 - smoothstep(1.0 - th, 1.0, uv.y);
  frame *= smoothstep(0.0, th, uv.x);
  frame *= 1.0 - smoothstep(1.0 - th, 1.0, uv.x);
  return frame;
}
float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;
  float sum = 4.0 * centerSample;
  sum += 2.0 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += 2.0 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += 2.0 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += 2.0 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;
  sum += textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;
  return sum / 16.0;
}
void main() {
  const float firstFrameOffset = 2.8;
  float t = 0.3 * (u_time + firstFrameOffset);
  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);
  float cycleWidth = u_repetition;
  vec2 rotatedUV = uv - vec2(0.5);
  float angle = (-u_angle + 70.0) * PI / 180.0;
  float cosA = cos(angle); float sinA = sin(angle);
  rotatedUV = vec2(rotatedUV.x * cosA - rotatedUV.y * sinA, rotatedUV.x * sinA + rotatedUV.y * cosA) + vec2(0.5);
  float edge = blurEdge3x3(u_image, uv, dudx, dudy, 6.0, img.r);
  edge = pow(edge, 1.6);
  edge *= smoothstep(0.0, 0.4, u_contour);
  float opacity = img.g * getImgFrame(v_imageUV, 0.0);
  float depth = img.r;
  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;
  vec3 color1 = mix(vec3(0.98, 0.98, 1.0), vec3(0.9, 0.9, 0.93), u_light);
  vec3 color2 = vec3(0.1, 0.1, 0.1 + 0.1 * smoothstep(0.7, 1.3, diagTLtoBR));
  vec2 gradUV = uv - 0.5 - u_tilt * vec2(0.18, -0.12);
  float dist = length(gradUV + vec2(0.0, 0.2 * diagBLtoTR));
  gradUV = rotate(gradUV, (0.25 - 0.2 * diagBLtoTR) * PI);
  float direction = gradUV.x;
  float bump = pow(1.8 * dist, 1.2); bump = 1.0 - bump;
  bump *= pow(uv.y, 0.3);
  float thinStrip1 = 0.12 / cycleWidth * (1.0 - 0.4 * bump);
  float thinStrip2 = 0.07 / cycleWidth * (1.0 + 0.4 * bump);
  float wideStrip = 1.0 - thinStrip1 - thinStrip2;
  float noise = snoise(uv - t);
  edge += (1.0 - edge) * u_distortion * noise;
  direction += diagBLtoTR;
  direction -= 2.0 * noise * diagBLtoTR * (smoothstep(0.0, 1.0, edge) * (1.0 - smoothstep(0.0, 1.0, edge)));
  direction *= mix(1.0, 1.0 - edge, smoothstep(0.5, 1.0, u_contour));
  direction -= 1.7 * edge * smoothstep(0.5, 1.0, u_contour);
  direction += 0.2 * pow(u_contour, 4.0) * (1.0 - smoothstep(0.0, 1.0, edge));
  bump *= clamp(pow(uv.y, 0.1), 0.3, 1.0);
  direction *= 0.1 + (1.1 - edge) * bump;
  direction *= 0.4 + 0.6 * (1.0 - smoothstep(0.5, 1.0, edge));
  direction += 0.18 * (smoothstep(0.1, 0.2, uv.y) * (1.0 - smoothstep(0.2, 0.4, uv.y)));
  direction += 0.03 * (smoothstep(0.1, 0.2, 1.0 - uv.y) * (1.0 - smoothstep(0.2, 0.4, 1.0 - uv.y)));
  direction *= 0.5 + 0.5 * pow(uv.y, 2.0);
  direction *= cycleWidth;
  direction -= t + dot(u_tilt, vec2(0.35, 0.2));
  float colorDispersion = clamp(1.0 - bump, 0.0, 1.0);
  float dispersionRed = colorDispersion;
  dispersionRed += 0.03 * bump * noise;
  dispersionRed += 5.0 * (smoothstep(-0.1, 0.2, uv.y) * (1.0 - smoothstep(0.1, 0.5, uv.y))) * (smoothstep(0.4, 0.6, bump) * (1.0 - smoothstep(0.4, 1.0, bump)));
  dispersionRed -= diagBLtoTR;
  float dispersionBlue = colorDispersion * 1.3;
  dispersionBlue += (smoothstep(0.0, 0.4, uv.y) * (1.0 - smoothstep(0.1, 0.8, uv.y))) * (smoothstep(0.4, 0.6, bump) * (1.0 - smoothstep(0.4, 0.8, bump)));
  dispersionBlue -= 0.2 * edge;
  dispersionRed *= u_shiftRed / 20.0;
  dispersionBlue *= u_shiftBlue / 20.0;
  float softness = 0.05 * u_softness;
  float blur = softness + 0.5 * smoothstep(1.0, 10.0, u_repetition) * smoothstep(0.0, 1.0, edge);
  float smallCanvas = 1.0 - smoothstep(100.0, 500.0, min(u_resolution.x, u_resolution.y));
  blur += smallCanvas * smoothstep(0.0, 1.0, edge);
  float rExtraBlur = softness * (0.05 + 0.1 * (u_shiftRed / 20.0) * bump);
  float gExtraBlur = softness * 0.05 / max(0.001, abs(1.0 - diagBLtoTR));
  vec3 w = vec3(thinStrip1 * cycleWidth, thinStrip2 * cycleWidth, wideStrip);
  w[1] -= 0.02 * smoothstep(0.0, 1.0, edge + bump);
  float stripeR = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripeR, w, blur + fwidth(stripeR) + rExtraBlur, bump, u_colorTint.r);
  float stripeG = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripeG, w, blur + fwidth(stripeG) + gExtraBlur, bump, u_colorTint.g);
  float stripeB = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripeB, w, blur + fwidth(stripeB), bump, u_colorTint.b);
  vec3 sheen = mix(vec3(1.0), u_colorTint.rgb, 0.45 * u_colorTint.a);
  r *= sheen.r; g *= sheen.g; b *= sheen.b;
  float rim = smoothstep(0.78, 1.0, depth) * u_light;
  r *= 1.0 - rim * 0.62; g *= 1.0 - rim * 0.62; b *= 1.0 - rim * 0.58;
  float pour = u_reveal * 1.25 - 0.1;
  opacity *= smoothstep(1.0 - pour, 1.15 - pour, depth) * smoothstep(0.0, 0.25, u_reveal);
  vec3 color = vec3(r, g, b) * opacity;
  vec3 back = u_colorBack.rgb * u_colorBack.a;
  color += back * (1.0 - opacity);
  opacity += u_colorBack.a * (1.0 - opacity);
  color += 1.0 / 256.0 * (fract(sin(dot(0.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - 0.5);
  fragColor = vec4(color, opacity);
}`;

const clampV = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const parseColor = (() => {
  let context: CanvasRenderingContext2D | null = null;
  return (value: string, fallback: number[]): number[] => {
    if (typeof document === 'undefined') return fallback;
    if (!context) context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!context) return fallback;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = 'rgba(0,0,0,0)';
    context.fillStyle = String(value);
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return [r / 255, g / 255, b / 255, a / 255];
  };
})();

const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('MetallicPaint: failed to load the image'));
    image.src = src;
  });

const isVector = async (src: string): Promise<boolean> => {
  if (/\.svg($|[?#])/i.test(src) || src.startsWith('data:image/svg+xml')) return true;
  if (!src.startsWith('blob:')) return false;
  try { const blob = await (await fetch(src)).blob(); return blob.type === 'image/svg+xml'; }
  catch { return false; }
};

const drawImageSource = async (src: string): Promise<HTMLCanvasElement> => {
  const [image, vector] = await Promise.all([loadImage(src), isVector(src)]);
  let width = image.naturalWidth || image.width || MAX_SIDE;
  let height = image.naturalHeight || image.height || MAX_SIDE;
  const longest = Math.max(width, height);
  const fit = vector ? MAX_SIDE / longest : clampV(1024 / longest, 1, MAX_SIDE / longest);
  width = Math.max(1, Math.round(width * fit));
  height = Math.max(1, Math.round(height * fit));
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(image, 0, 0, width, height);
  const data = ctx.getImageData(0, 0, width, height);
  let opaque = true;
  for (let i = 3; i < data.data.length; i += 4) { if (data.data[i] < 250) { opaque = false; break; } }
  if (opaque) {
    for (let i = 0; i < data.data.length; i += 4) {
      const light = Math.min(data.data[i], data.data[i + 1], data.data[i + 2]);
      data.data[i + 3] = Math.round(clampV((250 - light) / 30, 0, 1) * 255);
    }
    ctx.putImageData(data, 0, 0);
  }
  return canvas;
};

const drawTextSource = async (text: string, fontFamily: string, fontWeight: number): Promise<HTMLCanvasElement | null> => {
  const size = 320;
  const font = `${fontWeight} ${size}px ${fontFamily}`;
  try { await document.fonts?.load(font, text); } catch { return null; }
  const probe = document.createElement('canvas').getContext('2d')!;
  probe.font = font;
  const metrics = probe.measureText(text);
  const ascent = metrics.actualBoundingBoxAscent || size * 0.8;
  const descent = metrics.actualBoundingBoxDescent || size * 0.2;
  const left = metrics.actualBoundingBoxLeft || 0;
  const right = metrics.actualBoundingBoxRight || metrics.width;
  const pad = size * 0.12;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(left + right + pad * 2);
  canvas.height = Math.ceil(ascent + descent + pad * 2);
  const ctx = canvas.getContext('2d')!;
  ctx.font = font; ctx.fillStyle = '#000'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, pad + left, pad + ascent);
  return canvas;
};

const nextTask = () => new Promise<void>(resolve => {
  const channel = new MessageChannel();
  channel.port1.onmessage = () => { channel.port1.close(); resolve(); };
  channel.port2.postMessage(0);
});

const preparePoisson = (mask: Uint8Array, width: number, height: number) => {
  const interior: number[] = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if (!mask[i]) continue;
      const boundary = x === 0 || y === 0 || x === width - 1 || y === height - 1 || !mask[i-1] || !mask[i+1] || !mask[i-width] || !mask[i+width] || !mask[i-width-1] || !mask[i-width+1] || !mask[i+width-1] || !mask[i+width+1];
      if (!boundary) interior.push(i);
    }
  }
  const field = new Float32Array(width * height);
  const red: number[] = []; const black: number[] = [];
  interior.forEach(i => (((i % width) + Math.floor(i / width)) % 2 === 0 ? red.push(i) : black.push(i)));
  const relax = (list: number[]) => {
    for (let k = 0; k < list.length; k++) {
      const i = list[k];
      field[i] = 1.9 * ((0.01 + field[i+1] + field[i-1] + field[i-width] + field[i+width]) / 4) - 0.9 * field[i];
    }
  };
  const peak = () => { let top = 0; interior.forEach(i => { if (field[i] > top) top = field[i]; }); return top || 1; };
  return { field, red, black, relax, peak };
};

const solvePoisson = async (mask: Uint8Array, width: number, height: number, live: () => boolean) => {
  const { field, red, black, relax, peak } = preparePoisson(mask, width, height);
  await nextTask(); if (!live()) return null;
  const batch = clampV(Math.floor(RELAX_BUDGET / Math.max(1, red.length + black.length)), 1, 8);
  for (let iteration = 0; iteration < 40; iteration++) {
    relax(red); relax(black);
    if (iteration % batch === batch - 1 && iteration < 39) { await nextTask(); if (!live()) return null; }
  }
  return { field, peak: peak() };
};

const readMask = (source: HTMLCanvasElement, workW: number, workH: number) => {
  const small = document.createElement('canvas');
  small.width = workW; small.height = workH;
  const smallCtx = small.getContext('2d', { willReadFrequently: true })!;
  smallCtx.drawImage(source, 0, 0, workW, workH);
  const smallData = smallCtx.getImageData(0, 0, workW, workH).data;
  const mask = new Uint8Array(workW * workH);
  for (let i = 0; i < mask.length; i++) mask[i] = smallData[i * 4 + 3] > 0 ? 1 : 0;
  return { small, smallCtx, mask };
};

const drawDepth = async (work: ReturnType<typeof readMask>, solved: { field: Float32Array; peak: number }, workW: number, workH: number, width: number, height: number, live: () => boolean) => {
  const { small, smallCtx, mask } = work;
  const gradient = smallCtx.createImageData(workW, workH);
  for (let i = 0; i < mask.length; i++) {
    const p = i * 4;
    const value = mask[i] ? 255 * (1 - solved.field[i] / solved.peak) : 255;
    gradient.data[p] = value; gradient.data[p+1] = value; gradient.data[p+2] = value;
    gradient.data[p+3] = mask[i] ? 255 : 0;
  }
  smallCtx.putImageData(gradient, 0, 0);
  const out = document.createElement('canvas');
  out.width = width; out.height = height;
  const outCtx = out.getContext('2d', { willReadFrequently: true })!;
  outCtx.imageSmoothingEnabled = true; outCtx.imageSmoothingQuality = 'high';
  if (width <= workW || height <= workH) { outCtx.drawImage(small, 0, 0, workW, workH, 0, 0, width, height); return outCtx.getImageData(0, 0, width, height); }
  const image = outCtx.createImageData(width, height);
  const rows = Math.max(1, Math.floor(STRIP_PIXELS / width));
  for (let y = 0; y < height; y += rows) {
    const strip = Math.min(rows, height - y);
    outCtx.save(); outCtx.beginPath(); outCtx.rect(0, y, width, strip); outCtx.clip();
    outCtx.drawImage(small, 0, 0, workW, workH, 0, 0, width, height); outCtx.restore();
    image.data.set(outCtx.getImageData(0, y, width, strip).data, y * width * 4);
    if (y + strip < height) { await nextTask(); if (!live()) return null; }
  }
  return image;
};

const packChannels = async (result: ImageData, source: HTMLCanvasElement, width: number, height: number, live: () => boolean) => {
  const original = source.getContext('2d', { willReadFrequently: true })!.getImageData(0, 0, width, height).data;
  const bounds: [number, number, number, number] = [width, height, -1, -1];
  const rows = Math.max(1, Math.floor(STRIP_PIXELS / width));
  for (let y = 0, i = 0; y < height; y++) {
    if (y && y % rows === 0) { await nextTask(); if (!live()) return null; }
    for (let x = 0; x < width; x++, i += 4) {
      const alpha = original[i + 3];
      if (alpha === 0) { result.data[i] = 255; result.data[i+1] = 0; }
      else {
        result.data[i] = result.data[i+3] === 0 ? 0 : result.data[i];
        result.data[i+1] = alpha;
        if (x < bounds[0]) bounds[0] = x; if (x > bounds[2]) bounds[2] = x;
        if (y < bounds[1]) bounds[1] = y; bounds[3] = y;
      }
      result.data[i+2] = 255; result.data[i+3] = 255;
    }
  }
  return bounds;
};

const processShape = async (source: HTMLCanvasElement, live: () => boolean) => {
  await nextTask(); if (!live()) return null;
  const width = source.width; const height = source.height;
  const fit = WORKING_SIZE / Math.min(width, height);
  const workW = Math.max(2, Math.round(width * fit));
  const workH = Math.max(2, Math.round(height * fit));
  const work = readMask(source, workW, workH);
  await nextTask(); if (!live()) return null;
  const solved = await solvePoisson(work.mask, workW, workH, live);
  if (!solved) return null;
  await nextTask(); if (!live()) return null;
  const image = await drawDepth(work, solved, workW, workH, width, height, live);
  if (!image) return null;
  await nextTask(); if (!live()) return null;
  const bounds = await packChannels(image, source, width, height, live);
  if (!bounds) return null;
  return { image, bounds };
};

const compileShader = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source); gl.compileShader(shader);
  return shader;
};

interface MetallicPaintProps {
  imageSrc?: string;
  text?: string;
  fontFamily?: string;
  fontWeight?: number;
  color?: string;
  backgroundColor?: string;
  density?: number;
  softness?: number;
  dispersion?: number;
  distortion?: number;
  edgeBend?: number;
  angle?: number;
  speed?: number;
  scale?: number;
  rotation?: number;
  mouseTilt?: number;
  lightMode?: boolean;
  intro?: boolean;
  paused?: boolean;
  dpr?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function MetallicPaint({
  imageSrc, text, fontFamily = 'system-ui, sans-serif', fontWeight = 800,
  color = '#d4af37', backgroundColor = 'transparent',
  density = 2, softness = 0.1, dispersion = 0.15, distortion = 0.07,
  edgeBend = 0.6, angle = 70, speed = 1, scale = 0.7,
  rotation = 0, mouseTilt = 0.5, lightMode = false, intro = true,
  paused = false, dpr, className = '', style,
}: MetallicPaintProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<{ setPending: (v: boolean) => void; setImage: (s: unknown) => void; wake: () => void; redraw: () => void } | null>(null);
  const settingsRef = useRef<Record<string, unknown>>({});

  settingsRef.current = {
    tint: parseColor(color, [1, 1, 1, 1]),
    back: parseColor(backgroundColor, [0, 0, 0, 0]),
    density: clampV(density, 0.5, 12), softness: clampV(softness, 0, 1),
    dispersion: clampV(dispersion, -1, 1), distortion: clampV(distortion, 0, 1),
    edgeBend: clampV(edgeBend, 0, 1), angle, speed, scale: Math.max(0.05, scale),
    rotation, mouseTilt: clampV(mouseTilt, 0, 1.5), lightMode, intro, paused, dpr,
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }) as WebGL2RenderingContext | null;
    if (!gl) return;

    const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const uniforms: Record<string, WebGLUniformLocation | null> = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i);
      if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    gl.uniform1i(uniforms.u_image, 0);

    const vao = gl.createVertexArray(); const buffer = gl.createBuffer();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255,0,255,255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const state = {
      raf: 0, last: 0, time: 0, visible: true, ready: true, pending: false,
      hasImage: false, imageAspect: 1, imageWidth: 1, imageHeight: 1, bounds: null as number[] | null,
      width: 0, height: 0, revealStart: -1,
      reveal: (settingsRef.current.intro as boolean) && !reduce ? 0 : 1,
      tiltX: 0, tiltY: 0, velocityX: 0, velocityY: 0, targetX: 0, targetY: 0, alive: true,
    };

    const resize = () => {
      const s = settingsRef.current;
      const rect = container.getBoundingClientRect();
      const base = (s.dpr as number | undefined) ?? Math.min(window.devicePixelRatio || 1, 2);
      let ratio = Math.max(base, 2);
      if (rect.width * rect.height * ratio * ratio > MAX_PIXELS) ratio *= Math.sqrt(MAX_PIXELS / (rect.width * rect.height * ratio * ratio));
      const w = Math.max(1, Math.round(rect.width * ratio));
      const h = Math.max(1, Math.round(rect.height * ratio));
      if (w === state.width && h === state.height) return;
      state.width = w; state.height = h; canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    };

    const draw = () => {
      const s = settingsRef.current;
      if (!state.ready || state.pending || !state.hasImage) { gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); return; }
      gl.useProgram(program);
      gl.uniform2f(uniforms.u_resolution, state.width, state.height);
      gl.uniform1f(uniforms.u_time, state.time);
      gl.uniform1f(uniforms.u_imageAspect, state.imageAspect);
      gl.uniform1f(uniforms.u_scale, s.scale as number);
      gl.uniform1f(uniforms.u_rotation, s.rotation as number);
      const back = s.back as number[];
      const tint = s.tint as number[];
      gl.uniform4f(uniforms.u_colorBack, back[0], back[1], back[2], back[3]);
      gl.uniform4f(uniforms.u_colorTint, tint[0], tint[1], tint[2], tint[3]);
      gl.uniform1f(uniforms.u_softness, s.softness as number);
      gl.uniform1f(uniforms.u_repetition, s.density as number);
      gl.uniform1f(uniforms.u_shiftRed, s.dispersion as number);
      gl.uniform1f(uniforms.u_shiftBlue, s.dispersion as number);
      gl.uniform1f(uniforms.u_distortion, s.distortion as number);
      gl.uniform1f(uniforms.u_contour, s.edgeBend as number);
      gl.uniform1f(uniforms.u_angle, s.angle as number);
      gl.uniform2f(uniforms.u_tilt, state.tiltX, state.tiltY);
      gl.uniform1f(uniforms.u_reveal, state.reveal);
      gl.uniform1f(uniforms.u_light, (s.lightMode as boolean) ? 1 : 0);
      gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindVertexArray(vao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const wake = () => { if (!state.raf && state.alive && state.visible) state.raf = requestAnimationFrame(frame); };

    const frame = (now: number) => {
      state.raf = 0; if (!state.alive) return;
      const s = settingsRef.current;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1/60;
      state.last = now;
      if (!(s.paused as boolean) && !reduce && s.speed !== 0) state.time += dt * (s.speed as number);
      if (state.reveal < 1 && !state.pending) {
        if (state.revealStart < 0) state.revealStart = now;
        const progress = clampV((now - state.revealStart) / 1600, 0, 1);
        state.reveal = 1 - (1 - progress) ** 3;
      }
      const h = dt / Math.max(1, Math.ceil(dt / (1/240)));
      state.velocityX += (60 * ((s.mouseTilt as number) * state.targetX - state.tiltX) - 14 * state.velocityX) * h;
      state.velocityY += (60 * ((s.mouseTilt as number) * state.targetY - state.tiltY) - 14 * state.velocityY) * h;
      state.tiltX += state.velocityX * h; state.tiltY += state.velocityY * h;
      draw();
      const moving = !(s.paused as boolean) && !reduce && s.speed !== 0;
      if (moving || state.reveal < 1) state.raf = requestAnimationFrame(frame); else state.last = 0;
    };

    const upload = (shape: { image: ImageData; bounds: number[] } | null) => {
      state.pending = false;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      if (shape) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, shape.image);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        state.imageAspect = shape.image.width / shape.image.height;
        state.imageWidth = shape.image.width; state.imageHeight = shape.image.height;
        state.bounds = shape.bounds; state.hasImage = true;
      } else {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255,0,255,255]));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        state.bounds = null; state.hasImage = false;
      }
    };

    engineRef.current = {
      setPending: (v) => { state.pending = v; draw(); },
      setImage: (shape) => { upload(shape as { image: ImageData; bounds: number[] } | null); draw(); wake(); },
      wake, redraw: () => { resize(); draw(); wake(); },
    };

    const resizeObserver = new ResizeObserver(() => { resize(); draw(); });
    resizeObserver.observe(container);
    const visibility = new IntersectionObserver(entries => {
      state.visible = entries.some(e => e.isIntersecting); if (state.visible) wake();
    });
    visibility.observe(container);

    const onMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      state.targetX = clampV(((event.clientX - rect.left) / rect.width) * 2 - 1, -1.2, 1.2);
      state.targetY = clampV(((event.clientY - rect.top) / rect.height) * 2 - 1, -1.2, 1.2);
      wake();
    };
    const onLeave = () => { state.targetX = 0; state.targetY = 0; wake(); };
    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); state.alive = false; });

    resize(); draw(); wake();

    return () => {
      state.alive = false; cancelAnimationFrame(state.raf);
      resizeObserver.disconnect(); visibility.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      engineRef.current = null;
      gl.deleteTexture(texture); gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao); gl.deleteProgram(program);
    };
  }, []);

  useEffect(() => {
    let active = true;
    const source = text ? drawTextSource(text, fontFamily, fontWeight) : imageSrc ? drawImageSource(imageSrc) : null;
    if (!source) { engineRef.current?.setImage(null); return; }
    engineRef.current?.setPending(true);
    source
      .then(canvas => (active && canvas ? processShape(canvas, () => active) : null))
      .then(shape => { if (active && shape) engineRef.current?.setImage(shape); })
      .catch(() => { if (active) engineRef.current?.setImage(null); });
    return () => { active = false; };
  }, [imageSrc, text, fontFamily, fontWeight]);

  useEffect(() => { engineRef.current?.redraw(); });

  return (
    <div ref={containerRef} className={`metallic-paint ${className}`.trim()} style={style}>
      <canvas ref={canvasRef} className="metallic-paint-canvas" />
    </div>
  );
}
