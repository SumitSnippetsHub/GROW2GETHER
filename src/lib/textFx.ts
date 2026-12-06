/**
 * WebGL character reveals, ported from Codrops' Text Character Animations
 * (MIT, https://github.com/codrops/TextCharacterAnimations):
 *
 * - photon: each letter comes out of the dark like a photo taken in very low
 *   light, sensor noise first, then the exposure builds and the noise clears (18 Photon)
 * - caustics: each letter arrives as the shifting light a rippling water
 *   surface throws on a pool floor, then the water calms into the crisp letter (19 Caustics)
 *
 * The page text keeps the layout and is what screen readers read. While an
 * effect plays it turns transparent and a canvas over it draws the same
 * letters through the variation's shader; the last frame is the plain
 * letters, and the canvas fades out over the page text.
 *
 * Differences from the demo: letters are measured with Ranges instead of
 * SplitText, so the markup is never changed; the shaders paint ink on a light
 * page rather than light on a dark one; and text drawn with the logo
 * gradient (background-clip: text) is drawn with the same gradient.
 */
import { gsap } from "gsap";

export type FxName = "photon" | "caustics";

export interface TextFxEffect {
  /** Starts working out the letters' texture ahead of play. */
  prepare(): void;
  /** Plays from hidden; onDone runs once the page text shows again. */
  play(onDone?: () => void): void;
  /** Back to hidden, ready to play. */
  reset(): void;
  /** The plain page text, at once. */
  show(): void;
  /** Ends a play the layout has moved under. */
  refresh(): void;
  /** Frees the texture and WebGL; the next play builds them again. */
  sleep(): void;
  kill(): void;
}

const settings = {
  // how far the canvas reaches past the text on every side, in em, for whatever spreads past the letters
  pad: 1.2,
  // the canvas never draws at more device pixels per CSS pixel than this, nor more device pixels in all
  maxPixelRatio: 2,
  maxPixels: 2_500_000,
  // seconds the last frame is held, so every letter has surely finished
  hold: 0.03,
  // seconds the canvas takes to fade out over the page text
  handover: 0.4,
  // the most WebGL canvases kept running at once; the one used longest ago gives up its WebGL first
  live: 8,
  // milliseconds the page must have been still before WebGL is started ahead of play
  still: 800,
};

type Variation = {
  fragment: string;
  // seconds each letter takes
  duration: number;
  // seconds between two letters starting, and between the starts of two lines
  letter: number;
  line: number;
  // how soft the blurred letters (G) are, in em; 0 for none
  blur: number;
  // em the letters' starts are blended over (A)
  smoothStart: number;
};

// One triangle over the whole canvas, with vUv running down the page like the texture
const VERTEX = `#version 300 es
out vec2 vUv;

void main() {
    vec2 position = vec2(float((gl_VertexID & 1) << 2) - 1.0, float((gl_VertexID & 2) << 1) - 1.0);
    vUv = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
    gl_Position = vec4(position, 0.0, 1.0);
}`;

/*
 * The texture, one texel per canvas pixel:
 * R  the letters, as the page draws them
 * G  the letters blurred (variations with blur)
 * B  when the nearest letter starts, as a share of uMaxDelay
 * A  the letters' starts blended over smoothStart: 1/255 to 1 for 0 to uMaxDelay; 0 where no letter is near
 */
