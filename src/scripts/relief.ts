/**
 * Une photo et sa carte de relief, dessinées en WebGL : la caméra avance dans la photo, la lumière se pose sur les objets,
 * le bleu d'une décision se répand sur la scène, et la suivante s'ouvre dans la forme du logo (le C et sa barre).
 * Aucune bibliothèque. Sans WebGL 2, `relief()` rend null et la page garde ses photos fixes.
 */
import type { Mark } from '../day.ts';

/** Où la photo est posée dans la scène, en pixels. Tout ce qui dépasse `bottom` reste noir. */
export type Frame = { x: number; y: number; w: number; h: number; bottom: number };
export type Shot = { image: TexImageSource; relief: TexImageSource };
export type Camera = {
  /** Avancée vers `focus`, et décalage de l'œil. */
  push: number;
  x: number;
  y: number;
  focus: Mark;
};
export type Light = Mark & { power: number };
export type Look = {
  photo: string;
  frame: Frame;
  camera: Camera;
  /** Lumière générale, puis jusqu'à quatre lampes. */
  ambient: number;
  lights: Light[];
  /** Le bleu part de ce repère. 0 : rien, 1 : tout l'écran. */
  wave: number;
  blue: Mark;
  /** Une seconde photo : elle s'ouvre dans la forme du logo, ou se lève comme le jour. */
  next?: { photo: string; frame: Frame; camera: Camera; ambient: number; open: number; how: 'logo' | 'day' };
};

