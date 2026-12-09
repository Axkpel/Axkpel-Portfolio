<script setup>
import portraitUrl from '@/assets/kent-about-cutout.png'
import { experience, profile } from '@/data/portfolio'
</script>

<template>
  <section class="page page--about">
    <div class="page-orbit page-orbit--one"></div>
    <header class="page-head">
      <div>
        <p class="eyebrow">ABOUT</p>
        <h2>Hi, I’m <span>Kent.</span></h2>
        <p>I build software around the workflow first, not just around the screen.</p>
      </div>
    </header>

    <section class="about-shell">
      <div class="about-shell__content">
        <h3>I like the part where a messy real-world process becomes a <span>clear system.</span></h3>
        <p>My background in Database Systems shapes how I approach development: understand the users, model the data clearly, then connect the interface and backend so the whole system makes sense together.</p>

        <div class="about-role-list">
          <div><strong>Full-Stack Web Development</strong><span>01</span></div>
          <div><strong>Database Design & PostgreSQL</strong><span>02</span></div>
          <div><strong>Backend APIs & Application Logic</strong><span>03</span></div>
          <div><strong>Responsive UI & Troubleshooting</strong><span>04</span></div>
        </div>

        <div class="about-facts">
          <div><span>Education</span><strong>BSIT · Database Systems</strong><small>Mindanao State University at Naawan · 2026</small></div>
          <div><span>Based in</span><strong>{{ profile.location }}</strong><small>Open to opportunities and project inquiries</small></div>
        </div>
      </div>

      <div class="about-shell__visual">
        <div class="about-portrait-card"><img :src="portraitUrl" alt="Kent John Montebon" /></div>
        <div class="experience-stack">
          <article v-for="item in experience" :key="item.title"><span>{{ item.period }}</span><strong>{{ item.title }}</strong><small>{{ item.org }}</small><p>{{ item.detail }}</p></article>
        </div>
      </div>
    </section>
  </section>
</template>