const PRELUDE = `#version 300 es
precision highp float;
precision highp sampler2D;

uniform sampler2D uTexture;
// seconds since play, seconds one letter takes, seconds until the last letter starts
uniform float uTime;
uniform float uDuration;
uniform float uMaxDelay;
// the canvas in device pixels, and device pixels per CSS pixel
uniform vec2 uResolution;
uniform float uPixelRatio;
// the text's font size, in CSS pixels
uniform float uFontSize;
// the text colour, rgba from 0 to 1
uniform vec4 uColor;
// 1 to paint with the logo gradient across the text box instead, from uSpan.x for uSpan.y CSS px
uniform float uGradient;
uniform vec2 uSpan;

in vec2 vUv;
out vec4 fragColor;

vec4 texel() {
    return texelFetch(uTexture, ivec2(int(gl_FragCoord.x), int(uResolution.y - gl_FragCoord.y)), 0);
}

vec4 texelAt(vec2 offset) {
    return texture(uTexture, vUv + offset * uPixelRatio / uResolution);
}

vec2 pixel() {
    return vUv * uResolution / uPixelRatio;
}

bool hasLetter(vec4 t) {
    return t.a > 0.0;
}

float letterStart(vec4 t) {
    return t.b * uMaxDelay;
}

float nearbyStart(vec4 t) {
    return (t.a * 255.0 - 1.0) / 254.0 * uMaxDelay;
}

// The ink here: the text colour, or the logo gradient (#0060e0, #0090fc, #00c89a, #4ede90)
vec4 ink() {
    if ( uGradient < 0.5 ) return uColor;
    float x = clamp((pixel().x - uSpan.x) / max(uSpan.y, 1.0), 0.0, 1.0);
    vec3 c0 = vec3(0.0, 0.376, 0.878);
    vec3 c1 = vec3(0.0, 0.565, 0.988);
    vec3 c2 = vec3(0.0, 0.784, 0.604);
    vec3 c3 = vec3(0.306, 0.871, 0.565);
    vec3 c = x < 0.32 ? mix(c0, c1, x / 0.32) : x < 0.68 ? mix(c1, c2, (x - 0.32) / 0.36) : mix(c2, c3, (x - 0.68) / 0.32);
    return vec4(c, 1.0);
}

// The ink at this coverage, premultiplied as the canvas expects
vec4 paint(float coverage) {
    vec4 k = ink();
    float alpha = clamp(coverage, 0.0, 1.0) * k.a;
    return vec4(k.rgb * alpha, alpha);
}
`;

const PHOTON = `
// The sensor's noise: its densest specks, and how many times a second each pixel changes
const float NOISE = 0.22;
const float RATE = 7.0;
// Shot noise on the letters while they're exposed
const float SHOT = 0.35;
// CSS px of one sensor pixel
const float PIXEL = 1.0;
// The noise field lies where the blurred letters are above FIELD_LOW, fully above FIELD_HIGH
const float FIELD_LOW = 0.03;
const float FIELD_HIGH = 0.12;
// s, for each letter: the noise comes in, the exposure builds, the noise clears until uDuration
const float NOISE_IN = 0.16;
const float EXPOSE_FROM = 0.1;
const float EXPOSE_TO = 0.55;
const float CLEAR_FROM = 0.45;

float hash3(vec3 p3) {
    p3 = fract(p3 * 0.1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
}

// A random number for a sensor cell that changes a few times a second, each cell at its own moment
float flicker(vec2 cell, float salt) {
    float frame = floor(uTime * RATE + hash3(vec3(cell, salt)));
    return hash3(vec3(cell, frame * 7.13 + salt));
}

void main() {
    vec4 here = texel();
    if ( !hasLetter(here) ) {
        fragColor = vec4(0.0);
        return;
    }

    float own = uTime - letterStart(here);
    float field = uTime - nearbyStart(here);
    float crisp = here.r;

    if ( own >= uDuration && field >= uDuration ) {
        fragColor = paint(crisp);
        return;
    }

    float noisy = smoothstep(0.0, NOISE_IN, field) * (1.0 - smoothstep(CLEAR_FROM, uDuration, field));
    float area = smoothstep(FIELD_LOW, FIELD_HIGH, here.g);

    // The dark frame: a few faint specks of ink
    vec2 cell = floor(pixel() / PIXEL);
    float grain = pow(flicker(cell, 1.0), 4.0) * NOISE * noisy * area;

    // The letter's signal, building as its exposure does, with shot noise strongest while it's faint
    float signal = crisp * smoothstep(EXPOSE_FROM, EXPOSE_TO, own);
    float shot = SHOT * sqrt(signal) * (flicker(cell, 3.0) * 2.0 - 1.0) * noisy;
    float lit = clamp(signal + shot, 0.0, 1.0);

    fragColor = paint(lit + grain * (1.0 - lit));
}
`;

