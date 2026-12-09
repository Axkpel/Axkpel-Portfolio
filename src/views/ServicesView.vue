<script setup>
import { services } from '@/data/portfolio'
</script>

<template>
  <section class="page page--services">
    <div class="page-orbit page-orbit--four"></div>
    <header class="page-head">
      <div>
        <p class="eyebrow">SERVICES</p>
        <h2>Web systems, APIs, databases, and <span>practical technical support.</span></h2>
        <p>Focused services built around maintainable code, usable interfaces, and structured data.</p>
      </div>
    </header>

    <div class="services-shell">
      <section class="method-strip">
        <div class="method-strip__intro">
          <span>THE BUILD METHOD</span>
          <h3>Understand. Model. Build.</h3>
          <p>Start with the workflow, structure the data, then build the interface around it.</p>
        </div>
        <div class="method-step"><small aria-hidden="true">01</small><strong>Understand.</strong><p>Map the users, pain points, and actual process.</p><div><span>Users</span><span>Flow</span><span>Goals</span></div></div>
        <div class="method-step"><small aria-hidden="true">02</small><strong>Model.</strong><p>Define the data and relationships before the UI grows.</p><div><span>Schema</span><span>Rules</span><span>API</span></div></div>
        <div class="method-step"><small aria-hidden="true">03</small><strong>Build.</strong><p>Ship an interface that is clear, responsive, and maintainable.</p><div><span>UI</span><span>Logic</span><span>Deploy</span></div></div>
      </section>

      <h3 class="services-shell__subhead">What I can do for you. <span>Pick one or combine a few.</span></h3>
      <div class="service-card-grid">
        <article v-for="service in services" :key="service.number" class="service-card">
          <div class="service-card__top"><div class="section-icon">{{ service.number }}</div><span>{{ service.number }} / 05</span></div>
          <small>{{ service.eyebrow }}</small>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
          <ul><li v-for="item in service.bullets" :key="item">✓ {{ item }}</li></ul>
        </article>
      </div>
    </div>
  </section>
</template>
