<script setup>
import { RouterLink } from 'vue-router'
import IconGlyph from '@/components/ui/IconGlyph.vue'
import { profile, projects, services, tools } from '@/data/portfolio'

const featured = projects[0]
const railItems = [...tools, ...tools]
</script>

<template>
  <section class="page page--home">
    <div class="page-orbit page-orbit--one"></div>
    <div class="page-orbit page-orbit--two"></div>

    <header class="home-hero page-head">
      <div>
        <p class="eyebrow">FULL-STACK DEVELOPER · DATABASE SYSTEMS</p>
        <h2>I build systems that make the workflow <span>simpler.</span></h2>
        <p>{{ profile.intro }}</p>
      </div>
      <RouterLink class="pill-cta" to="/contact">Get in touch <span>↗</span></RouterLink>
    </header>

    <section class="tools-rail" aria-label="Tools I work with">
      <div class="tools-rail__label">
        <span>DAILY DRIVERS</span>
        <strong>Tools I work with</strong>
      </div>
      <div class="tools-rail__viewport">
        <div class="tools-rail__list">
          <div class="tools-rail__track">
            <span v-for="(tool, index) in railItems" :key="`${tool.label}-${index}`" class="tool-pill">
              <span class="tool-pill__glyph">
                <img v-if="tool.iconSrc" :src="tool.iconSrc" :alt="`${tool.label} logo`" loading="eager" />
                <IconGlyph v-else :name="tool.icon" :size="20" />
              </span>
              <b>{{ tool.label }}</b>
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="dashboard-grid">
      <p class="dash-hint" aria-hidden="true"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3l14 6-6 2-2 6z"/><path d="M13 13l5 5"/></svg>CLICK A CARD TO OPEN IT</p>
      <RouterLink class="dash-card dash-card--project" to="/projects">
        <div class="dash-card__heading">
          <div class="section-icon">▱</div>
          <div><h3>Projects</h3><p>Real systems, screenshots, and case studies.</p></div>
          <span class="arrow">↗</span>
        </div>
        <div class="project-preview-stack">
          <img :src="featured.gallery[2]" alt="DigiPort teacher interface" />
          <img :src="featured.cover" alt="DigiPort admin dashboard" />
        </div>
        <div class="project-preview-meta">
          <span>{{ featured.title }}</span>
          <small>{{ featured.stack.join(' · ') }}</small>
        </div>
      </RouterLink>

      <RouterLink class="dash-card dash-card--about" to="/about">
        <div class="dash-card__heading">
          <div class="section-icon">○</div>
          <div><h3>About</h3><p>Who I am and how I work.</p></div>
        </div>
        <div class="about-mini">
          <span class="about-mini__big">Data-first.</span>
          <span>Workflow-aware.</span>
          <span>Practical by default.</span>
        </div>
        <div class="about-mini__foot">BSIT · Database Systems <span>↗</span></div>
      </RouterLink>

      <div class="dash-card dash-card--stack">
        <div class="dash-card__heading">
          <div class="section-icon">⌘</div>
          <div><h3>Core Stack</h3><p>The tools behind my builds.</p></div>
        </div>
        <div class="stack-pills">
          <span>Vue 3</span><span>Python</span><span>PostgreSQL</span><span>Django</span><span>FastAPI</span><span>Laravel</span>
        </div>
        <div class="stack-status"><i></i> Full-stack + relational data</div>
      </div>

      <div class="dash-card dash-card--credential">
        <div class="dash-card__heading">
          <div class="section-icon">◎</div>
          <div><h3>Education</h3><p>Technical foundation.</p></div>
        </div>
        <div class="credential-mark">DB</div>
        <strong>Bachelor of Science in Information Technology</strong>
        <span>Major in Database Systems · MSU at Naawan</span>
      </div>

      <RouterLink class="dash-card dash-card--services" to="/services">
        <div class="dash-card__heading">
          <div class="section-icon">◇</div>
          <div><h3>Services</h3><p>What I can build and support.</p></div>
        </div>
        <ol class="service-mini-list">
          <li v-for="service in services" :key="service.number"><span>{{ service.title }}</span><small>{{ service.number }}</small></li>
        </ol>
      </RouterLink>

      <RouterLink class="dash-card dash-card--contact" to="/contact">
        <div class="dash-card__heading">
          <div class="section-icon">✦</div>
          <div><h3>Quick Contact</h3><p>Questions, project inquiries, or opportunities.</p></div>
        </div>
        <div class="contact-mini">
          <span>{{ profile.email }}</span>
          <strong>Ask the assistant first or send a message. <b>↗</b></strong>
        </div>
      </RouterLink>
    </section>
  </section>
</template>
