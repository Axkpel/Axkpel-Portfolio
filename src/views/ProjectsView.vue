<script setup>
import { RouterLink } from 'vue-router'
import { projects } from '@/data/portfolio'
</script>

<template>
  <section class="page page--projects">
    <div class="page-orbit page-orbit--three"></div>
    <header class="page-head">
      <div>
        <p class="eyebrow">PROJECTS</p>
        <h2>Work you can <span>open, inspect, and explore.</span></h2>
        <p>Every project lives in the same reusable system, so new work can be added without redesigning the portfolio.</p>
      </div>
    </header>

    <div class="projects-shell">
      <div class="projects-shell__hint"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3l14 6-6 2-2 6z"/><path d="M13 13l5 5"/></svg>CLICK A PROJECT TO OPEN IT</div>
      <div class="projects-layout">
        <RouterLink v-for="project in projects" :key="project.slug" :to="`/projects/${project.slug}`" class="project-library-card">
          <div class="project-library-card__title">
            <div>
              <span>{{ project.category }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ project.summary }}</p>
            </div>
            <b>↗</b>
          </div>
          <div class="project-library-card__visual">
            <div class="browser-shot browser-shot--large"><img :src="project.cover" :alt="`${project.title} dashboard`" /></div>
            <div class="browser-shot browser-shot--small"><img :src="project.gallery[3]" :alt="`${project.title} student interface`" /></div>
          </div>
          <div class="project-library-card__footer">
            <span>{{ project.client }}</span>
            <span>{{ project.year }}</span>
            <div><i v-for="item in project.stack" :key="item">{{ item }}</i></div>
          </div>
        </RouterLink>

        <article class="project-placeholder-card">
          <div class="section-icon">＋</div>
          <span>NEXT PROJECT</span>
          <h3>Ready for the next build.</h3>
          <p>Add one object to the project data file and this page updates automatically.</p>
          <code>src/data/portfolio.js</code>
        </article>
      </div>
    </div>
  </section>
</template>
