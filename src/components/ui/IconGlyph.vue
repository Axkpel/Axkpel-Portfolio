<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 20 },
})
</script>

<template>
  <svg
    class="icon-glyph"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <template v-if="name === 'home'">
      <path d="M3.5 10.5 12 3.5l8.5 7v9a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1v-9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    </template>
    <template v-else-if="name === 'folder'">
      <path d="M3.5 6.5h6l1.8 2H20.5v9.2a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8V6.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M3.5 9h17" stroke="currentColor" stroke-width="1.8"/>
    </template>
    <template v-else-if="name === 'layers'">
      <path d="m12 3.5 8.5 4.7L12 13 3.5 8.2 12 3.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="m4.5 12.2 7.5 4.2 7.5-4.2M4.5 16.1l7.5 4.2 7.5-4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </template>
    <template v-else-if="name === 'user'">
      <circle cx="12" cy="8" r="3.4" stroke="currentColor" stroke-width="1.8"/>
      <path d="M5 20c.7-4 3.1-6 7-6s6.3 2 7 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </template>
    <template v-else-if="name === 'contact'">
      <path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M8 9.5h8M8 13h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </template>
    <template v-else-if="name === 'github'">
      <path fill="currentColor" d="M12 2.2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.03A9.55 9.55 0 0 1 12 7.06a9.5 9.5 0 0 1 2.5.34c1.91-1.3 2.75-1.03 2.75-1.03.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2.2Z"/>
    </template>
    <template v-else-if="name === 'facebook'">
      <path fill="currentColor" d="M13.6 21v-8h2.7l.4-3h-3.1V8.1c0-.87.24-1.46 1.52-1.46h1.63V3.96c-.28-.04-1.25-.12-2.38-.12-2.35 0-3.96 1.43-3.96 4.08V10H7.77v3h2.66v8h3.17Z"/>
    </template>
    <template v-else-if="name === 'instagram'">
      <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="17.5" cy="6.7" r="1" fill="currentColor"/>
    </template>
    <template v-else-if="name === 'mail'">
      <rect x="3.5" y="5" width="17" height="14" rx="2" stroke="currentColor" stroke-width="1.8"/>
      <path d="m5 7 7 5.5L19 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </template>
    <template v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" stroke-width="1.8"/>
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </template>
    <template v-else-if="name === 'moon'">
      <path d="M20 15.3A8.4 8.4 0 0 1 8.7 4a8.5 8.5 0 1 0 11.3 11.3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    </template>
    <template v-else-if="name === 'accessibility'">
      <circle cx="12" cy="4.5" r="1.7" fill="currentColor"/>
      <path d="M4 8.2c2.7 1.2 5.2 1.8 8 1.8s5.3-.6 8-1.8M12 10v10M8 21l4-6 4 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </template>
    <template v-else-if="name === 'volume'">
      <path d="M5 10h3l4-3.5v11L8 14H5v-4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.4 7.4 0 0 1 0 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </template>

    <template v-else-if="name === 'chatgpt'">
      <path fill="currentColor" d="M12 2.2a4.7 4.7 0 0 1 4.08 2.37 4.14 4.14 0 0 1 5.02 5.7A4.68 4.68 0 0 1 20.3 17a4.14 4.14 0 0 1-5.64 2.74 4.69 4.69 0 0 1-7.88-1.45 4.14 4.14 0 0 1-3.1-5.72A4.68 4.68 0 0 1 5.2 6.3a4.14 4.14 0 0 1 5.58-1.83A4.69 4.69 0 0 1 12 2.2Zm-1.8 4.1L8.1 7.5v2.46l2.1 1.21 2.11-1.2V7.5L10.2 6.3Zm4.3 2.5-2.1 1.21v2.43l2.1 1.22 2.1-1.21v-2.43l-2.1-1.22Zm-8.56 4.93 2.1 1.2 2.1-1.2V11.3l-2.1-1.22-2.1 1.21v2.44Zm4.27 2.48-2.1 1.21v.28a2.32 2.32 0 0 0 3.97 1.64l.23-.23v-2.9l-2.1-1.21Zm2.2 1.2v2.43l2.1 1.22 2.1-1.22v-2.43l-2.1-1.21-2.1 1.2Z"/>
    </template>
    <template v-else-if="name === 'cursor'">
      <path fill="currentColor" d="M5.1 4.2 18.7 10 12 12.9l-2.9 6.7L5.1 4.2Z"/>
      <path fill="currentColor" d="m12.1 12.2 3.2 7 1.9-.8-3.2-7z" opacity=".55"/>
    </template>
    <template v-else-if="name === 'claude'">
      <path fill="currentColor" d="M6.5 6.2h5.3a4.1 4.1 0 1 1 0 8.1H9.6v3.5H6.5V6.2Zm3.1 5.6h1.85a1.45 1.45 0 1 0 0-2.9H9.6v2.9Zm6.1-5.6h2.1v11.6h-2.1z"/>
    </template>
    <template v-else-if="name === 'codex'">
      <path fill="currentColor" d="m6 7.5 6-3.4 6 3.4v9L12 20l-6-3.5v-9Zm6 1.4L8.2 11 12 13.1l3.8-2.1L12 8.9Zm-4.1 3.3v3l3 1.8v-3.1l-3-1.7Zm5.2 4.8 3-1.8v-3l-3 1.7v3.1Z"/>
    </template>
    <template v-else-if="name === 'google-workspace'">
      <path fill="#4285F4" d="M22 12.3c0-.8-.07-1.56-.2-2.3H12v4.35h5.6a4.8 4.8 0 0 1-2.08 3.15v2.62h3.37c1.98-1.82 3.11-4.51 3.11-7.82Z"/>
      <path fill="#34A853" d="M12 22c2.8 0 5.15-.93 6.87-2.53l-3.37-2.62c-.93.63-2.12 1.01-3.5 1.01-2.7 0-4.99-1.82-5.81-4.27H2.7v2.7A10 10 0 0 0 12 22Z"/>
      <path fill="#FBBC05" d="M6.19 13.59A5.96 5.96 0 0 1 5.86 12c0-.55.12-1.08.33-1.59V7.7H2.7A10 10 0 0 0 2 12c0 1.61.39 3.13 1.07 4.41l3.12-2.82Z"/>
      <path fill="#EA4335" d="M12 6.14c1.52 0 2.88.52 3.95 1.55l2.96-2.96C17.14 3.1 14.8 2 12 2A10 10 0 0 0 2.7 7.7l3.49 2.71c.82-2.45 3.11-4.27 5.81-4.27Z"/>
    </template>
    <template v-else-if="name === 'slack'">
      <path fill="#E01E5A" d="M10.2 3a2.2 2.2 0 1 0-4.4 0v5.5a2.2 2.2 0 1 0 4.4 0V3Z"/>
      <path fill="#36C5F0" d="M13.8 5.8A2.2 2.2 0 1 0 16 8V2.5a2.2 2.2 0 0 0-4.4 0v3.3h2.2Z"/>
      <path fill="#2EB67D" d="M20.9 10.2a2.2 2.2 0 1 0 0-4.4h-5.5a2.2 2.2 0 1 0 0 4.4h5.5Z"/>
      <path fill="#ECB22E" d="M18.2 13.8A2.2 2.2 0 1 0 16 16v5.5a2.2 2.2 0 0 0 4.4 0v-3.3h-2.2Z"/>
      <path fill="#E01E5A" d="M13.8 20.9a2.2 2.2 0 1 0 4.4 0v-5.5a2.2 2.2 0 1 0-4.4 0v5.5Z"/>
      <path fill="#36C5F0" d="M10.2 18.2A2.2 2.2 0 1 0 8 16H2.5a2.2 2.2 0 0 0 0 4.4h3.3v-2.2h4.4Z"/>
      <path fill="#2EB67D" d="M3 13.8a2.2 2.2 0 1 0 0 4.4h5.5a2.2 2.2 0 1 0 0-4.4H3Z"/>
      <path fill="#ECB22E" d="M5.8 10.2A2.2 2.2 0 1 0 8 8V2.5a2.2 2.2 0 0 0-4.4 0v3.3h2.2v4.4Z"/>
    </template>
    <template v-else-if="name === 'vscode'">
      <path fill="#29B6F6" d="m16.8 2.7 4.2 2v14.6l-4.2 2-8-7.2-3.8 2.9L2.6 15l4.4-3-4.4-3L5 7l3.8 2.9 8-7.2Z"/>
      <path fill="#0277BD" d="m17 4.7-6.7 6 6.7 6V4.7Z" opacity=".9"/>
    </template>

    <template v-else-if="name === 'vue'">
      <path fill="#41B883" d="M3 4h4.2L12 12.2 16.8 4H21l-9 15L3 4Z"/>
      <path fill="#35495E" d="M7.2 4H10l2 3.4L14 4h2.8L12 12.2 7.2 4Z"/>
    </template>
    <template v-else-if="name === 'python'">
      <path fill="#3776AB" d="M12.2 2c-4.4 0-4.1 1.9-4.1 1.9V6h4.2v1H6.4S2 6.5 2 12c0 5.5 3.8 5.3 3.8 5.3h2.3v-3.2s-.1-3.8 3.8-3.8h6.3s3.5.1 3.5-3.3V5.4S22.2 2 17.8 2h-5.6Zm-2.3 2.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/>
      <path fill="#FFD43B" d="M11.8 22c4.4 0 4.1-1.9 4.1-1.9V18h-4.2v-1h5.9s4.4.5 4.4-5-3.8-5.3-3.8-5.3h-2.3v3.2s.1 3.8-3.8 3.8H5.8S2.3 13.6 2.3 17V18.6S1.8 22 6.2 22h5.6Zm2.3-2.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/>
    </template>
    <template v-else-if="name === 'database'">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3.5" stroke="currentColor" stroke-width="1.8"/>
      <path d="M4.5 5.5v4c0 2 3.4 3.5 7.5 3.5s7.5-1.5 7.5-3.5v-4M4.5 9.5v4c0 2 3.4 3.5 7.5 3.5s7.5-1.5 7.5-3.5v-4M4.5 13.5v4c0 2 3.4 3.5 7.5 3.5s7.5-1.5 7.5-3.5v-4" stroke="currentColor" stroke-width="1.8" fill="none"/>
    </template>
    <template v-else-if="name === 'volume-off'">
      <path d="M5 10h3l4-3.5v11L8 14H5v-4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="m16 10 5 5m0-5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </template>
  </svg>
</template>