const causticWaves = [
  { angle: 0.35, length: 1.3, phase: 0 },
  { angle: 1.25, length: 1, phase: 2.1 },
  { angle: 2.05, length: 0.85, phase: 4.4 },
  { angle: 2.9, length: 0.72, phase: 1.3 },
  { angle: 3.95, length: 0.62, phase: 5.6 },
  { angle: 5.1, length: 0.55, phase: 3.7 },
];
// how fast the waves run: longer waves run slower, as on real water
const causticFlow = 1.4;
const glsl = (values: number[]) => values.map((value) => value.toFixed(4)).join(", ");

const CAUSTICS = `
const int WAVES = ${causticWaves.length};
const vec2 DIRECTION[WAVES] = vec2[WAVES](${causticWaves.map(({ angle }) => `vec2(${glsl([Math.cos(angle), Math.sin(angle)])})`).join(", ")});
const float NUMBER[WAVES] = float[WAVES](${glsl(causticWaves.map(({ length }) => (2 * Math.PI) / length))});
const float SPEED[WAVES] = float[WAVES](${glsl(causticWaves.map(({ length }) => causticFlow * Math.sqrt((2 * Math.PI) / length)))});
const float OFFSET[WAVES] = float[WAVES](${glsl(causticWaves.map(({ phase }) => phase))});
// em the light is thrown, at most, while the water is rough
const float STRENGTH = 0.28;
// The water's speed once calm, as a share of its speed while rough
const float SLOW = 0.3;
// How sharp the bright filaments get: the lower, the brighter and finer
const float SOFTEN = 0.45;
const float PEAK = 1.15;
// s a letter's light takes to come in
const float APPEAR = 0.15;

vec2 slope(vec2 q, float tau) {
    vec2 g = vec2(0.0);
    for (int i = 0; i < WAVES; i++) {
        float phase = NUMBER[i] / uFontSize * dot(DIRECTION[i], q) - SPEED[i] * tau + OFFSET[i];
        g += DIRECTION[i] * cos(phase);
    }
    return g / sqrt(float(WAVES));
}

vec3 bend(vec2 q, float tau) {
    vec3 c = vec3(0.0);
    for (int i = 0; i < WAVES; i++) {
        float n = NUMBER[i] / uFontSize;
        float phase = n * dot(DIRECTION[i], q) - SPEED[i] * tau + OFFSET[i];
        vec2 d = DIRECTION[i];
        c -= n * sin(phase) * vec3(d.x * d.x, d.y * d.y, d.x * d.y);
    }
    return c / sqrt(float(WAVES));
}

float flowTime(float s, float t) {
    float during = clamp(t, 0.0, uDuration);
    return s + min(t, 0.0) + during - (1.0 - SLOW) * during * during / (2.0 * uDuration) + SLOW * max(t - uDuration, 0.0);
}

void main() {
    vec4 here = texel();
    if ( !hasLetter(here) ) {
        fragColor = vec4(0.0);
        return;
    }

    // This patch of water calms as the letters around it come in
    float around = nearbyStart(here);
    float t = uTime - around;
    float u = clamp(t / uDuration, 0.0, 1.0);
    float rough = (1.0 - u * u) * (1.0 - u * u);
    float k = STRENGTH * uFontSize * rough;
    float tau = flowTime(around, t);

    // Where the light landing here came through the surface
    vec2 p = pixel();
    vec2 q = p - k * slope(p, tau);
    q = p - k * slope(q, tau);

    // How much the surface gathers that light here, or spreads it thin
    vec3 c = bend(q, tau);
    float det = (1.0 + k * c.x) * (1.0 + k * c.y) - k * k * c.z * c.z;
    float gather = sqrt(1.0 + SOFTEN * SOFTEN) / sqrt(det * det + SOFTEN * SOFTEN);

    // The light comes only through the letters' own shapes, from letters whose turn has come
    vec4 source = texelAt(q - p);
    float since = uTime - letterStart(source);
    if ( !hasLetter(source) || since < 0.0 ) {
        fragColor = vec4(0.0);
        return;
    }
    fragColor = paint(min(source.r * gather * smoothstep(0.0, APPEAR, since), PEAK));
}
`;