/** La photo est une nappe tendue sur le relief : chaque point avance selon sa hauteur. Le même calcul que `place`, plus bas. */
const VERTEX = `#version 300 es
precision highp float;
in vec2 grid;
uniform vec2 size; uniform vec4 frame; uniform vec3 eye, focus; uniform sampler2D relief; uniform bool backdrop;
out vec3 at;
void main() {
  if (backdrop) {
    gl_Position = vec4(grid * 2. - 1., .999, 1.);
    at = vec3((vec2(grid.x, 1. - grid.y) * size - frame.xy) / frame.zw, 0.);
    return;
  }
  float z = textureLod(relief, grid, 1.).r;
  vec2 s = focus.xy + (grid + eye.xy * (z - .45) - focus.xy) * (1. + eye.z * (.6 + .7 * z));
  vec2 p = (frame.xy + s * frame.zw) / size * 2. - 1.;
  gl_Position = vec4(p.x, -p.y, .99 - 1.9 * z, 1.);
  at = vec3(grid, z);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 at;
out vec4 result;
uniform vec2 size; uniform float ratio, bottom, ambient, ambientNext, wave, open;
uniform vec4 frame, lights[4]; uniform vec3 blue;
uniform sampler2D image, relief, next, film;
uniform bool backdrop, logoMask, day; uniform float moving;
const vec3 INK = vec3(.0902, .0980, .1098), COBALT = vec3(.0431, .2745, .7216), SKY = vec3(.6627, .7765, 1.);
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  #define H(v) fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453)
  return mix(mix(H(i), H(i + vec2(1, 0)), f.x), mix(H(i + vec2(0, 1)), H(i + vec2(1, 1)), f.x), f.y);
}
vec3 lit(vec3 c, vec3 p, sampler2D relief, float aspect, float ambient) {
  float e = .004;
  vec2 slope = vec2(textureLod(relief, p.xy + vec2(e, 0), 0.).r - textureLod(relief, p.xy - vec2(e, 0), 0.).r,
                    textureLod(relief, p.xy + vec2(0, e), 0.).r - textureLod(relief, p.xy - vec2(0, e), 0.).r);
  vec3 normal = normalize(vec3(-slope * 2.2, .12));
  float sum = 0.;
  for (int i = 0; i < 4; i++) {
    if (lights[i].w <= .001) continue;
    vec3 to = vec3((lights[i].xy - p.xy) * vec2(aspect, 1.), (lights[i].z - p.z) * .55 + .16);
    float d = length(to);
    sum += lights[i].w * exp(-d * d * 15.) * (.45 + .75 * max(dot(normal, to / d), 0.));
  }
  // La lumière s'ajoute sans jamais brûler la photo, et le bleu garde sa couleur.
  vec3 x = pow(c, vec3(2.2)) * (ambient + sum * 2.1);
  x = x / (1. + max(0., max(x.r, max(x.g, x.b)) - .72));
  return pow(x, vec3(.4545));
}
// Le panneau arrondi à gauche et sa barre, qui grandissent jusqu'à couvrir l'écran.
float logo(vec2 p, float k) {
  float hi = mix(k * min(size.y, size.x * 1.1), 1.3 * size.y, k * k);
  float wide = mix(hi * .95, 1.5 * max(size.x, size.y * .5), k * k);
  float gap = hi * .045 * (1. - smoothstep(.55, 1., k)), bar = hi * .16;
  vec2 q = p - size * .5; q.x += bar * .5;
  float r = hi * .5 * (1. - smoothstep(.45, 1., k));
  vec2 c = vec2(-wide * .5 + r, clamp(q.y, -hi * .5 + r, hi * .5 - r));
  float panel = q.x < c.x ? length(q - c) - r : max(abs(q.y) - hi * .5, q.x - wide * .5);
  vec2 b = vec2(q.x - wide * .5 - gap - bar * .5, q.y);
  float line = max(abs(b.x) - bar * .5, abs(b.y) - hi * .5);
  return clamp(.5 - min(panel, line), 0., 1.);
}
// Entre deux objets, la nappe s'étire : la couleur y est adoucie, sinon elle fait des franges.
vec3 color(sampler2D t, vec2 uv) {
  vec2 texel = vec2(textureSize(t, 0));
  float here = min(length(dFdx(uv) * texel), length(dFdy(uv) * texel));
  float normal = texel.x / (frame.z * ratio * 1.25);
  return textureLod(t, uv, max(log2(max(here, 1e-4)), 0.) + smoothstep(1.6, 4., normal / max(here, 1e-4)) * 5.).rgb;
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  bool dark = backdrop || px.y > bottom;
  vec3 p = dark ? vec3((px - frame.xy) / frame.zw, 0.) : at;
  float aspect = frame.z / frame.w;
  vec3 c = INK;
  if (!dark) {
    vec3 photo = color(image, p.xy);
    // Le film ne contient que ce qui change, autour d'un gris moyen : la netteté reste celle de la photo.
    if (moving > 0.) { vec3 m = texture(film, p.xy).rgb * 2. - 1.; photo = clamp(photo + sign(m) * max(m * m - .0004, 0.) * moving, 0., 1.); }
    c = lit(photo, p, relief, aspect, ambient);
    if (day && open > 0.) {
      vec3 light = pow(color(next, p.xy), vec3(2.2)) * ambientNext;
      light = pow(light / (1. + max(0., max(light.r, max(light.g, light.b)) - .72)), vec3(.4545));
      float front = (1. - p.x) * .8 + (1. - p.z) * .25 + noise(p.xy * 5.) * .1;
      c = mix(c, light, smoothstep(0., .5, open * 1.65 - front));
    }
  }
  // Sur téléphone, la photo s'éteint avant le texte.
  if (bottom < size.y - 1.) c = mix(c, INK, smoothstep(bottom * .7, bottom, px.y));
  if (wave > 0.) {
    vec3 from = vec3((p.xy - blue.xy) * vec2(aspect, 1.), (p.z - blue.z) * .7);
    float reach = max(size.x, size.y) / frame.w * 1.25;
    float d = length(from) + noise(p.xy * 9.) * .02 - wave * wave * reach * 1.15;
    float l = dot(c, vec3(.25, .6, .15));
    // Le bleu épouse d'abord les objets, puis devient plat.
    vec3 tint = mix(COBALT * (.28 + l * 1.5), COBALT, clamp(smoothstep(0., -.55, d) * .6 + smoothstep(.55, .95, wave), 0., 1.));
    float edge = fwidth(d) + .001;
    c = mix(c, SKY, smoothstep(edge, 0., d - .008 * (1. - wave)));
    c = mix(c, tint, smoothstep(edge, 0., d));
  }
  // Un grain très léger : les noirs ne font pas de bandes.
  if (wave < 1.) c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.;
  result = vec4(c, logoMask ? logo(px, open) : 1.);
}`;

export type Relief = { add: (name: string, shot: Shot) => void; film: (name: string, video: HTMLVideoElement) => void; draw: (look: Look) => void; resize: (w: number, h: number, ratio: number) => void };

