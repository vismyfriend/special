<template>
  <section class="lab">
    <header class="lab__head">
      <div>
        <span class="lab__kicker">SPECIAL · dev</span>
        <h1>Лаборатория аватаров</h1>
        <p class="lab__lead">
          2D, 3D и новая 3D-карусель Rig. Шесть готовых персонажей остаются в 3D-блоке,
          Rig-конструктор — отдельная ветка; блоки можно сворачивать.
        </p>
      </div>
      <router-link class="lab__link" to="/avatar">Пользовательский выбор →</router-link>
    </header>

    <div class="lab__grid">
      <div class="lab__col">
        <div class="lab__block-head">
          <h2 class="lab__title">2D</h2>
          <button class="lab__collapse" type="button" @click="toggleBlock('2d')">
            {{ collapsed['2d'] ? '▸' : '▾' }}
          </button>
        </div>
        <div v-show="!collapsed['2d']">
          <div class="lab__stage lab__stage--2d"><div ref="stage2d" /></div>
          <div class="lab__panel" ref="panel2d" />
        </div>
      </div>

      <div class="lab__col">
        <div class="lab__block-head">
          <h2 class="lab__title">3D</h2>
          <button class="lab__collapse" type="button" @click="toggleBlock('3d')">
            {{ collapsed['3d'] ? '▸' : '▾' }}
          </button>
        </div>
        <div v-show="!collapsed['3d']">
          <div class="lab__stage lab__stage--3d"><div ref="stage3d" /></div>
          <div class="lab__panel" ref="panel3d" />
        </div>
      </div>
    </div>

    <section class="lab__wide">
      <div class="lab__block-head">
        <h2 class="lab__title">3D-карусель · конструктор Rig</h2>
        <span class="lab__new">new</span>
        <button class="lab__collapse" type="button" @click="toggleBlock('carousel')">
          {{ collapsed.carousel ? '▸' : '▾' }}
        </button>
      </div>
      <div v-show="!collapsed.carousel" class="lab__wide-body">
        <RigCarousel />
      </div>
    </section>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import RigCarousel from './RigCarousel.vue'
import { mountMascot } from './gh-mascot.js'
import { mountDevPanel } from './dev-panel-mascot.js'
import { mountMascot3D } from './mascot-3d.js'
import { mountDevPanelDeveloper } from './panels-mascot-3d.js'
import { loadMascotSelection } from './useMascotAvatar.js'

const COLLAPSE_KEY = 'm3d:lab-collapse'
const collapsed = ref({ '2d': false, '3d': false, carousel: false })
const stage2d = ref(null)
const panel2d = ref(null)
const stage3d = ref(null)
const panel3d = ref(null)

let mascot2d = null
let panel2dApi = null
let mascot3d = null
let panel3dApi = null

function toggleBlock(key) {
  collapsed.value[key] = !collapsed.value[key]
  try { localStorage.setItem(COLLAPSE_KEY, JSON.stringify(collapsed.value)) } catch (e) { /* ignore */ }
}

onMounted(() => {
  try {
    const stored = JSON.parse(localStorage.getItem(COLLAPSE_KEY) || 'null')
    if (stored) collapsed.value = { ...collapsed.value, ...stored }
  } catch (e) { /* ignore */ }

  mascot2d = mountMascot(stage2d.value, {
    character: 'agent',
    size: 240,
    follow: 'page',
    blink: true,
  })
  panel2dApi = mountDevPanel({ target: mascot2d, mount: panel2d.value })

  const selection = loadMascotSelection()
  mascot3d = mountMascot3D(stage3d.value, {
    character: selection.character,
    hat: selection.hat,
    item: selection.item,
    mask: selection.mask,
    size: 380,
    look: 'page',
    blink: true,
  })
  panel3dApi = mountDevPanelDeveloper({ target: mascot3d, mount: panel3d.value })
})

onBeforeUnmount(() => {
  panel2dApi?.destroy()
  panel3dApi?.destroy()
  mascot2d?.destroy()
  mascot3d?.destroy()
  panel2dApi = panel3dApi = mascot2d = mascot3d = null
})
</script>

<style scoped>
.lab {
  max-width: 1400px;
  margin: 26px auto 0;
  padding: 32px 22px 46px;
  background: rgba(250, 248, 255, 0.94);
  border: 1px solid rgba(255, 255, 255, 0.8);
  border-radius: 30px;
  box-shadow: 0 40px 90px -60px rgba(25, 15, 55, 0.75);
  color: #1d1830;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, sans-serif;
}

.lab__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}

.lab__kicker {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #f4623a;
  background: #fff0ea;
  border-radius: 999px;
  padding: 6px 11px;
}

.lab h1 {
  margin: 12px 0 8px;
  font-size: clamp(28px, 4vw, 42px);
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.lab__lead {
  margin: 0;
  max-width: 620px;
  font-size: 15px;
  line-height: 1.55;
  color: #6d6488;
}

.lab__link {
  align-self: center;
  color: #7b5cc9;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px dashed rgba(123, 92, 201, 0.4);
}

.lab__grid {
  display: grid;
  grid-template-columns: minmax(300px, 0.9fr) minmax(420px, 1.1fr);
  gap: 22px;
  align-items: start;
}

.lab__col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.lab__title {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8b7fb0;
}

.lab__stage {
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  background: radial-gradient(120% 100% at 70% 0%, #fff, #efe8ff 60%, #ded0fc 100%);
  box-shadow: 0 24px 60px -42px rgba(72, 44, 140, 0.5);
  display: grid;
  place-items: center;
  overflow: hidden;
}

.lab__stage--2d { min-height: 300px; }
.lab__stage--3d { min-height: 420px; }

/* когда маскот ушёл «с краю», рамка-подложка больше не нужна */
.lab__stage:has(.m3d--peek),
.lab__stage:has(.ghm--peek),
.lab__stage.m3d--peek,
.lab__stage.ghm--peek {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  height: 0;
  min-height: 0;
}

.lab__panel {
  min-width: 0;
}

.lab__block-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
}
.lab__block-head .lab__title { flex: 1; }
.lab__collapse {
  width: 28px;
  height: 24px;
  border-radius: 8px;
  border: 1px solid rgba(123, 92, 201, 0.25);
  background: #f4edff;
  color: #7b5cc9;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
}
.lab__new {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #fff;
  background: #f4623a;
  border-radius: 999px;
  padding: 3px 7px;
}
.lab__wide {
  margin-top: 24px;
  border-top: 1px solid rgba(123, 92, 201, 0.14);
  padding-top: 16px;
}
.lab__wide-body { margin-top: 12px; }

/* панели из модулей по умолчанию fixed — в лаборатории ставим в поток */
.lab__panel :deep(.ghmdp) {
  position: static !important;
  right: auto;
  bottom: auto;
  width: 100%;
}

.lab__panel :deep(.m3dp--dev) {
  position: static !important;
  right: auto;
  bottom: auto;
  width: 100%;
  max-width: none;
}

.lab__panel :deep(.ghmdp__body),
.lab__panel :deep(.m3dp__body) {
  max-height: none;
}

@media (max-width: 980px) {
  .lab__grid { grid-template-columns: 1fr; }
}
</style>
