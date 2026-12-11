/**
 * Draws the Dwaarka bag in 3D: a pillow-shaped mesh wearing the real print artwork, front
 * and back, lit like a studio packshot.
 *
 * Written straight against WebGL2 rather than with a 3D library. The whole scene is one
 * object, and a library would cost every phone more than 100KB to draw it.
 *
 * Only the pink bag's artwork is downloaded. The black bag is the same print with the pink
 * ink swapped for black, so the shader does that swap, which is also what lets one bag pour
 * into the other on screen.
 */

const COLS = 48;
const ROWS = 88;

/** Half-depth of the pillow at its fattest, in units where the bag is 2 tall. */
const DEPTH = 0.21;

const VERT = `#version 300 es
in vec3 aPos; in vec3 aNor; in vec2 aUv; in float aBack;
uniform float uYaw, uPitch, uAspect, uFit;
out vec3 vP; out vec3 vN; out vec2 vUv; out float vBack; out float vEdge;
void main() {
  float c = cos(uYaw), s = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch);
  mat3 spin = mat3(1.0, 0.0, 0.0, 0.0, cp, sp, 0.0, -sp, cp) * mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
  vec3 p = spin * aPos;
  vN = spin * aNor; vP = p; vUv = aUv; vBack = aBack; vEdge = 1.0 - abs(aUv.x * 2.0 - 1.0);
  float z = p.z - 5.2, f = 4.7 * uFit, n = 1.0, r = 12.0;
  gl_Position = vec4(p.x * f / uAspect, p.y * f, (z * (r + n) + 2.0 * r * n) / (n - r), -z);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec3 vP; in vec3 vN; in vec2 vUv; in float vBack; in float vEdge;
uniform sampler2D uFront, uRear, uFolds;
uniform float uInk, uGlint;
out vec4 outColor;

// Lifts the pink ink out of the print and lays black down in its place. The fine paisley
// lines are a tint of the same pink, so what is left of them is dimmed to a soft grey.
vec3 inBlack(vec3 c) {
  float k = clamp((min(c.r, c.b) - c.g) / 0.5, 0.0, 1.0);
  vec3 rest = max(c - k * vec3(0.925, 0.0, 0.55), 0.0);
  rest = mix(rest, vec3(dot(rest, vec3(0.33))) * 0.42, smoothstep(0.3, 0.62, k));
  return rest + k * vec3(0.05, 0.046, 0.05);
}

void main() {
  vec3 ink = vBack > 0.5 ? texture(uRear, vUv).rgb : texture(uFront, vUv).rgb;
  float front = uInk * 1.3 - 0.15 + 0.03 * sin(vUv.x * 9.0) + 0.02 * sin(vUv.x * 23.0);
  vec3 albedo = mix(ink, inBlack(ink), smoothstep(-0.05, 0.05, front - vUv.y));

  // Directions along the print come from screen-space derivatives; the baked wrinkles then
  // tilt the surface along them.
  vec3 dx = dFdx(vP), dy = dFdy(vP);
  vec2 ux = dFdx(vUv), uy = dFdy(vUv);
  vec3 N = normalize(vN);
  vec3 T = normalize(dx * uy.y - dy * ux.y);
  vec3 B = normalize(dy * ux.x - dx * uy.x);
  float flip = sign(ux.x * uy.y - ux.y * uy.x);
  vec2 w = texture(uFolds, vBack > 0.5 ? vec2(1.0 - vUv.x, vUv.y) : vUv).rg * 2.0 - 1.0;
  N = normalize(N + flip * (T * w.x + B * w.y) * 0.8);

  vec3 R = reflect(normalize(vP - vec3(0.0, 0.0, 5.2)), N);
  float wrap = max(0.0, (dot(N, normalize(vec3(-0.45, 0.55, 0.85))) + 0.35) / 1.35);
  float tall = smoothstep(-0.75, 0.1, R.y) ;
  float box = smoothstep(0.24, 0.0, abs(R.x + 0.5)) * tall;
  float strip = smoothstep(0.13, 0.0, abs(R.x - 0.66)) * tall;
  float sweep = smoothstep(0.2, 0.0, abs(R.x - uGlint));
  float rim = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);

  vec3 col = albedo * (0.3 + 0.74 * wrap) * vec3(1.04, 1.0, 0.93);
  col += vec3(1.0, 0.97, 0.9) * (box * 0.23 + strip * 0.17 + sweep * 0.28);
  col += vec3(1.0, 0.82, 0.42) * rim * 0.16;
  col *= mix(0.62, 1.0, smoothstep(0.0, 0.07, vEdge));
  outColor = vec4(col, 1.0);
}`;