export function relief(canvas: HTMLCanvasElement): Relief | null {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: devicePixelRatio < 1.5, powerPreference: 'high-performance' });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'grid');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // La nappe, en bandes de triangles. Les quatre premiers points servent de fond.
  const [cols, rows] = innerWidth > 900 ? [480, 270] : [320, 180];
  const points = new Float32Array(8 + (cols + 1) * (rows + 1) * 2);
  points.set([0, 0, 1, 0, 0, 1, 1, 1]);
  for (let y = 0, k = 8; y <= rows; y++) for (let x = 0; x <= cols; x++) points[k++] = x / cols, points[k++] = y / rows;
  const strips = new Uint32Array(rows * (cols + 1) * 2 + rows);
  for (let y = 0, k = 0; y < rows; y++) {
    for (let x = 0; x <= cols; x++) strips[k++] = 4 + y * (cols + 1) + x, strips[k++] = 4 + (y + 1) * (cols + 1) + x;
    strips[k++] = 0xffffffff;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, strips, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const names = ['size', 'ratio', 'frame', 'bottom', 'eye', 'focus', 'ambient', 'ambientNext', 'lights', 'wave', 'open', 'blue', 'backdrop', 'logoMask', 'day', 'moving'] as const;
  const u = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(program, n)])) as Record<(typeof names)[number], WebGLUniformLocation | null>;
  ['image', 'relief', 'next', 'film'].forEach((n, i) => gl.uniform1i(gl.getUniformLocation(program, n), i));

  const textures = new Map<string, [image: WebGLTexture, relief: WebGLTexture]>();
  const upload = (source: TexImageSource) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  /** Les films : leur image du moment, et depuis quand. Ils entrent en douceur. */
  const films = new Map<string, { now: WebGLTexture; since: number }>();
  const bind = (unit: number, t: WebGLTexture) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
  };
  /** Une photo entière : le fond, puis la nappe. */
  const lay = ([image, relief]: [WebGLTexture, WebGLTexture], frame: Frame, camera: Camera, ambient: number) => {
    bind(0, image);
    bind(1, relief);
    gl.uniform4f(u.frame, frame.x, frame.y, frame.w, frame.h);
    gl.uniform1f(u.bottom, frame.bottom);
    gl.uniform3f(u.eye, camera.x, camera.y, camera.push);
    gl.uniform3f(u.focus, camera.focus.x, camera.focus.y, camera.focus.z);
    gl.uniform1f(u.ambient, ambient);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.uniform1i(u.backdrop, 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.uniform1i(u.backdrop, 0);
    gl.drawElements(gl.TRIANGLE_STRIP, strips.length, gl.UNSIGNED_INT, 0);
  };
  return {
    add: (name, shot) => void textures.set(name, [upload(shot.image), upload(shot.relief)]),
    film(name, video) {
      const known = films.get(name);
      if (!known) return void films.set(name, { now: upload(video), since: performance.now() });
      bind(7, known.now);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    resize(w, h, ratio) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.size, w, h);
      gl.uniform1f(u.ratio, ratio);
    },
    draw({ photo, frame, camera, ambient, lights, wave, blue, next }) {
      const first = textures.get(photo);
      if (!first) return;
      const second = next && textures.get(next.photo);
      const day = next?.how === 'day';
      if (day && second) bind(2, second[0]);
      gl.uniform4fv(u.lights, [0, 1, 2, 3].flatMap((i) => (lights[i] ? [lights[i].x, lights[i].y, lights[i].z, lights[i].power] : [0, 0, 0, 0])));
      gl.uniform3f(u.blue, blue.x, blue.y, blue.z);
      gl.uniform1f(u.wave, wave);
      gl.uniform1f(u.open, second ? next.open : 0);
      gl.uniform1f(u.ambientNext, next?.ambient ?? 1);
      gl.uniform1i(u.day, day ? 1 : 0);
      gl.uniform1i(u.logoMask, 0);
      const film = films.get(photo);
      if (film) bind(3, film.now);
      gl.uniform1f(u.moving, film ? Math.min(1, (performance.now() - film.since) / 900) : 0);
      lay(first, frame, camera, ambient);
      if (day || !second || !next.open) return;
      gl.uniform1f(u.wave, 0);
      gl.uniform4fv(u.lights, new Float32Array(16));
      gl.uniform1f(u.moving, 0);
      gl.uniform1i(u.logoMask, 1);
      lay(second, next.frame, next.camera, next.ambient);
    },
  };
}
/** Le même calcul que dans l'image, à l'envers : où un repère de la photo se trouve à l'écran. */
export const place = (m: Mark, f: Frame, c: Camera): [number, number] => {
  const k = 1 + c.push * (0.6 + 0.7 * m.z);
  const put = (v: number, eye: number, focus: number) => focus + (v + eye * (m.z - 0.45) - focus) * k;
  return [f.x + put(m.x, c.x, c.focus.x) * f.w, f.y + put(m.y, c.y, c.focus.y) * f.h];
};
