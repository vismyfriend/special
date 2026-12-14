<template>
  <div ref="host" class="mascot-layer" />
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { mountMascot3D } from './mascot-3d.js'
import { loadMascotSelection } from './useMascotAvatar.js'

const route = useRoute()
const host = ref(null)
let mascot = null

function config() {
  const meta = route.meta?.mascot
  if (meta === false) return null
  const base = { edge: 'left', size: 220, offset: 0, look: 'page' }
  if (meta === true || meta === undefined) return base
  if (typeof meta === 'string') return { ...base, edge: meta }
  return { ...base, ...meta }
}

function userColors(character) {
  try {
    const all = JSON.parse(localStorage.getItem('m3d:user-colors') || '{}')
    return all[character] || null
  } catch (e) {
    return null
  }
}

function destroy() {
  mascot?.destroy()
  mascot = null
}

function sync() {
  const conf = config()
  if (!conf || conf.edge === 'off' || conf.edge === 'none') {
    destroy()
    return
  }
  const selection = loadMascotSelection()
  const options = {
    character: conf.character || selection.character,
    hat: conf.hat || selection.hat,
    item: conf.item || selection.item,
    mask: conf.mask || selection.mask,
    size: conf.size ?? 220,
    peek: conf.edge || 'left',
    edgeOffset: conf.offset ?? 0,
    look: conf.look || 'page',
  }
  if (mascot) mascot.setOptions(options)
  else mascot = mountMascot3D(host.value, options)
  const colors = userColors(options.character)
  if (colors) mascot.setColors(colors, true)
}

onMounted(sync)
watch(() => [route.path, route.meta?.mascot], sync)

onBeforeUnmount(() => {
  destroy()
})
</script>