/** The bag's outline and bulge. `u` runs −1…1 across, `v` 0…1 from the top seal down. */
function surface(u: number, v: number): [number, number, number] {
  const waist = Math.sin(Math.PI * Math.min(1, Math.max(0, (v - 0.1) / 0.84)));
  const ripple = 0.008 * Math.sin(v * 31 + (u > 0 ? 1.3 : 0)) * waist;
  const half = 0.585 - 0.052 * Math.pow(waist, 0.55) + ripple * Math.abs(u);
  const s = Math.min(1, Math.max(0, (v - 0.085) / 0.885));
  // Rice settles, so the bag is fattest a little below its middle.
  const fill = Math.pow(Math.sin(Math.PI * Math.pow(s, 1.12)), 0.62);
  const across = Math.pow(1 - Math.pow(Math.abs(u), 2.5), 0.62);
  return [u * half, 1 - 2 * v, 0.004 + DEPTH * fill * across];
}

function buildMesh() {
  const data: number[] = [];
  const index: number[] = [];
  for (const back of [0, 1]) {
    const base = data.length / 9;
    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        // Columns bunch toward the seams, where the surface curves fastest.
        const u = Math.sin(((c / COLS) * 2 - 1) * (Math.PI / 2));
        const v = r / ROWS;
        const [x, y, z] = surface(u, v);
        const [x1, , z1] = surface(Math.max(-1, u - 0.004), v);
        const [x2, , z2] = surface(Math.min(1, u + 0.004), v);
        const z3 = surface(u, Math.max(0, v - 0.004))[2];
        const z4 = surface(u, Math.min(1, v + 0.004))[2];
        // Cross product of the slopes across and down, pointing out of the front of the bag.
        const nx = -(z2 - z1) / Math.max(1e-4, x2 - x1);
        const ny = (z4 - z3) / 0.016;
        const len = Math.hypot(nx, ny, 1);
        data.push(x, y, back ? -z : z, nx / len, ny / len, (back ? -1 : 1) / len, back ? 1 - (u + 1) / 2 : (u + 1) / 2, v, back);
      }
    }
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const a = base + r * (COLS + 1) + c;
        const b = a + COLS + 1;
        if (back) index.push(a, a + 1, b, a + 1, b + 1, b);
        else index.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }
  return { data: new Float32Array(data), index: new Uint16Array(index) };
}

export interface BagFrame {
  yaw: number;
  pitch: number;
  /** 0 is the pink bag, 1 the black. In between, black has poured that far down the bag. */
  ink: number;
  /** Where the moving highlight sits across the bag, about −1…1. Park it at 9 to hide it. */
  glint: number;
}

export interface BagRenderer {
  draw: (frame: BagFrame) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

// decode() unpacks the image off the main thread. Handing a not-yet-decoded image to
// texImage2D made the browser decode it there and then, which held a slow phone for seconds.
const loadImage = async (src: string) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
};

/** The bag's front, back and wrinkles. Separate from the renderer, which must not be created
 *  for a component that has gone away while these were downloading. */
export const loadBagArt = () =>
  Promise.all(['bag_front', 'bag_back', 'bag_folds'].map((n) => loadImage(`/dwaarka/${n}.webp`)));

/** Throws where WebGL2 is not available. */
export function createBagRenderer(canvas: HTMLCanvasElement, [front, rear, folds]: HTMLImageElement[]): BagRenderer {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) throw new Error('WebGL2 is not available');

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link');
  gl.useProgram(program);

  const mesh = buildMesh();
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, mesh.data, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.index, gl.STATIC_DRAW);
  for (const [name, size, offset] of [['aPos', 3, 0], ['aNor', 3, 12], ['aUv', 2, 24], ['aBack', 1, 32]] as const) {
    const at = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size, gl.FLOAT, false, 36, offset);
  }

  const sharper = gl.getExtension('EXT_texture_filter_anisotropic');
  ([['uFront', front], ['uRear', rear], ['uFolds', folds]] as const).forEach(([name, image], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (sharper) gl.texParameterf(gl.TEXTURE_2D, sharper.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  });

  gl.enable(gl.DEPTH_TEST);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const uYaw = at('uYaw'), uPitch = at('uPitch'), uInk = at('uInk'), uGlint = at('uGlint'), uAspect = at('uAspect'), uFit = at('uFit');

  return {
    resize(width, height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      const aspect = width / height;
      gl.uniform1f(uAspect, aspect);
      // Full height normally; shrinks to fit when the box is narrower than the bag.
      gl.uniform1f(uFit, Math.min(1, aspect / 0.64));
    },
    draw({ yaw, pitch, ink, glint }) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uYaw, yaw);
      gl.uniform1f(uPitch, pitch);
      gl.uniform1f(uInk, ink);
      gl.uniform1f(uGlint, glint);
      gl.drawElements(gl.TRIANGLES, mesh.index.length, gl.UNSIGNED_SHORT, 0);
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
