<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import portraitUrl from '@/assets/kent-sidebar-cutout.png'
import { profile } from '@/data/portfolio'
import IconGlyph from '@/components/ui/IconGlyph.vue'
import ThemePicker from '@/components/layout/ThemePicker.vue'

const route = useRoute()
const mobileOpen = ref(false)

const nav = [
  { label: 'Home', to: '/', icon: 'home' },
  { label: 'Projects', to: '/projects', icon: 'folder' },
  { label: 'Services', to: '/services', icon: 'layers' },
  { label: 'About', to: '/about', icon: 'user' },
  { label: 'FAQs / Contact', to: '/contact', icon: 'contact' },
]

const isActive = (item) => item.to === '/' ? route.path === '/' : route.path.startsWith(item.to)
const currentLabel = computed(() => nav.find(isActive)?.label || 'Portfolio')
</script>

<template>
  <button class="mobile-menu-button" type="button" @click="mobileOpen = true" aria-label="Open navigation">
    <span>☰</span><strong>{{ currentLabel }}</strong>
  </button>

  <div v-if="mobileOpen" class="sidebar-backdrop" @click="mobileOpen = false"></div>

  <aside class="sidebar" :class="{ 'sidebar--open': mobileOpen }">
    <button class="sidebar__close" type="button" @click="mobileOpen = false" aria-label="Close navigation">×</button>

    <div class="sidebar__profile">
      <div class="sidebar__portrait-wrap">
        <img :src="portraitUrl" alt="Kent John Montebon" class="sidebar__portrait" />
        <span class="sidebar__availability" title="Available for opportunities"></span>
      </div>
      <div>
        <h1>{{ profile.shortName }}</h1>
        <p>{{ profile.handle }} · {{ profile.title }}</p>
      </div>
    </div>

    <div class="sidebar__socials" aria-label="Social and contact links">
      <a v-for="social in profile.socials" :key="social.label" :href="social.href" target="_blank" rel="noreferrer" :aria-label="social.label" :title="social.label">
        <IconGlyph :name="social.icon" :size="19" />
      </a>
      <a :href="`mailto:${profile.email}`" aria-label="Email" title="Email">
        <IconGlyph name="mail" :size="19" />
      </a>
      <ThemePicker />
    </div>

    <div class="sidebar__divider"></div>

    <nav class="sidebar__nav" aria-label="Portfolio navigation">
      <RouterLink
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        :class="{ active: isActive(item) }"
        @click="mobileOpen = false"
      >
        <span class="sidebar__nav-icon"><IconGlyph :name="item.icon" :size="20" /></span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <div class="sidebar__footer">
      <div class="sidebar__footer-line">
        <span class="coffee-dot"></span>
        <span>Espresso-powered builds</span>
      </div>
      <small>© 2026 {{ profile.shortName }}</small>
    </div>
  </aside>
</template>
