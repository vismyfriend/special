<template>
  <span ref="host" class="gh-mascot" />
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { mountMascot } from './gh-mascot.js'

const props = defineProps({
  /** 'cat' — кот-агент, 'agent' — детектив в кепке SPECIAL. */
  character: { type: String, default: 'cat' },
  /** Размер в px или любой CSS-длине: 180, '180px', '12rem'. */
  size: { type: [Number, String], default: 180 },
  /** 'page' — смотрит на курсор по всей странице, 'self' — только когда курсор рядом, 'off' — статика. */
  follow: { type: String, default: 'page' },
  /** 'left' / 'right' — выглядывает из края экрана (fixed), 'off' — обычный маскот. */
  peek: { type: String, default: 'off' },
  /** Сколько прячется в покое, % ширины. */
  peekBase: { type: Number, default: 30 },
  /** Отступ от нижнего края для режима peek. */
  edgeOffset: { type: [Number, String], default: 8 },
  /** Амплитуда поворота: 1 = базовый, 0.5 = спокойнее, 1.5 = активнее. */
  strength: { type: Number, default: 1 },
  blink: { type: Boolean, default: true },
  label: { type: String, default: 'Маскот' },
})

const host = ref(null)
let api = null

const sizeCss = (v) => (typeof v === 'number' ? `${v}px` : v)
const current = () => ({
  character: props.character,
  size: sizeCss(props.size),
  follow: props.follow,
  peek: props.peek,
  peekBase: props.peekBase,
  edgeOffset: sizeCss(props.edgeOffset),
  strength: props.strength,
  blink: props.blink,
})

onMounted(() => {
  api = mountMascot(host.value, current())
  host.value.setAttribute('aria-label', props.label)
})

onBeforeUnmount(() => {
  api?.destroy()
  api = null
})

watch(
  () => [props.character, props.size, props.follow, props.peek, props.peekBase, props.edgeOffset, props.strength, props.blink],
  () => api?.setOptions(current()),
)

watch(
  () => props.label,
  (label) => host.value?.setAttribute('aria-label', label),
)

defineExpose({
  /** Заставить посмотреть в точку: -1..1 по обеим осям. */
  look: (x, y) => api?.look(x, y),
  reset: () => api?.reset(),
  /** API для dev-панели. */
  getApi: () => api,
})
</script>