const variations: Record<FxName, Variation> = {
  photon: { fragment: PHOTON, duration: 0.7, letter: 0.018, line: 0.14, blur: 0.35, smoothStart: 0.4 },
  caustics: { fragment: CAUSTICS, duration: 1.2, letter: 0.035, line: 0.3, blur: 0, smoothStart: 0.35 },
};

/*
 * Working out the texture is the slow part, so it runs in a worker. The
 * source is plain JS in a string so minification can't rename what it calls.
 */
const WORKER_SOURCE = `
const boxBlur = (source, target, length, count, step, lineStep, radius) => {
  const scale = 1 / (2 * radius + 1);
  for (let line = 0; line < count; line++) {
    const start = line * lineStep;
    let sum = 0;
    for (let i = 0; i <= radius && i < length; i++) sum += source[start + i * step];
    for (let i = 0; i < length; i++) {
      target[start + i * step] = sum * scale;
      if (i + radius + 1 < length) sum += source[start + (i + radius + 1) * step];
      if (i - radius >= 0) sum -= source[start + (i - radius) * step];
    }
  }
};

const blur = (values, width, height, spread) => {
  const radius = Math.max(1, Math.round((Math.sqrt(1 + 4 * spread * spread) - 1) / 2));
  const source = Float32Array.from(values);
  const target = new Float32Array(values.length);
  for (let pass = 0; pass < 3; pass++) {
    boxBlur(source, target, width, height, 1, width, radius);
    boxBlur(target, source, height, width, width, 1, radius);
  }
  return source;
};

const findOwners = (coverage, boxes, width, height, reach) => {
  const count = width * height;
  const inBox = new Int16Array(count).fill(-1);
  boxes.forEach(([x0, y0, x1, y1], index) => {
    for (let y = Math.max(0, y0); y < Math.min(height, y1); y++) {
      inBox.fill(index, y * width + Math.max(0, x0), y * width + Math.min(width, x1));
    }
  });
  const owners = new Int16Array(count).fill(-1);
  const distance = new Uint16Array(count);
  const queue = new Int32Array(count);
  let head = 0;
  let tail = 0;
  for (let i = 0; i < count; i++) {
    if (coverage[i] >= 0.25 && inBox[i] >= 0) {
      owners[i] = inBox[i];
      queue[tail++] = i;
    }
  }
  const claim = (from, to) => {
    if (owners[to] !== -1) return;
    owners[to] = owners[from];
    distance[to] = distance[from] + 1;
    queue[tail++] = to;
  };
  while (head < tail) {
    const i = queue[head++];
    if (distance[i] >= reach) continue;
    const x = i % width;
    if (x > 0) claim(i, i - 1);
    if (x < width - 1) claim(i, i + 1);
    if (i >= width) claim(i, i - width);
    if (i < count - width) claim(i, i + width);
  }
  return owners;
};

const smoothStarts = (owners, delays, width, height, spread) => {
  const count = width * height;
  const weight = new Float32Array(count);
  const start = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    if (owners[i] < 0) continue;
    weight[i] = 1;
    start[i] = delays[owners[i]];
  }
  const weights = blur(weight, width, height, spread);
  const starts = blur(start, width, height, spread);
  for (let i = 0; i < count; i++) starts[i] = weights[i] > 0 ? starts[i] / weights[i] : 0;
  return starts;
};

const computeTexture = ({ pixels, width, height, boxes, reach, spread, smooth, delays, maxDelay, edge }) => {
  const count = width * height;
  const coverage = new Float32Array(count);
  for (let i = 0; i < count; i++) coverage[i] = pixels[i * 4 + 3] / 255;
  const owners = findOwners(coverage, boxes, width, height, reach);
  const greens = spread > 0 ? blur(coverage, width, height, spread) : new Float32Array(count);
  const nearby = smoothStarts(owners, delays, width, height, Math.max(1, smooth));
  const starts = delays.map((delay) => (maxDelay ? Math.round((delay / maxDelay) * 255) : 0));
  const data = new Uint8Array(count * 4);
  for (let i = 0; i < count; i++) {
    const owner = owners[i];
    data[i * 4] = Math.round(255 * Math.pow(coverage[i], edge));
    data[i * 4 + 1] = Math.min(255, Math.round(greens[i] * 255));
    if (owner >= 0) {
      data[i * 4 + 2] = starts[owner];
      data[i * 4 + 3] = 1 + Math.round((maxDelay ? nearby[i] / maxDelay : 0) * 254);
    }
  }
  return data;
};

onmessage = ({ data: { id, job } }) => {
  const data = computeTexture(job);
  postMessage({ id, data }, [data.buffer]);
};
`;

