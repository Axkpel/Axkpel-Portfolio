<script setup>
import { RouterView } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AssistantChat from '@/components/AssistantChat.vue'
import AccessibilityTools from '@/components/AccessibilityTools.vue'
import CursorRing from '@/components/CursorRing.vue'
</script>

<template>
  <div class="portfolio-app">
    <AppSidebar />
    <main class="main-stage">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
    <AccessibilityTools />
    <AssistantChat />
    <CursorRing />
  </div>
</template>
