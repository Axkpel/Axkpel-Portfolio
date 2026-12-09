<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { THEMES, initialTheme, setTheme } from '@/utils/theme'

const current = ref('dark'), open = ref(false)
const root = ref(null), btn = ref(null), radios = ref([])
const meta = () => THEMES.find((t) => t.id === current.value) || THEMES[0]

function choose(id) { current.value = id; setTheme(id) }
async function toggle() {
  open.value = !open.value
  if (open.value) { await nextTick(); radios.value[THEMES.findIndex((t) => t.id === current.value)]?.focus() }
}
function close(refocus = true) { open.value = false; if (refocus) btn.value?.focus() }
function onKey(e) { if (open.value && e.key === 'Escape') { e.preventDefault(); close() } }
function onRadioKey(e, i) {
  const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
  if (!k) return
  e.preventDefault()
  const n = (i + k + THEMES.length) % THEMES.length
  radios.value[n]?.focus(); choose(THEMES[n].id)
}
function outside(e) { if (open.value && root.value && !root.value.contains(e.target)) close(false) }
onMounted(() => {
  current.value = document.documentElement.dataset.theme || initialTheme()
  document.addEventListener('pointerdown', outside)
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => { document.removeEventListener('pointerdown', outside); window.removeEventListener('keydown', onKey) })
</script>

<template>
  <div ref="root" class="theme-picker">
    <button ref="btn" class="sidebar__theme-toggle theme-picker__btn" type="button" :aria-expanded="open" aria-haspopup="true" :aria-label="`Color theme: ${meta().name}. Change theme`" :title="`Theme: ${meta().name}`" @click="toggle">
      <span class="theme-dot" :style="{ '--a': meta().swatch[0], '--b': meta().swatch[1], '--c': meta().swatch[2] }" aria-hidden="true"></span>
    </button>
    <Transition name="tp">
      <div v-if="open" class="theme-picker__pop" role="radiogroup" aria-label="Color theme">
        <p class="theme-picker__title">Theme</p>
        <button v-for="(t, i) in THEMES" :key="t.id" :ref="(el) => (radios[i] = el)" class="theme-opt" type="button" role="radio"
          :aria-checked="current === t.id" :tabindex="current === t.id ? 0 : -1" @click="choose(t.id)" @keydown="onRadioKey($event, i)">
          <span class="theme-opt__sw" :style="{ '--a': t.swatch[0], '--b': t.swatch[1], '--c': t.swatch[2] }" aria-hidden="true"><i></i><i></i></span>
          <span class="theme-opt__txt"><strong>{{ t.name }}</strong><small>{{ t.hint }}</small></span>
          <svg v-if="current === t.id" class="theme-opt__check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>
        </button>
      </div>
    </Transition>
  </div>
</template>
