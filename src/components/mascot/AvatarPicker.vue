<template>
  <section class="avatar-page">
    <header class="avatar-page__head">
      <span class="avatar-page__kicker">SPECIAL · аватар</span>
      <h1>Выбери своего агента</h1>
      <p class="avatar-page__lead">
        Персонаж, шляпа, предмет и цвета. Выбор сохранится в этом браузере —
        в играх и на страницах будет появляться именно он.
      </p>
    </header>

    <div class="avatar-page__body">
      <div class="avatar-page__stage">
        <div ref="stage" class="avatar-page__mascot" />
      </div>
      <aside ref="panelHost" class="avatar-page__panel" />
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { mountMascot3D } from './mascot-3d.js'
import { mountUserPanel } from './panels-mascot-3d.js'
import { loadMascotSelection, saveMascotSelection } from './useMascotAvatar.js'

const stage = ref(null)
const panelHost = ref(null)
let mascot = null
let panel = null

onMounted(() => {
  const selection = loadMascotSelection()
  mascot = mountMascot3D(stage.value, {
    character: selection.character,
    hat: selection.hat,
    item: selection.item,
    mask: selection.mask,
    size: 480,
    look: 'page',
    blink: true,
  })
  if (selection.visible === false && mascot?.element) mascot.element.style.visibility = 'hidden'
  panel = mountUserPanel({
    target: mascot,
    mount: panelHost.value,
    visible: selection.visible !== false,
    onChange: (next) => saveMascotSelection(next),
  })
})

onBeforeUnmount(() => {
  panel?.destroy()
  panel = null
  mascot?.destroy()
  mascot = null
})
</script>

<style scoped>
.avatar-page {
  max-width: 1080px;
  margin: 26px auto 0;
  padding: 36px 24px 46px;
  background: rgba(250, 248, 255, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 30px;
  box-shadow: 0 40px 90px -60px rgba(25, 15, 55, 0.75);
  color: #1d1830;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, sans-serif;
}

.avatar-page__head {
  max-width: 640px;
  margin-bottom: 26px;
}

.avatar-page__kicker {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #7b5cc9;
  background: #f1e9ff;
  border-radius: 999px;
  padding: 6px 11px;
}

.avatar-page h1 {
  margin: 14px 0 10px;
  font-size: clamp(30px, 4.6vw, 46px);
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.avatar-page__lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
  color: #6d6488;
}

.avatar-page__body {
  display: flex;
  gap: 28px;
  align-items: flex-start;
  flex-wrap: wrap;
}

.avatar-page__stage {
  flex: 0 0 auto;
  width: min(520px, 92vw);
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border-radius: 30px;
  background: radial-gradient(120% 100% at 70% 0%, #fff, #efe8ff 60%, #ddcffb 100%);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 30px 70px -40px rgba(72, 44, 140, 0.55);
  overflow: hidden;
}

.avatar-page__panel {
  flex: 1 1 320px;
  min-width: 300px;
  max-width: 420px;
}
</style>
