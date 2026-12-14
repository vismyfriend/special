<!-- src/layouts/TabletLayout.vue -->
<template>
  <div
    class="device-stage"
    :class="[
      `device-stage--${device}`,
      `device-stage--${orientation}`,
      { 'device-stage--flat': transparentDevice }
    ]"
  >
    <!-- Панель разработчика: показывается, если meta.deviceButtons !== false -->
    <div v-if="showDevButtons" class="dev-panel">
      <button
        :class="{ active: device === 'tablet' }"
        @click="device = 'tablet'"
        title="Планшет"
      >📱</button>
      <button
        :class="{ active: device === 'phone' }"
        @click="device = 'phone'"
        title="Телефон"
      >📞</button>
      <button
        :class="{ active: device === 'none' }"
        @click="device = 'none'"
        title="Без рамки"
      >⬜</button>
      <span class="dev-panel__sep" />
      <button
        @click="orientation = orientation === 'portrait' ? 'landscape' : 'portrait'"
        :title="orientation === 'portrait' ? 'Повернуть в альбом' : 'Повернуть в портрет'"
      >🔄</button>
      <button
        :class="{ active: transparentDevice }"
        @click="transparentDevice = !transparentDevice"
        title="Прозрачная рамка"
      >👻</button>
    </div>

    <!-- Устройство с рамкой -->
    <div
      v-if="device !== 'none'"
      class="device"
      :class="[`device--${device}`, `device--${orientation}`, `device--${size}`]"
    >
      <div class="device__bezel">
        <div class="device__camera" />
        <div class="device__screen">
          <header v-if="$slots.header" class="device__header">
            <slot name="header" />
          </header>

          <main class="device__content">
            <slot>
              <router-view />
            </slot>
          </main>

          <footer v-if="$slots.toolbar" class="device__toolbar">
            <slot name="toolbar" />
          </footer>
        </div>
      </div>
    </div>

    <!-- Без рамки: просто контент -->
    <main v-else class="device__content device__content--bare">
      <slot>
        <router-view />
      </slot>
    </main>

    <!-- Маскот: вне рамки планшета, fixed к экрану -->
    <MascotLayer />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import MascotLayer from 'src/components/mascot/MascotLayer.vue'

const route = useRoute()

defineProps({
  size: {
    type: String,
    default: 'pro',
    validator: (v) => ['mini', 'air', 'pro', 'full'].includes(v),
  },
})

// meta.device: 'tablet' | 'phone' | 'none'
// meta.transparentDevice: boolean — прозрачная рамка
// meta.deviceButtons: boolean — показывать панель разработчика (по умолчанию да)
// meta.orientation: 'portrait' | 'landscape'
const device = ref(route.meta.device || 'tablet')
const orientation = ref(route.meta.orientation === 'landscape' ? 'landscape' : 'portrait')
const transparentDevice = ref(Boolean(route.meta.transparentDevice))

const showDevButtons = computed(() => route.meta.deviceButtons !== false)
</script>

<style scoped>
/* ==================== */
/* СЦЕНА */
/* ==================== */
.device-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: transparent;
  box-sizing: border-box;
  position: relative;
}

