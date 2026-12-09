<script setup>
import { onMounted, ref } from 'vue'
import IconGlyph from '@/components/ui/IconGlyph.vue'

const open = ref(false)
const largeText = ref(false)
const highContrast = ref(false)
const reduceMotion = ref(false)

function apply() {
  document.documentElement.dataset.largeText = largeText.value ? 'true' : 'false'
  document.documentElement.dataset.highContrast = highContrast.value ? 'true' : 'false'
  document.documentElement.dataset.reduceMotion = reduceMotion.value ? 'true' : 'false'
  localStorage.setItem('portfolio-accessibility', JSON.stringify({
    largeText: largeText.value,
    highContrast: highContrast.value,
    reduceMotion: reduceMotion.value,
  }))
}

function toggle(key) {
  if (key === 'largeText') largeText.value = !largeText.value
  if (key === 'highContrast') highContrast.value = !highContrast.value
  if (key === 'reduceMotion') reduceMotion.value = !reduceMotion.value
  apply()
}

function reset() {
  largeText.value = false
  highContrast.value = false
  reduceMotion.value = false
  apply()
}

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem('portfolio-accessibility') || '{}')
    largeText.value = Boolean(saved.largeText)
    highContrast.value = Boolean(saved.highContrast)
    reduceMotion.value = Boolean(saved.reduceMotion)
  } catch {
    // Ignore invalid local preference data.
  }
  apply()
})
</script>

<template>
  <div class="a11y-tools">
    <div v-if="open" class="a11y-panel" role="dialog" aria-label="Accessibility options">
      <div class="a11y-panel__head"><strong>Accessibility</strong><button type="button" @click="open = false" aria-label="Close accessibility options">×</button></div>
      <button type="button" :class="{ active: largeText }" @click="toggle('largeText')"><span>Aa</span><b>Larger text</b></button>
      <button type="button" :class="{ active: highContrast }" @click="toggle('highContrast')"><span>◐</span><b>Higher contrast</b></button>
      <button type="button" :class="{ active: reduceMotion }" @click="toggle('reduceMotion')"><span>≈</span><b>Reduce motion</b></button>
      <button class="a11y-reset" type="button" @click="reset">Reset options</button>
    </div>
    <button class="a11y-launch" type="button" @click="open = !open" aria-label="Accessibility options" title="Accessibility options">
      <IconGlyph name="accessibility" :size="22" />
    </button>
  </div>
</template>