type Job = {
  pixels: Uint8ClampedArray;
  width: number;
  height: number;
  boxes: [number, number, number, number][];
  reach: number;
  spread: number;
  smooth: number;
  delays: number[];
  maxDelay: number;
  edge: number;
};

let worker: Worker | null | undefined;
const jobs = new Map<number, (data: Uint8Array | null) => void>();
let jobCount = 0;

function getWorker() {
  if (worker !== undefined) return worker;
  try {
    worker = new Worker(URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" })));
    worker.onmessage = ({ data }: MessageEvent<{ id: number; data: Uint8Array }>) => {
      jobs.get(data.id)?.(data.data);
      jobs.delete(data.id);
    };
    worker.onerror = () => {
      worker = null;
      jobs.forEach((resolve) => resolve(null));
      jobs.clear();
    };
  } catch {
    worker = null;
  }
  return worker;
}

/** The texture for a job; null where no worker can run, and the plain text shows. */
function runJob(job: Job): Promise<Uint8Array | null> {
  const runner = getWorker();
  if (!runner) return Promise.resolve(null);
  return new Promise((resolve) => {
    const id = jobCount++;
    jobs.set(id, resolve);
    runner.postMessage({ id, job }, [job.pixels.buffer as ArrayBuffer]);
  });
}

// Starting WebGL can hold the page up for a frame while the shader compiles,
// so effects start it ahead of play once the page has been still for a moment
let lastScroll = -Infinity;
let watchingScroll = false;

function watchScroll() {
  if (watchingScroll) return;
  watchingScroll = true;
  window.addEventListener("scroll", () => (lastScroll = performance.now()), { passive: true });
}

function whenStill(callback: () => void) {
  const wait = settings.still - (performance.now() - lastScroll);
  if (wait > 0) {
    window.setTimeout(() => whenStill(callback), wait);
    return;
  }
  if (!("requestIdleCallback" in window)) {
    callback();
    return;
  }
  window.requestIdleCallback(
    () => {
      if (performance.now() - lastScroll < settings.still) whenStill(callback);
      else callback();
    },
    { timeout: 2000 },
  );
}

function createProgram(gl: WebGL2RenderingContext, fragment: string) {
  const program = gl.createProgram();
  const shaders = (
    [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, PRELUDE + fragment],
    ] as const
  ).map(([type, source]) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    return shader;
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("TextFx:", gl.getProgramInfoLog(program), ...shaders.map((s) => s && gl.getShaderInfoLog(s)));
    return null;
  }
  return program;
}

const fract = (x: number) => x - Math.floor(x);

type Glyph = { char: string; font: string; ascent: number; x: number; y: number; width: number; height: number };

type Built = {
  key: string;
  data: Uint8Array;
  width: number;
  height: number;
  left: number;
  top: number;
  pixelRatio: number;
  fontSize: number;
  maxDelay: number;
  spanWidth: number;
};

const UNIFORMS = [
  "uTexture",
  "uTime",
  "uDuration",
  "uMaxDelay",
  "uResolution",
  "uPixelRatio",
  "uFontSize",
  "uColor",
  "uGradient",
  "uSpan",
] as const;

