<template>
  <div ref="host" class="m3d-host" :style="{ '--m3d-size': sizeCss }" />
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mountMascot3D } from './mascot-3d.js'

const props = defineProps({
  /** dog | cat | human | pig | skeleton | snowman | rabbit | cow | panda */
  character: { type: String, default: 'dog' },
  /** fedora | cap | winter | none */
  hat: { type: String, default: null },
  /** magnifier | phone | bone | flower | candyCane | carrot | none */
  item: { type: String, default: null },
  /** none | medical */
  mask: { type: String, default: null },
  /** Части: { head: { on }, mouth: { on, variant } } */
  parts: { type: Object, default: () => ({}) },
  /** Пропорции: headScale, bodyScale, armLength, armThickness, legLength, eyeScale, earScale, hatScale, itemScale, hatTilt */
  shape: { type: Object, default: () => ({}) },
  /** Размер сцены в px или CSS-длине. */
  size: { type: [Number, String], default: 320 },
  /** 'left' / 'right' — выглядывает из края экрана, 'off' — обычный. */
  peek: { type: String, default: 'off' },
  peekBase: { type: Number, default: 30 },
  peekOut: { type: Number, default: 4 },
  /** В режиме «снизу» показывать тело (оно уходит за нижний край). */
  peekBody: { type: Boolean, default: true },
  edgeOffset: { type: [Number, String], default: 0 },
  /** 'page' | 'self' | 'off' */
  look: { type: String, default: 'page' },
  blink: { type: Boolean, default: true },
  /** Цвета: { fur, hat, coat, tie }. */
  colors: { type: Object, default: () => ({}) },
  /** Вызывается, если WebGL недоступен. */
  onError: { type: Function, default: null },
})

const emit = defineEmits(['error'])
const host = ref(null)
let api = null

const toCss = (v) => (typeof v === 'number' ? `${v}px` : v)
const sizeCss = toCss(props.size)

const options = () => ({
  character: props.character,
  hat: props.hat || undefined,
  item: props.item || undefined,
  mask: props.mask || undefined,
  parts: props.parts,
  shape: props.shape,
  size: toCss(props.size),
  peek: props.peek,
  peekBase: props.peekBase,
  peekOut: props.peekOut,
  peekBody: props.peekBody,
  edgeOffset: toCss(props.edgeOffset),
  look: props.look,
  blink: props.blink,
})

onMounted(() => {
  api = mountMascot3D(host.value, {
    ...options(),
    onError: (error) => {
      emit('error', error)
      props.onError?.(error)
    },
  })
  if (props.colors && Object.keys(props.colors).length) api.setColors(props.colors)
})

onBeforeUnmount(() => {
  api?.destroy()
  api = null
})

watch(
  () => [props.character, props.hat, props.item, props.mask, props.parts, props.shape, props.size, props.peek, props.peekBase, props.peekOut, props.peekBody, props.edgeOffset, props.look, props.blink],
  () => api?.setOptions(options()),
)

watch(
  () => props.colors,
  (colors) => api?.setColors(colors || {}),
  { deep: true },
)

defineExpose({
  look: (x, y) => api?.look(x, y),
  reset: () => api?.reset(),
  getApi: () => api,
})
</script>
