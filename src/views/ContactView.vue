<script setup>
import { ref } from 'vue'
import { faqs, profile } from '@/data/portfolio'
import IconGlyph from '@/components/ui/IconGlyph.vue'
const openFaq = ref(0)
</script>

<template>
  <section class="page page--contact">
    <div class="page-orbit page-orbit--five"></div>
    <header class="page-head">
      <div>
        <p class="eyebrow">FAQS / CONTACT</p>
        <h2>Less browsing. <span>More useful answers.</span></h2>
        <p>Check the common questions, ask the assistant, or contact me directly.</p>
      </div>
    </header>

    <section class="contact-shell">
      <div class="faq-panel">
        <span class="eyebrow">QUICK ANSWERS</span>
        <h3>Still have one? Ask below.</h3>
        <div class="faq-list">
          <button v-for="(item, index) in faqs" :key="item.q" type="button" @click="openFaq = openFaq === index ? -1 : index" :class="{ open: openFaq === index }">
            <span class="faq-number">0{{ index + 1 }}</span>
            <span class="faq-copy"><strong>{{ item.q }}</strong><p v-if="openFaq === index">{{ item.a }}</p></span>
            <i>{{ openFaq === index ? '−' : '+' }}</i>
          </button>
        </div>
        <div class="faq-socials">
          <a :href="`mailto:${profile.email}`">✉ {{ profile.email }}</a>
          <a v-for="social in profile.socials" :key="social.label" :href="social.href" target="_blank" rel="noreferrer" :aria-label="social.label" :title="social.label"><IconGlyph :name="social.icon" :size="16" /></a>
        </div>
      </div>

      <div class="contact-panel">
        <div class="contact-panel__heading"><span>DIRECT CONTACT</span><strong>Have a project, role, or question in mind?</strong></div>
        <div class="contact-card"><small>EMAIL</small><a :href="`mailto:${profile.email}`">{{ profile.email }} <span>↗</span></a></div>
        <div class="contact-card"><small>LOCATION</small><strong>{{ profile.location }}</strong></div>
        <div class="contact-card contact-card--assistant"><small>PORTFOLIO ASSISTANT</small><strong>Ask Kumedasai in the bottom-right corner for quick answers about my projects, services, stack, and contact details.</strong><span>☕</span></div>
        <a class="contact-primary" :href="`mailto:${profile.email}?subject=Portfolio inquiry`">Send an email <span>↗</span></a>
      </div>
    </section>
  </section>
</template>