/* ==================== */
/* ПАНЕЛЬ РАЗРАБОТЧИКА */
/* ==================== */
.dev-panel {
  position: fixed;
  top: 12px;
  right: 12px;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  backdrop-filter: blur(8px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}

.dev-panel button {
  border: 1px solid transparent;
  background: transparent;
  color: #cbd5e1;
  font-size: 16px;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, border-color 0.15s;
}

.dev-panel button:hover {
  background: rgba(255, 255, 255, 0.1);
}

.dev-panel button.active {
  background: rgba(99, 102, 241, 0.35);
  border-color: rgba(99, 102, 241, 0.6);
  color: #fff;
}

.dev-panel__sep {
  width: 1px;
  height: 20px;
  background: rgba(255, 255, 255, 0.2);
  margin: 0 4px;
}

/* ==================== */
/* УСТРОЙСТВО (размеры — как было) */
/* ==================== */
.device {
  width: 100%;
  border-radius: 32px;
  background: linear-gradient(145deg, #1e293b, #0f172a);
  padding: 18px;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.3),
    0 4px 8px -2px rgba(0, 0, 0, 0.4),
    0 20px 40px -10px rgba(0, 0, 0, 0.7),
    0 0 40px -10px rgba(0, 0, 0, 0.3),
    0 0 25px 5px rgba(255, 255, 255, 0.25),
    0 0 0 1px rgba(255, 255, 255, 0.35) inset,
    0 0 0 1px rgba(0, 0, 0, 0.3) inset;
  box-sizing: border-box;
  transition: max-width 0.25s ease, height 0.25s ease, border-radius 0.25s ease;
}

/* ─── Планшет ─── */
.device--tablet.device--portrait  { max-width: 1024px; height: min(85vh, 780px); }
.device--tablet.device--landscape { max-width: 800px; height: min(85vh, 1024px); }

.device--tablet.device--mini.device--portrait  { max-width: 768px;  height: min(75vh, 620px); }
.device--tablet.device--mini.device--landscape { max-width: 1024px; height: min(65vh, 600px); }
.device--tablet.device--air.device--portrait   { max-width: 900px;  height: min(80vh, 700px); }
.device--tablet.device--air.device--landscape  { max-width: 1180px; height: min(70vh, 680px); }
.device--tablet.device--full.device--portrait  { max-width: 1280px; height: min(88vh, 820px); }
.device--tablet.device--full.device--landscape { max-width: 1440px; height: min(78vh, 780px); }

/* ─── Телефон ─── */
.device--phone {
  padding: 12px;
  border-radius: 42px;
}

.device--phone.device--portrait  { max-width: 414px; height: min(88vh, 860px); }
.device--phone.device--landscape { max-width: 860px; height: min(80vh, 414px); }

.device--phone .device__bezel  { border-radius: 32px; }
.device--phone .device__screen { border-radius: 28px; }
.device--phone .device__camera { width: 10px; height: 10px; top: 8px; }

/* ==================== */
/* РАМКА / ЭКРАН */
/* ==================== */
.device__bezel {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 20px;
  overflow: hidden;
  background: #0f172a;
  box-sizing: border-box;
}

.device__camera {
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #1e293b;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.05);
  z-index: 10;
}

.device__screen {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: transparent;
  border-radius: 20px;
  overflow: hidden;
}

.device__header {
  flex-shrink: 0;
  padding: 10px 20px;
  border-bottom: 1px solid #e2e8f0;
  background: #fff;
}

.device__content {
  flex: 1;
  min-height: 0;
  position: relative;
  overflow: auto;
}

.device__content--bare {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.device__toolbar {
  flex-shrink: 0;
  padding: 10px 20px;
  border-top: 1px solid #e2e8f0;
  background: #fff;
}

/* ==================== */
/* ПРОЗРАЧНЫЙ РЕЖИМ */
/* ==================== */
.device-stage--flat .device {
  background: transparent;
  box-shadow: none;
}
.device-stage--flat .device__bezel  { background: transparent; }
.device-stage--flat .device__camera { display: none; }
.device-stage--flat .device__screen { background: transparent; }


/* ==================== */
/* СТИЛЬНЫЙ СКРОЛЛ */
/* ==================== */

/* Firefox */
.device__content,
.device__content--bare {
  scrollbar-width: auto;
  scrollbar-color: rgba(148, 163, 184, 0.5) transparent;
}

/* WebKit (Chrome, Safari, Edge) */
.device__content::-webkit-scrollbar,
.device__content--bare::-webkit-scrollbar {
  width: 12px;
  height: 12px;
}

.device__content::-webkit-scrollbar-track,
.device__content--bare::-webkit-scrollbar-track {
  background: transparent;
}

.device__content::-webkit-scrollbar-thumb,
.device__content--bare::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.35);
  border-radius: 12px;
  border: 3px solid transparent;
  background-clip: padding-box;
  transition: background 0.2s;
}

.device__content::-webkit-scrollbar-thumb:hover,
.device__content--bare::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.65);
  background-clip: padding-box;
}

.device__content::-webkit-scrollbar-corner,
.device__content--bare::-webkit-scrollbar-corner {
  background: transparent;
}
/* ==================== */
/* МОБИЛЬНЫЙ FULLSCREEN */
/* ==================== */
@media (max-width: 768px), (max-height: 600px) {
  .device-stage {
    padding: 0;

  }

  .device {
    max-width: 100%;
    width: 100%;
    height: auto;
    min-height: 100dvh;
    border-radius: 0;
    padding: 0;
    background: transparent;
    box-shadow: none;
    animation: none;
  }

  .device__bezel  { border-radius: 0; background: transparent; }
  .device__camera { display: none; }
  .device__screen { border-radius: 0; background: transparent; }

  .dev-panel {
    top: 8px;
    right: 8px;
    padding: 4px 6px;
  }
  .dev-panel button {
    width: 28px;
    height: 28px;
    font-size: 14px;
  }
}
</style>
