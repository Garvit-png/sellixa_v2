'use client';

import { useEffect, useRef, useState } from 'react';
import './NeonLogo.css';

const FLOOR = 34;
const MAX_RENDER_DIM = 2400;
const GROW_SECONDS = 0.9;
const FLARE_LEAD = 1;
const FLARE_HOLD = 0.95;
const FLARE_SECONDS = 2.2;
const DEFAULT_COLORS = ['#ffc9f4','#ea6fe0','#d351b6','#a6f3fa','#6fd6f7','#5aaef0','#2b4bb8','#121646'];
const DEFAULT_FONT = 'Inter, system-ui, sans-serif';

const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uField;
uniform sampler2D uPalette;
uniform vec2 uRes;
uniform vec3 uBase;
uniform float uGain;
uniform float uGrow;
uniform vec3 uHand;
uniform vec3 uRadii;
uniform float uCool;
uniform float uSwell;
uniform float uLit;
uniform vec4 uFlare;
uniform float uFlareWidth;
uniform float uOpacity;
out vec4 outColor;
void main() {
  vec2 frag = gl_FragCoord.xy;
  float f = min(texture(uField, frag / uRes).r * uGain, 1.0) * uGrow;
  vec2 dv = frag - uHand.xy;
  float d2 = dot(dv, dv);
  float on = uHand.z;
  float m = uLit;
  if (on > 0.002) {
    f = min(f * (1.0 + uSwell * on * exp(-d2 / (uRadii.z * uRadii.z))), 1.0);
    float r = sqrt(d2) / uRadii.x;
    float k = r < 0.45 ? mix(1.0, 0.6, r / 0.45) : mix(0.6, 0.0, clamp((r - 0.45) / 0.55, 0.0, 1.0));
    f *= 1.0 - uCool * on * k;
    float t = clamp(1.0 - d2 / (uRadii.y * uRadii.y), 0.0, 1.0);
    m = max(m, on * t * t * (3.0 - 2.0 * t));
  }
  if (uFlare.z > 0.0) {
    float fd = length(frag - uFlare.xy);
    float lead = clamp((uFlare.z - fd) / uFlareWidth + 0.5, 0.0, 1.0);
    float trail = clamp((uFlare.w - fd) / uFlareWidth + 0.5, 0.0, 1.0);
    lead = lead * lead * (3.0 - 2.0 * lead);
    trail = trail * trail * (3.0 - 2.0 * trail);
    m = max(m, lead * (1.0 - trail));
  }
  vec4 heat = texture(uPalette, vec2((f * 255.0 + 0.5) / 256.0, 0.5));
  float grey = clamp((f * 255.0 - 70.0) / 45.0, 0.0, 1.0);
  vec3 rgb = mix(uBase, heat.rgb, m);
  float alpha = mix(grey, heat.a, m) * uOpacity;
  outColor = vec4(rgb * alpha, alpha);
}`;

const UNIFORMS = ['uField','uPalette','uRes','uBase','uGain','uGrow','uHand','uRadii','uCool','uSwell','uLit','uFlare','uFlareWidth','uOpacity'];

const clampV = (v: number, mn: number, mx: number) => Math.min(mx, Math.max(mn, v));
const num = (v: unknown, fb: number) => { const p = Number(v); return Number.isFinite(p) ? p : fb; };

const compileShader = (gl: WebGL2RenderingContext, type: number, src: string) => {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
};

const startProgram = (gl: WebGL2RenderingContext) => {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram()!;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  return { program, vertex, fragment };
};

const finishProgram = (gl: WebGL2RenderingContext, job: { program: WebGLProgram; vertex: WebGLShader; fragment: WebGLShader }) => {
  const { program, vertex, fragment } = job;
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    [vertex, fragment].forEach(s => { if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); });
  }
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); return null; }
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  for (const name of UNIFORMS) uniforms[name] = gl.getUniformLocation(program, name);
  return { program, uniforms };
};

const makeTexture = (gl: WebGL2RenderingContext) => {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  return t;
};

const measureText = (ctx: CanvasRenderingContext2D, text: string, font: string) => {
  ctx.font = font;
  const m = ctx.measureText(text);
  const left = m.actualBoundingBoxLeft || 0;
  const right = m.actualBoundingBoxRight || m.width;
  const ascent = m.actualBoundingBoxAscent || 72;
  const descent = m.actualBoundingBoxDescent || 0;
  return { left, right, ascent, descent, width: left + right, height: ascent + descent };
};

const buildField = (canvas: HTMLCanvasElement, shape: { kind: string; text?: string; image?: HTMLImageElement; key: string } | null, settings: { scale: number; softness: number; fontFamily: string; fontWeight: number }, width: number, height: number) => {
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  if (!shape) return { unit: 1, box: [width/2, height/2, 0, 0] };
  const bW = width * settings.scale, bH = height * settings.scale;
  const cx = width/2, cy = height/2;
  let drawW = bW, drawH = bH;
  let paint: (c: CanvasRenderingContext2D, o: number) => void;
  if (shape.kind === 'text') {
    const base = `${settings.fontWeight} 100px ${settings.fontFamily}`;
    const m = measureText(ctx, shape.text!, base);
    const k = Math.min(bW / Math.max(m.width,1), bH / Math.max(m.height,1));
    const font = `${settings.fontWeight} ${100*k}px ${settings.fontFamily}`;
    drawW = m.width*k; drawH = m.height*k;
    const x = cx - drawW/2 + m.left*k, y = cy + ((m.ascent-m.descent)/2)*k;
    paint = (t, o) => { t.font = font; t.textAlign = 'left'; t.textBaseline = 'alphabetic'; t.fillStyle = '#fff'; t.fillText(shape.text!, x-o, y); };
  } else {
    const img = shape.image!;
    const iw = img.naturalWidth||img.width||1, ih = img.naturalHeight||img.height||1;
    const k = Math.min(bW/iw, bH/ih);
    drawW = iw*k; drawH = ih*k;
    paint = (t, o) => t.drawImage(img, cx-drawW/2-o, cy-drawH/2, drawW, drawH);
  }
  const unit = Math.sqrt(Math.max(drawW*drawH,1)) / 139;
  const offset = width*3+64;
  ctx.shadowColor = '#fff';
  ctx.shadowBlur = (6 + settings.softness*16) * unit;
  ctx.shadowOffsetX = offset; ctx.shadowOffsetY = 0;
  paint(ctx, offset); paint(ctx, offset);
  ctx.shadowColor = 'transparent';
  return { unit, box: [cx, cy, drawW, drawH] };
};

const measureGain = (canvas: HTMLCanvasElement) => {
  const probe = document.createElement('canvas');
  const scale = Math.min(1, 320/Math.max(canvas.width, canvas.height));
  probe.width = Math.max(1, Math.round(canvas.width*scale));
  probe.height = Math.max(1, Math.round(canvas.height*scale));
  const ctx = probe.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(canvas, 0, 0, probe.width, probe.height);
  const data = ctx.getImageData(0, 0, probe.width, probe.height).data;
  let peak = 0;
  for (let i = 0; i < data.length; i += 4) if (data[i] > peak) peak = data[i];
  return peak > 0 ? clampV(235/peak, 1, 4) : 1;
};

interface NeonLogoProps {
  text?: string;
  fontFamily?: string;
  fontWeight?: number;
  scale?: number;
  baseColor?: string;
  colors?: string[];
  heat?: number;
  radius?: number;
  softness?: number;
  swell?: number;
  idle?: string;
  speed?: number;
  igniteOnClick?: boolean;
  interactive?: boolean;
  intro?: boolean;
  opacity?: number;
  dpr?: number;
  className?: string;
  style?: React.CSSProperties;
}

const NeonLogo = ({
  text = 'NEON', fontFamily = DEFAULT_FONT, fontWeight = 500,
  scale = 0.7, baseColor = '#a855f7', colors = DEFAULT_COLORS,
  heat = 0.5, radius = 1.5, softness = 0.25, swell = 0.1,
  idle = 'drift', speed = 2, igniteOnClick = true,
  interactive = true, intro = true, opacity = 1, dpr, className = '', ...rest
}: NeonLogoProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wakeRef = useRef<((s: typeof shape) => void) | null>(null);
  const releaseRef = useRef(0);
  const [generation, setGeneration] = useState(0);
  const [shape, setShape] = useState<{ kind: string; text?: string; image?: HTMLImageElement; key: string } | null>(null);

  const palette = Array.isArray(colors) && colors.length ? colors.map(String) : DEFAULT_COLORS;
  const settings = {
    text: String(text ?? ''), fontFamily: fontFamily || DEFAULT_FONT,
    fontWeight: num(fontWeight, 500), scale: clampV(num(scale, 0.7), 0.1, 1),
    baseColor: String(baseColor), colors: palette,
    heat: clampV(num(heat, 0.5), 0, 1), radius: clampV(num(radius, 1.5), 0.2, 3),
    softness: clampV(num(softness, 0.25), 0, 1), swell: clampV(num(swell, 0.1), 0, 2),
    idle, speed: clampV(num(speed, 2), 0, 4),
    igniteOnClick, interactive, intro, opacity: clampV(num(opacity, 1), 0, 1), dpr,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const shapeRef = useRef(shape);
  shapeRef.current = shape;

  useEffect(() => {
    let alive = true;
    const next = { kind: 'text', text: settings.text, key: `${settings.text}|${settings.fontFamily}|${settings.fontWeight}` };
    const fonts = document.fonts;
    if (!fonts?.load) { setShape(next); return; }
    fonts.load(`${settings.fontWeight} 100px ${settings.fontFamily}`, settings.text || 'A').catch(() => null).then(() => { if (alive) setShape(next); });
    return () => { alive = false; };
  }, [settings.text, settings.fontFamily, settings.fontWeight]);

  useEffect(() => { wakeRef.current?.(shape); });

  useEffect(() => {
    const container = containerRef.current, canvas = canvasRef.current;
    if (!container || !canvas) return;
    cancelAnimationFrame(releaseRef.current);
    releaseRef.current = 0;
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false }) as WebGL2RenderingContext | null;
    if (!gl) return;
    const parallel = gl.getExtension('KHR_parallel_shader_compile') as { COMPLETION_STATUS_KHR: number } | null;
    let job: ReturnType<typeof startProgram> | null = startProgram(gl);
    let surface: ReturnType<typeof finishProgram> | null = null;
    if (!parallel) { surface = finishProgram(gl, job!); job = null; if (!surface) return; }
    const vao = gl.createVertexArray()!;
    const fieldTex = makeTexture(gl), paletteTex = makeTexture(gl);
    const fieldCanvas = document.createElement('canvas');
    const probe = document.createElement('canvas'); probe.width = 1; probe.height = 1;
    const probeCtx = probe.getContext('2d', { willReadFrequently: true })!;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const state = {
      width: 1, height: 1, ratio: 1, shape: null as typeof shape,
      fieldKey: '', paletteKey: '', base: [0.84, 0.69, 0.22] as number[],
      baseKey: '', gain: 1, unit: 1, box: [0,0,0,0] as number[],
      grow: 0, growing: false, shown: false,
      pointer: { x:0, y:0, inside: false },
      hand: { x:0, y:0, tx:0, ty:0, power:0, placed: false },
      drift: 0, release: 1, anchor: null as { x:number; y:number } | null,
      flare: null as { x:number; y:number; age:number } | null,
    };
    let raf = 0, last = 0, visible = true, alive = true, lost = false;

    const toRgb = (val: string) => {
      if (!probeCtx || !val) return [1,1,1];
      const css = /^[0-9a-f]{3,8}$/i.test(val) ? `#${val}` : val;
      probeCtx.clearRect(0,0,1,1); probeCtx.fillStyle = '#000'; probeCtx.fillStyle = css; probeCtx.fillRect(0,0,1,1);
      const [r,g,b] = probeCtx.getImageData(0,0,1,1).data;
      return [r,g,b];
    };

    const syncPalette = (s: typeof settings) => {
      const key = s.colors.join('|'); if (key === state.paletteKey) return; state.paletteKey = key;
      const stops = s.colors.map(c => toRgb(c)); if (stops.length === 1) stops.push(stops[0]);
      const table = new Uint8Array(256*4);
      for (let i = FLOOR; i < 256; i++) {
        const x = ((i-FLOOR)/(255-FLOOR))*(stops.length-1); const k = Math.min(stops.length-2, Math.floor(x)); const f = x-k;
        for (let c = 0; c < 3; c++) table[i*4+c] = Math.round(stops[k][c]+(stops[k+1][c]-stops[k][c])*f);
        table[i*4+3] = Math.round(255*clampV((i-FLOOR)/26,0,1));
      }
      gl.bindTexture(gl.TEXTURE_2D, paletteTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, table);
    };

    const syncBase = (s: typeof settings) => {
      if (s.baseColor === state.baseKey) return; state.baseKey = s.baseColor;
      state.base = toRgb(s.baseColor).map((v: number) => v/255);
    };

    const syncField = () => {
      const s = settingsRef.current;
      const key = `${state.shape?.key??''}|${canvas.width}x${canvas.height}|${s.scale}|${s.softness}`;
      if (key === state.fieldKey) return; state.fieldKey = key;
      const built = buildField(fieldCanvas, state.shape, s, canvas.width, canvas.height);
      if (!built) return;
      state.unit = built.unit; state.box = built.box;
      state.gain = state.shape ? measureGain(fieldCanvas) : 1;
      gl.bindTexture(gl.TEXTURE_2D, fieldTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, fieldCanvas);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    };

    const render = () => {
      if (!surface || lost) return;
      const s = settingsRef.current; syncPalette(s); syncBase(s); syncField();
      const u = surface.uniforms; const r = state.ratio; const hand = state.hand;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.BLEND); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(surface.program); gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, fieldTex);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, paletteTex);
      gl.uniform1i(u.uField, 0); gl.uniform1i(u.uPalette, 1);
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform3f(u.uBase, state.base[0], state.base[1], state.base[2]);
      gl.uniform1f(u.uGain, state.gain);
      const grow = state.grow; gl.uniform1f(u.uGrow, grow*grow*(3-2*grow));
      gl.uniform3f(u.uHand, hand.x*r, canvas.height-hand.y*r, hand.power);
      const unit = state.unit; const spread = s.radius;
      gl.uniform3f(u.uRadii, (60+s.heat*50)*unit*spread, (95+s.heat*55)*unit*spread, 62*unit*spread);
      gl.uniform1f(u.uCool, 0.35+s.heat*0.55);
      gl.uniform1f(u.uSwell, 0.75*s.swell);
      gl.uniform1f(u.uLit, s.idle==='lit' ? 1 : 0);
      const flare = state.flare; const flareWidth = 70*unit;
      if (flare) {
        const [cx,cy,bw,bh] = state.box; const fx=flare.x*r, fy=flare.y*r;
        const reach = Math.max(Math.hypot(fx-(cx-bw/2),fy-(cy-bh/2)),Math.hypot(fx-(cx+bw/2),fy-(cy-bh/2)),Math.hypot(fx-(cx-bw/2),fy-(cy+bh/2)),Math.hypot(fx-(cx+bw/2),fy-(cy+bh/2)))+flareWidth*1.5;
        const lead = clampV(flare.age/FLARE_LEAD,0,1), trail = clampV((flare.age-FLARE_HOLD)/(FLARE_SECONDS-FLARE_HOLD),0,1);
        const leadFront = reach*(1-(1-lead)*(1-lead))-flareWidth, trailFront = trail>0 ? reach*trail*trail*(3-2*trail)-flareWidth : -1e6;
        gl.uniform4f(u.uFlare, fx, canvas.height-fy, Math.max(leadFront,0.001), trailFront);
      } else { gl.uniform4f(u.uFlare,0,0,0,0); }
      gl.uniform1f(u.uFlareWidth, flareWidth);
      gl.uniform1f(u.uOpacity, s.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
    };

    const resize = () => {
      const s = settingsRef.current;
      const width = Math.max(1, container.clientWidth), height = Math.max(1, container.clientHeight);
      const base = Math.min(s.dpr||window.devicePixelRatio||1, 2);
      const longest = Math.max(width,height)*base;
      const ratio = longest > MAX_RENDER_DIM ? (base*MAX_RENDER_DIM)/longest : base;
      const pw = Math.max(1, Math.round(width*ratio)), ph = Math.max(1, Math.round(height*ratio));
      if (canvas.width!==pw||canvas.height!==ph) { canvas.width=pw; canvas.height=ph; }
      state.width=width; state.height=height; state.ratio=ph/height; render();
    };

    const ready = () => {
      if (surface) return true;
      if (!job||!parallel||!gl.getProgramParameter(job.program, parallel.COMPLETION_STATUS_KHR)) return false;
      surface = finishProgram(gl, job); job=null; return Boolean(surface);
    };

    const driftTarget = () => {
      const [cx,cy,bw,bh] = state.box; const r = state.ratio||1; const t = state.drift;
      return { x:(cx+Math.sin(t*0.53)*bw*0.42+Math.sin(t*1.31+1.7)*bw*0.06)/r, y:(cy+Math.sin(t*0.79+0.6)*bh*0.32)/r };
    };

    const wake = () => { if (!raf&&alive&&visible&&!document.hidden&&!lost) raf=requestAnimationFrame(frame); };

    const frame = (now: number) => {
      raf=0; if (!alive||!visible||document.hidden||lost) return;
      if (!ready()) { if (job) raf=requestAnimationFrame(frame); return; }
      const s = settingsRef.current; const dt = last ? Math.min(0.05,(now-last)/1000) : 0; last=now;
      if (state.growing) { state.grow=Math.min(1,state.grow+dt/GROW_SECONDS); if (state.grow>=1) state.growing=false; }
      const hand=state.hand, pointer=state.pointer;
      const hovering = s.interactive&&pointer.inside;
      const drifting = !hovering&&s.idle==='drift'&&!reduce&&Boolean(state.shape);
      let want=0;
      if (hovering) { hand.tx=pointer.x; hand.ty=pointer.y; state.anchor={x:hand.x,y:hand.y}; state.release=0; want=1; }
      else if (drifting) { state.drift+=dt*s.speed; state.release=Math.min(1,state.release+dt/1.4); const spot=driftTarget(); const blend=state.release*state.release*(3-2*state.release); const from=state.anchor||spot; hand.tx=from.x+(spot.x-from.x)*blend; hand.ty=from.y+(spot.y-from.y)*blend; want=state.grow; }
      if (!hand.placed&&want) { hand.x=hand.tx; hand.y=hand.ty; hand.placed=true; }
      const follow=1-Math.pow(0.002,dt);
      hand.x+=(hand.tx-hand.x)*follow; hand.y+=(hand.ty-hand.y)*follow;
      hand.power+=(want-hand.power)*(1-Math.pow(0.01,dt));
      if (!want&&hand.power<0.004) { hand.power=0; hand.placed=false; }
      if (state.flare) { state.flare.age+=dt; if (state.flare.age>=FLARE_SECONDS) state.flare=null; }
      render();
      const settling = state.growing||Math.abs(want-hand.power)>0.004||Math.abs(hand.tx-hand.x)>0.05||Math.abs(hand.ty-hand.y)>0.05||Boolean(state.flare)||drifting;
      if (settling) raf=requestAnimationFrame(frame); else last=0;
    };

    const adopt = (next: typeof shape) => {
      if (!next||next===state.shape) return;
      const first = !state.shown; state.shape=next; state.shown=true;
      const animate = !reduce&&(first ? settingsRef.current.intro : true);
      state.grow = animate ? 0 : 1; state.growing = animate;
    };

    const locate = (e: PointerEvent) => { const rect=container.getBoundingClientRect(); const x=e.clientX-rect.left, y=e.clientY-rect.top; return { x, y, inside:x>=0&&y>=0&&x<=rect.width&&y<=rect.height }; };

    const onPointerMove = (e: PointerEvent) => { const s=locate(e); state.pointer.x=s.x; state.pointer.y=s.y; state.pointer.inside=s.inside; wake(); };
    const onPointerDown = (e: PointerEvent) => { const s=settingsRef.current; if (!s.interactive||!s.igniteOnClick||e.button!==0||reduce) return; const sp=locate(e); if (!sp.inside) return; state.flare={x:sp.x,y:sp.y,age:0}; wake(); };
    const onPointerLeave = () => { state.pointer.inside=false; wake(); };
    const onVisibility = () => { last=0; wake(); };
    const onLost = (e: Event) => { e.preventDefault(); lost=true; cancelAnimationFrame(raf); raf=0; };
    const onRestored = () => setGeneration(v=>v+1);

    const ro = new ResizeObserver(resize); ro.observe(container);
    const io = new IntersectionObserver(entries => { visible=entries.some(e=>e.isIntersecting); if (visible){last=0;wake();} }); io.observe(container);
    window.addEventListener('pointermove', onPointerMove as EventListener, { passive:true });
    container.addEventListener('pointerdown', onPointerDown as EventListener);
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    adopt(shapeRef.current); resize(); wake();
    wakeRef.current = (next) => { adopt(next); if (!raf) render(); wake(); };

    return () => {
      alive=false; cancelAnimationFrame(raf); wakeRef.current=null;
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onPointerMove as EventListener);
      container.removeEventListener('pointerdown', onPointerDown as EventListener);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (!gl.isContextLost()) { gl.deleteVertexArray(vao); gl.deleteTexture(fieldTex); gl.deleteTexture(paletteTex); if (surface) gl.deleteProgram(surface.program); }
      const free = () => { releaseRef.current=0; if (!canvas.isConnected&&!gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext(); };
      if (canvas.isConnected) releaseRef.current=requestAnimationFrame(free); else free();
    };
  }, [generation]);

  return (
    <div ref={containerRef} className={`neon-logo-container${className ? ` ${className}` : ''}`} {...rest}>
      <canvas ref={canvasRef} className="neon-logo-canvas" aria-hidden="true" />
    </div>
  );
};

export default NeonLogo;
