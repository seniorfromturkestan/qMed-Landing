<script setup lang="ts">
/**
 * Живой фон первого экрана: перетекающий градиент из цветов логотипа (WebGL, без библиотек).
 * Шум с искажением пространства даёт «жидкие» перетекания; под текстом фон высветлен до почти
 * белого по реальному прямоугольнику текста, поэтому контраст не зависит от момента анимации.
 * Рисуется в уменьшенном разрешении и растягивается (градиент гладкий, разницы не видно).
 * Стоит, когда экран не виден или вкладка скрыта. Без WebGL и при reduced motion компонент
 * ничего не рисует и сообщает об этом: остаются статичные CSS-пятна.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { motionOff } from '../directives/reveal'

const props = defineProps<{ textEl: HTMLElement | null }>()
const emit = defineEmits<{ ready: [on: boolean] }>()

const canvas = ref<HTMLCanvasElement | null>(null)
const shown = ref(false)

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`
const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseOn;
uniform vec4 uBox;
uniform float uVeil;
uniform float uSide;
vec3 perm(vec3 x){return mod(((x*34.)+1.)*x,289.);}
float snoise(vec2 v){
  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);
  vec3 p=perm(perm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
  vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.*dot(m,g);
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  uv.y=1.-uv.y;
  vec2 p=uv*vec2(uRes.x/uRes.y,1.)*.55;
  float t=uTime*.07;
  /* Крупные мягкие формы: низкая частота и слабое искажение */
  vec2 q=vec2(snoise(p+vec2(0.,t)),snoise(p+vec2(5.2,-t*.8)));
  vec2 r=vec2(snoise(p+.55*q+vec2(1.7,9.2)+t*.5),snoise(p+.55*q+vec2(8.3,2.8)-t*.4));
  float n=snoise(p*.8+.6*r-t*.3);
  vec3 col=vec3(1.);
  col=mix(col,vec3(.75,.94,.98),smoothstep(-.3,.7,q.x)*.85);    /* бледный циан */
  col=mix(col,vec3(.6,.75,1.),smoothstep(-.3,.8,r.y)*.85);       /* светло-синий */
  col=mix(col,vec3(.81,.77,1.),smoothstep(0.,.8,-n)*.75);        /* лаванда */
  col=mix(col,vec3(.024,.875,.949),smoothstep(.25,.95,r.x)*.5);  /* циан логотипа */
  col=mix(col,vec3(.078,.447,1.),smoothstep(.2,.95,n)*.6);       /* синий логотипа */
  /* Свечение за курсором */
  vec2 dm=(uv-uMouse)*vec2(uRes.x/uRes.y,1.);
  col=mix(col,vec3(.31,.6,1.),exp(-dot(dm,dm)*9.)*.35*uMouseOn);
  /* Под текстом почти белый: расстояние до прямоугольника текста */
  vec2 c=(uBox.xy+uBox.zw)*.5;vec2 hs=(uBox.zw-uBox.xy)*.5;
  vec2 d=max(abs(uv-c)-hs,0.)*vec2(uRes.x/uRes.y,1.);
  float veil=1.-smoothstep(0.,.22,length(d));
  col=mix(col,vec3(1.),veil*uVeil);
  /* От 768 px цвет только по краям: центральная часть ширины белая, пятна в крайних ~25–30% с каждой стороны */
  float mid=(1.-smoothstep(.18,.26,abs(uv.x-.5)))*uSide;
  col=mix(col,vec3(1.),mid);
  gl_FragColor=vec4(col,1.);
}`

let gl: WebGLRenderingContext | null = null
let prog: WebGLProgram | null = null
let raf = 0
let io: IntersectionObserver | undefined
let ro: ResizeObserver | undefined
let visible = true
let t0 = 0
let elapsed = 0
let lastNow = 0
let lastDraw = 0
const mouse = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4, on: 0, ton: 0 }
const box = [0.3, 0.3, 0.7, 0.7]
let loc: Record<string, WebGLUniformLocation | null> = {}
// Телефон: меньше разрешение и 30 кадров в секунду
const small = () => window.innerWidth < 768
const SCALE = () => (small() ? 0.25 : 0.35)

function compile(type: number, src: string) {
  const s = gl!.createShader(type)!
  gl!.shaderSource(s, src)
  gl!.compileShader(s)
  return gl!.getShaderParameter(s, gl!.COMPILE_STATUS) ? s : null
}

function init() {
  const c = canvas.value
  if (!c) return false
  gl = c.getContext('webgl', { antialias: false, alpha: false, depth: false, powerPreference: 'low-power' })
  if (!gl) return false
  const v = compile(gl.VERTEX_SHADER, VERT)
  const f = compile(gl.FRAGMENT_SHADER, FRAG)
  if (!v || !f) return false
  prog = gl.createProgram()!
  gl.attachShader(prog, v)
  gl.attachShader(prog, f)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const a = gl.getAttribLocation(prog, 'a')
  gl.enableVertexAttribArray(a)
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
  for (const k of ['uRes', 'uTime', 'uMouse', 'uMouseOn', 'uBox', 'uVeil', 'uSide']) loc[k] = gl.getUniformLocation(prog, k)
  return true
}

function measure() {
  const c = canvas.value
  if (!c || !gl) return
  const r = c.getBoundingClientRect()
  const w = Math.max(1, Math.round(r.width * SCALE()))
  const h = Math.max(1, Math.round(r.height * SCALE()))
  if (c.width !== w || c.height !== h) {
    c.width = w
    c.height = h
    gl.viewport(0, 0, w, h)
  }
  // Прямоугольник текста - объединение строк: заголовок, описание, кнопки, строка доверия
  const kids = props.textEl ? Array.from(props.textEl.querySelectorAll('h1, p, button, li')) : []
  if (kids.length && r.width && r.height) {
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
    for (const k of kids) {
      const range = document.createRange()
      range.selectNodeContents(k)
      const t = k.tagName === 'BUTTON' ? k.getBoundingClientRect() : range.getBoundingClientRect()
      if (!t.width) continue
      x0 = Math.min(x0, t.left)
      y0 = Math.min(y0, t.top)
      x1 = Math.max(x1, t.right)
      y1 = Math.max(y1, t.bottom)
    }
    if (x1 > x0) {
      box[0] = (x0 - r.left) / r.width
      box[1] = (y0 - r.top) / r.height
      box[2] = (x1 - r.left) / r.width
      box[3] = (y1 - r.top) / r.height
    }
  }
}

function draw(now: number) {
  raf = requestAnimationFrame(draw)
  if (small() && now - lastDraw < 32) return
  lastDraw = now
  if (lastNow) elapsed += Math.min(now - lastNow, 64)
  lastNow = now
  mouse.x += (mouse.tx - mouse.x) * 0.06
  mouse.y += (mouse.ty - mouse.y) * 0.06
  mouse.on += (mouse.ton - mouse.on) * 0.05
  const c = canvas.value!
  gl!.uniform2f(loc.uRes, c.width, c.height)
  gl!.uniform1f(loc.uTime, (t0 + elapsed) / 1000)
  gl!.uniform2f(loc.uMouse, mouse.x, mouse.y)
  gl!.uniform1f(loc.uMouseOn, mouse.on)
  gl!.uniform4f(loc.uBox, box[0], box[1], box[2], box[3])
  // Телефон: текст занимает почти весь экран, поэтому под ним цвета чуть больше
  gl!.uniform1f(loc.uVeil, small() ? 0.72 : 0.84)
  gl!.uniform1f(loc.uSide, small() ? 0 : 1)
  gl!.drawArrays(gl!.TRIANGLES, 0, 3)
  if (!shown.value) shown.value = true
}

function play() {
  if (!raf && visible && !document.hidden && gl) {
    lastNow = 0
    raf = requestAnimationFrame(draw)
  }
}
function halt() {
  cancelAnimationFrame(raf)
  raf = 0
}
const onVisibility = () => (document.hidden ? halt() : play())

function onPointerMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !canvas.value) return
  const r = canvas.value.getBoundingClientRect()
  mouse.tx = (e.clientX - r.left) / r.width
  mouse.ty = (e.clientY - r.top) / r.height
  mouse.ton = mouse.tx >= 0 && mouse.tx <= 1 && mouse.ty >= 0 && mouse.ty <= 1 ? 1 : 0
}
function onLost(e: Event) {
  e.preventDefault()
  halt()
  gl = null
  shown.value = false
  emit('ready', false)
}

onMounted(() => {
  if (motionOff() || !init()) {
    emit('ready', false)
    return
  }
  // Случайная начальная фаза: при каждом заходе узор свой
  t0 = Math.random() * 60000
  measure()
  emit('ready', true)
  ro = new ResizeObserver(measure)
  ro.observe(canvas.value!)
  if (props.textEl) ro.observe(props.textEl)
  io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) play()
    else halt()
  })
  io.observe(canvas.value!)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  canvas.value!.addEventListener('webglcontextlost', onLost)
  document.fonts?.ready.then(measure)
  play()
})
// Ссылка на текст приходит после первой отрисовки родителя
watch(
  () => props.textEl,
  (el) => {
    if (el && ro) {
      ro.observe(el)
      measure()
    }
  },
)
onBeforeUnmount(() => {
  halt()
  io?.disconnect()
  ro?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('pointermove', onPointerMove)
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
</script>

<template>
  <canvas ref="canvas" class="flow" :class="{ on: shown }" aria-hidden="true" />
</template>

<style scoped>
.flow {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
  opacity: 0;
  transition: opacity 900ms ease;
}
.flow.on {
  opacity: 1;
}
</style>