// The effects whose canvases have WebGL running now, the one used longest ago first
const live = new Set<GLText>();

class GLText implements TextFxEffect {
  private canvas: HTMLCanvasElement;
  private gl: WebGL2RenderingContext | null = null;
  private uniforms = new Map<(typeof UNIFORMS)[number], WebGLUniformLocation | null>();
  private maxTextureSize: number | null = null;
  private built: Built | null = null;
  private building: string | null = null;
  private uploaded: string | null = null;
  private waiting = false;
  private killed = false;
  private context: CanvasRenderingContext2D | null;
  private clock = { time: 0 };
  private timeline: gsap.core.Timeline | null = null;
  private done: (() => void) | null = null;
  // the text colour as the page paints it, read before the text is masked; alpha 0 for gradient text
  private color: [number, number, number, number];

  constructor(
    private readonly root: HTMLElement,
    private readonly body: HTMLElement,
    private readonly variation: Variation,
  ) {
    watchScroll();
    this.context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    this.color = this.readColor(getComputedStyle(root).color);
    this.canvas = this.createCanvas();
    root.append(this.canvas);
    this.reset();
  }

  private readColor(css: string): [number, number, number, number] {
    const ctx = this.context;
    if (!ctx) return [17, 17, 17, 255];
    ctx.canvas.width = 1;
    ctx.canvas.height = 1;
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a];
  }

  // A fresh canvas; if the GPU drops it mid-play, the plain text shows and the next play starts on a new one
  private createCanvas() {
    const canvas = document.createElement("canvas");
    canvas.className = "fx-gl";
    canvas.setAttribute("aria-hidden", "true");
    canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      if (canvas !== this.canvas) return;
      live.delete(this);
      this.gl = null;
      this.uploaded = null;
      if (this.timeline?.isActive()) this.show();
    });
    return canvas;
  }

  /** WebGL for this effect, kept or started on a new canvas. Returns whether it has it. */
  private acquire() {
    if (this.gl && !this.gl.isContextLost()) {
      live.delete(this);
      live.add(this);
      this.draw();
      return true;
    }
    const canvas = this.createCanvas();
    this.canvas.replaceWith(canvas);
    this.canvas = canvas;
    this.setUp();
    if (!this.gl) return false;
    this.maxTextureSize = this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) as number;
    this.draw();
    live.add(this);
    for (const other of live) {
      if (live.size <= settings.live) break;
      if (other !== this && !other.timeline?.isActive()) other.release();
    }
    return true;
  }

  private release() {
    live.delete(this);
    this.gl?.getExtension("WEBGL_lose_context")?.loseContext();
    this.gl = null;
    this.uploaded = null;
  }

  private setUp() {
    this.gl = null;
    const gl = this.canvas.getContext("webgl2", {
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl || gl.isContextLost()) return;
    const program = createProgram(gl, this.variation.fragment);
    if (!program) return;
    gl.useProgram(program);
    gl.bindVertexArray(gl.createVertexArray());
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    UNIFORMS.forEach((name) => this.uniforms.set(name, gl.getUniformLocation(program, name)));
    gl.uniform1i(this.uniforms.get("uTexture") ?? null, 0);
    gl.uniform1f(this.uniforms.get("uDuration") ?? null, this.variation.duration);
    this.gl = gl;
  }

  /** Fits the canvas to the text and sends the shader the letters as last worked out. */
  private draw() {
    const gl = this.gl;
    const built = this.build();
    if (!gl || !built || this.uploaded === built.key) return;
    const { canvas } = this;
    const u = (name: (typeof UNIFORMS)[number]) => this.uniforms.get(name) ?? null;
    canvas.width = built.width;
    canvas.height = built.height;
    Object.assign(canvas.style, {
      left: `${built.left}px`,
      top: `${built.top}px`,
      width: `${built.width / built.pixelRatio}px`,
      height: `${built.height / built.pixelRatio}px`,
    });
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, built.width, built.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, built.data);
    gl.viewport(0, 0, built.width, built.height);
    gl.uniform2f(u("uResolution"), built.width, built.height);
    gl.uniform1f(u("uPixelRatio"), built.pixelRatio);
    gl.uniform1f(u("uFontSize"), built.fontSize);
    gl.uniform1f(u("uMaxDelay"), built.maxDelay);
    const [r, g, b, a] = this.color;
    gl.uniform4f(u("uColor"), r / 255, g / 255, b / 255, a / 255);
    gl.uniform1f(u("uGradient"), a === 0 ? 1 : 0);
    gl.uniform2f(u("uSpan"), -built.left, built.spanWidth);
    this.uploaded = built.key;
  }

  /** Every visible character, where and in which font the page draws it. */
  private measure(box: DOMRect) {
    const ctx = this.context;
    const glyphs: Glyph[] = [];
    if (!ctx) return glyphs;
    const fonts = new Map<Element, { font: string; ascent: number }>();
    const range = document.createRange();
    const walker = document.createTreeWalker(this.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const hidden = node.parentElement?.closest("[aria-hidden='true'], .sr-only");
        return hidden && this.body.contains(hidden) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!parent) continue;
      let look = fonts.get(parent);
      if (!look) {
        const style = getComputedStyle(parent);
        const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        ctx.font = font;
        const metrics = ctx.measureText("Hg");
        look = { font, ascent: metrics.fontBoundingBoxAscent || parseFloat(style.fontSize) * 0.8 };
        fonts.set(parent, look);
      }
      const text = node.textContent ?? "";
      for (let i = 0; i < text.length; i++) {
        const char = text[i]!;
        if (/\s/.test(char)) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getClientRects()[0];
        if (!rect || rect.width === 0) continue;
        glyphs.push({
          char,
          font: look.font,
          ascent: look.ascent,
          x: rect.left - box.left,
          y: rect.top - box.top,
          width: rect.width,
          height: rect.height,
        });
      }
    }
    return glyphs;
  }

  /**
   * The letters' texture for the current layout, or null while it's worked
   * out (onBuilt follows). Kept until the text changes size or place.
   */
  private build(): Built | null {
    const ctx = this.context;
    if (!ctx || this.killed) return null;
    const { variation } = this;
    const style = getComputedStyle(this.root);
    const em = parseFloat(style.fontSize) || 16;
    const pad = settings.pad * em;
    const box = this.root.getBoundingClientRect();
    const maxSize = this.maxTextureSize ?? 4096;
    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      settings.maxPixelRatio,
      maxSize / (box.width + 2 * pad + 2),
      maxSize / (box.height + 2 * pad + 2),
      Math.sqrt(settings.maxPixels / ((box.width + 2 * pad + 2) * (box.height + 2 * pad + 2))),
    );
    // the left edge on a whole device pixel so the letters stay sharp
    const left = -pad - fract((box.left - pad) * pixelRatio) / pixelRatio;
    const top = -pad;
    const width = Math.ceil((box.width + pad - left) * pixelRatio);
    const height = Math.ceil((box.height + 2 * pad) * pixelRatio);
    if (width < 1 || height < 1) return null;

    const glyphs = this.measure(box);
    if (!glyphs.length) return null;
    const signature = glyphs.reduce((sum, glyph) => sum + glyph.x * 3 + glyph.y * 7, 0).toFixed(1);
    const key = [width, height, left.toFixed(3), pixelRatio, glyphs.length, signature].join();
    if (this.built?.key === key) return this.built;
    if (this.building === key) return null;

    // Reading order with the lines overlapping: each line starts `line` s after the one before
    const delays: number[] = [];
    let lineIndex = -1;
    let lineTop = -Infinity;
    let inLine = 0;
    glyphs.forEach((glyph) => {
      if (glyph.y > lineTop + glyph.height * 0.5) {
        lineIndex++;
        lineTop = glyph.y;
        inLine = 0;
      }
      delays.push(lineIndex * variation.line + inLine * variation.letter);
      inLine++;
    });
    const maxDelay = Math.max(...delays);

    // Each character in its own font, at its place on its baseline
    ctx.canvas.width = width;
    ctx.canvas.height = height;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, -left * pixelRatio, -top * pixelRatio);
    ctx.fillStyle = "#fff";
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    const boxes: Job["boxes"] = [];
    let font = "";
    glyphs.forEach((glyph) => {
      if (glyph.font !== font) {
        font = glyph.font;
        ctx.font = font;
      }
      ctx.fillText(glyph.char, glyph.x, glyph.y + glyph.ascent);
      boxes.push([
        Math.floor((glyph.x - left) * pixelRatio),
        Math.floor((glyph.y - top) * pixelRatio),
        Math.ceil((glyph.x + glyph.width - left) * pixelRatio),
        Math.ceil((glyph.y + glyph.height - top) * pixelRatio),
      ]);
    });

    this.building = key;
    void runJob({
      pixels: ctx.getImageData(0, 0, width, height).data,
      width,
      height,
      boxes,
      reach: Math.round(pad * pixelRatio),
      spread: variation.blur * em * pixelRatio,
      smooth: variation.smoothStart * em * pixelRatio,
      delays,
      maxDelay,
      edge: 1,
    }).then((data) => {
      if (this.building !== key || this.killed) return;
      this.building = null;
      if (!data) {
        if (this.waiting) this.show();
        return;
      }
      this.built = { key, data, width, height, left, top, pixelRatio, fontSize: em, maxDelay, spanWidth: box.width };
      this.onBuilt();
    });
    return null;
  }

  // The texture is ready: played if a play was waiting, otherwise WebGL starts ahead in a still moment
  private onBuilt() {
    if (this.gl) this.draw();
    if (this.waiting) {
      this.play();
      return;
    }
    if (!this.gl) {
      whenStill(() => {
        if (!this.gl && this.built && !this.killed) this.acquire();
      });
    }
  }

  private render() {
    const gl = this.gl;
    if (!gl) return;
    gl.uniform1f(this.uniforms.get("uTime") ?? null, this.clock.time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  prepare() {
    if (!this.built && !this.building) this.build();
  }

  play(onDone?: () => void) {
    this.reset();
    if (onDone) this.done = onDone;
    const built = this.build();
    if (!built) {
      this.waiting = true;
      return;
    }
    if (!this.acquire()) {
      this.show();
      return;
    }
    const total = built.maxDelay + this.variation.duration + settings.hold;
    this.canvas.classList.add("is-visible");
    this.render();
    this.timeline = gsap
      .timeline({ onComplete: () => this.show() })
      .to(this.clock, { time: total, duration: total, ease: "none", onUpdate: () => this.render() })
      // the page text comes back under the last frame as the canvas fades out over it
      .call(() => this.root.classList.remove("is-masked"))
      .to(this.canvas, { opacity: 0, duration: settings.handover, ease: "power1.inOut" });
  }

  reset() {
    this.timeline?.kill();
    this.waiting = false;
    this.clock.time = 0;
    this.canvas.classList.remove("is-visible");
    gsap.set(this.canvas, { clearProps: "opacity" });
    this.root.classList.add("is-masked");
  }

  show() {
    this.timeline?.kill();
    this.waiting = false;
    this.root.classList.remove("is-masked");
    this.canvas.classList.remove("is-visible");
    gsap.set(this.canvas, { clearProps: "opacity" });
    const done = this.done;
    this.done = null;
    done?.();
  }

  refresh() {
    if (this.timeline?.isActive()) this.show();
  }

  sleep() {
    this.release();
    this.built = null;
    this.building = null;
  }

  kill() {
    this.killed = true;
    this.timeline?.kill();
    this.done = null;
    this.release();
    this.built = null;
    this.building = null;
    this.canvas.remove();
    this.root.classList.remove("is-masked");
  }
}

export function createTextFx(fx: FxName, root: HTMLElement, body: HTMLElement): TextFxEffect {
  return new GLText(root, body, variations[fx]);
}
