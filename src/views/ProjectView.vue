<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { getProjectBySlug } from '@/data/projects'
import ProjectShowcase from '@/components/projects/ProjectShowcase.vue'

const props = defineProps({ slug: { type: String, required: true } })
const project = computed(() => getProjectBySlug(props.slug))
const activeImage = ref(0)
const showcaseOpen = ref(false)
const showcaseIndex = ref(0)

function setActive(index) {
  activeImage.value = index
}

function openShowcase(index = activeImage.value) {
  showcaseIndex.value = index
  showcaseOpen.value = true
  document.documentElement.classList.add('showcase-lock')
}

function closeShowcase() {
  showcaseOpen.value = false
  document.documentElement.classList.remove('showcase-lock')
}

onBeforeUnmount(() => document.documentElement.classList.remove('showcase-lock'))
</script>

<template>
  <section v-if="project" class="page page--project-detail">
    <div class="page-orbit page-orbit--two"></div>
    <header class="project-detail-head">
      <div>
        <RouterLink class="back-link" to="/projects">← Projects</RouterLink>
        <p class="eyebrow">{{ project.category }}</p>
        <h2>{{ project.title }} <span>— {{ project.type }}</span></h2>
        <p>{{ project.summary }}</p>
      </div>
      <div class="project-detail-actions">
        <a class="pill-cta" :href="project.liveUrl" target="_blank" rel="noreferrer">Live preview <span>↗</span></a>
      </div>
    </header>

    <section class="project-detail-shell">
      <div class="project-gallery">
        <button class="project-gallery__main" type="button" @click="openShowcase(activeImage)" aria-label="Open fullscreen project showcase">
          <img :src="project.gallery[activeImage]" :alt="`${project.title} interface preview`" />
          <span class="project-gallery__open-hint">Open showcase <b>↗</b></span>
        </button>
        <div class="project-gallery__thumbs">
          <button v-for="(image, index) in project.gallery" :key="index" type="button" :class="{ active: activeImage === index }" @click="setActive(index)">
            <img :src="image" :alt="`Preview ${index + 1}`" />
          </button>
        </div>
      </div>

      <aside class="project-detail-info">
        <div class="project-info-block">
          <span>CLIENT</span><strong>{{ project.client }}</strong><small>{{ project.year }} · {{ project.status }}</small>
        </div>
        <div class="project-metrics">
          <div v-for="metric in project.metrics" :key="metric.label"><strong>{{ metric.value }}</strong><span>{{ metric.label }}</span></div>
        </div>
        <div class="project-info-block">
          <span>STACK</span>
          <div class="detail-tags"><i v-for="item in project.stack" :key="item">{{ item }}</i></div>
        </div>
        <div class="project-info-block">
          <span>WHAT IT SOLVES</span>
          <p>DigiPort centralizes student outputs, teacher evaluation, feedback, progress monitoring, notifications, and portfolio organization in one role-based system.</p>
        </div>
        <div class="project-info-block">
          <span>CORE WORKFLOWS</span>
          <ul><li>Teacher activities, scoring, feedback, and monitoring</li><li>Student submissions, history, resubmission, and portfolio feed</li><li>Administrative school-year, classroom, and account management</li></ul>
        </div>
      </aside>
    </section>

    <Teleport to="body">
      <Transition name="showcase">
        <ProjectShowcase v-if="showcaseOpen" :project="project" :start="showcaseIndex" @close="closeShowcase" />
      </Transition>
    </Teleport>
  </section>

  <section v-else class="page empty-state">
    <p class="eyebrow">PROJECT NOT FOUND</p>
    <h2>This project is not in the portfolio yet.</h2>
    <RouterLink class="pill-cta" to="/projects">Back to projects</RouterLink>
  </section>
</template>
