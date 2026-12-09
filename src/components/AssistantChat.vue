<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { profile, projects, services, tools, experience } from '@/data/portfolio'
import IconGlyph from '@/components/ui/IconGlyph.vue'

const router = useRouter()
const open = ref(false), teaser = ref(false), query = ref(''), typing = ref(false)
const chime = ref(true), speak = ref(false), listening = ref(false), size = ref(0)
const flow = ref(null) // active inquiry: { step, data }
const scroller = ref(null), inputEl = ref(null), launchEl = ref(null)
const canVoice = typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition)
const ENDPOINT = import.meta.env.VITE_INQUIRY_ENDPOINT // optional: Formspree / any JSON endpoint

const MAIN = ['Show me his projects', 'What can Kent build?', 'Tech stack', 'Is he available?']
const INQ = { label: 'Send an inquiry', start: true }
const mailAct = { label: 'Email Kent', mail: `mailto:${profile.email}` }
const messages = ref([{ role: 'assistant', text: `Hi, I’m Kumedasai ☕ Kent’s assistant.\nI can answer questions about his work, or take your project inquiry and get it to him. What do you need?`, actions: [INQ], chips: MAIN }])

const intents = [
  { k: /^(hi|hello|hey|yo|kumusta|good (morning|afternoon|evening))\b/, r: () => ({ text: 'Hello! Ask me anything about Kent’s work, or tap “Send an inquiry” if you have a project in mind.', actions: [INQ], chips: MAIN }) },
  { k: /thank|salamat|awesome|great job/, r: () => ({ text: 'Happy to help! Anything else you’d like to know?', chips: ['Send an inquiry', 'Show me his projects'] }) },
  { k: /inquir|quote|proposal|hire|work with|start a project|need (a|an|someone)|build me|talk to|leave a message|message kent/, start: true },
  { k: /price|cost|rate|budget|how much|fee|charge/, r: () => ({ text: 'Pricing depends on scope, so Kent quotes per project. Tell me what you need and he’ll reply with a plan and estimate.', actions: [INQ], chips: ['What can Kent build?'] }) },
  { k: /how long|timeline|deadline|turnaround|duration|how fast/, r: () => ({ text: 'Timelines depend on the size of the system. Share your deadline in an inquiry and Kent will tell you what’s realistic.', actions: [INQ] }) },
  { k: /project|digiport|sample|demo|case study|capstone|portfolio/, r: () => { const p = projects[0]; return { text: `${p.title}: a ${p.type.toLowerCase()} for ${p.client}.\n${p.summary}\nStack: ${p.stack.join(', ')}.`, actions: [{ label: 'Open Projects', to: '/projects' }, { label: 'Live demo', href: p.liveUrl }], chips: ['What can Kent build?', 'Send an inquiry'] } } },
  { k: /service|offer|do for|what can|help with|build|develop|website|system|api|database/, r: () => ({ text: `Kent can help with:\n${services.map((s) => `• ${s.title}: ${s.eyebrow}`).join('\n')}\nHis strongest fit is practical, database-driven systems built around a real workflow.`, actions: [{ label: 'See services', to: '/services' }, INQ] }) },
  { k: /stack|tech|language|framework|tool|vue|django|postgres|python/, r: () => ({ text: `Core stack: ${tools.map((t) => t.label).join(', ')}. Day to day: Vue 3, Django/FastAPI/Laravel, PostgreSQL, Tailwind CSS.`, actions: [{ label: 'About Kent', to: '/about' }], chips: ['Show me his projects'] }) },
  { k: /available|availability|open to|freelance|full.?time|opportunit/, r: () => ({ text: 'Yes. Kent is open to opportunities and project inquiries. The fastest way in is a short inquiry here, or email.', actions: [INQ, mailAct] }) },
  { k: /contact|email|reach|social|github|facebook|instagram|phone/, r: () => ({ text: `Email is the clearest option: ${profile.email}. GitHub, Facebook and Instagram are in the sidebar too.`, actions: [mailAct, { label: 'Copy email', copy: profile.email }, { label: 'Contact page', to: '/contact' }] }) },
  { k: /where|location|based|iligan|timezone|country/, r: () => ({ text: `Kent is based in ${profile.location}.`, actions: [INQ] }) },
  { k: /experience|intern|ojt|hospital|manticao|background/, r: () => ({ text: experience.map((e) => `${e.title}, ${e.org} (${e.period}): ${e.detail}`).join('\n\n'), actions: [{ label: 'About Kent', to: '/about' }] }) },
  { k: /educat|school|degree|bsit|universit|msu|graduate/, r: () => ({ text: 'Kent holds a BSIT with a major in Database Systems from Mindanao State University at Naawan (2026).', actions: [{ label: 'About Kent', to: '/about' }] }) },
]

const steps = [
  { key: 'name', ask: () => 'Let’s get your message to Kent. What’s your name?', ph: 'Your name' },
  { key: 'email', ask: (d) => `Nice to meet you, ${d.name}. What email should Kent reply to?`, ph: 'you@example.com', mode: 'email', check: (v) => /^\S+@\S+\.\S+$/.test(v), err: 'That email doesn’t look right. Could you check it?' },
  { key: 'type', ask: () => 'What do you need help with?', chips: [...services.map((s) => s.title), 'Not sure yet'], ph: 'Or describe it' },
  { key: 'when', ask: () => 'When do you need it?', chips: ['As soon as possible', 'Within 1–2 months', 'Just exploring'], ph: 'Timeline' },
  { key: 'details', ask: () => 'Last one. Tell Kent about it: the problem, who will use it, anything he should know.', ph: 'Describe your project' },
]

const placeholder = () => (flow.value ? steps[flow.value.step].ph : 'Ask about Kent’s work…')
const summaryOf = (d) => `Inquiry for Kent\nName: ${d.name}\nEmail: ${d.email}\nNeeds: ${d.type}\nTimeline: ${d.when}\nDetails: ${d.details}`

function say(msg) {
  typing.value = true
  return new Promise((res) => setTimeout(async () => {
    typing.value = false
    messages.value.push({ role: 'assistant', ...msg })
    scrollDown()
    if (chime.value) ping()
    if (speak.value && 'speechSynthesis' in window) { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(msg.text)) }
    res()
  }, 380))
}

function askStep() {
  const s = steps[flow.value.step]
  return say({ text: s.ask(flow.value.data), chips: s.chips, actions: [{ label: 'Cancel inquiry', cancel: true }] })
}
function beginInquiry() { flow.value = { step: 0, data: {} }; return askStep() }

async function finishInquiry() {
  const d = flow.value.data
  flow.value = null
  await say({
    text: `Thanks, ${d.name}! Here’s what I have:\n\n${summaryOf(d)}\n\n${ENDPOINT ? 'Tap send and it goes straight to Kent.' : 'Tap send to open your email app with this already filled in.'}`,
    actions: [{ label: 'Send to Kent', send: d }, { label: 'Copy summary', copy: summaryOf(d) }, { label: 'Start over', start: true }],
  })
}

async function handleFlow(text) {
  const s = steps[flow.value.step]
  if (s.check && !s.check(text)) return say({ text: s.err, actions: [{ label: 'Cancel inquiry', cancel: true }] })
  flow.value.data[s.key] = text
  flow.value.step++
  return flow.value.step >= steps.length ? finishInquiry() : askStep()
}

async function send(text = query.value) {
  const clean = text.trim()
  if (!clean || typing.value) return
  messages.value.push({ role: 'user', text: clean })
  query.value = ''
  scrollDown()
  if (flow.value) return handleFlow(clean)
  const hit = intents.find((i) => i.k.test(clean.toLowerCase()))
  if (hit?.start) return beginInquiry()
  if (hit) return say(hit.r())
  if (/^send an inquiry$/i.test(clean)) return beginInquiry()
  return say({ text: 'I’m not sure about that one, but I can point you the right way. Try a topic below, or leave Kent a message and he’ll answer personally.', actions: [INQ, mailAct], chips: MAIN })
}

async function act(a) {
  if (a.to) { router.push(a.to); if (window.innerWidth < 721) open.value = false }
  else if (a.href) window.open(a.href, '_blank', 'noopener')
  else if (a.mail) window.location.href = a.mail
  else if (a.copy) { try { await navigator.clipboard.writeText(a.copy) } catch { /* clipboard may be blocked */ } messages.value.push({ role: 'assistant', text: 'Copied to your clipboard.' }); scrollDown() }
  else if (a.start) beginInquiry()
  else if (a.cancel) { flow.value = null; say({ text: 'No problem, inquiry cancelled. What else can I help with?', chips: MAIN }) }
  else if (a.send) sendInquiry(a.send)
}

async function sendInquiry(d) {
  const mail = () => { window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Project inquiry from ${d.name}`)}&body=${encodeURIComponent(summaryOf(d))}` }
  if (ENDPOINT) {
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })
      if (r.ok) return say({ text: `Sent! Kent will reply to ${d.email}. Thanks for reaching out.`, chips: ['Show me his projects'] })
    } catch { /* fall through to email */ }
  }
  mail()
  say({ text: 'I opened your email app with the message ready. Just press send. If nothing opened, use “Copy summary” and email it to ' + profile.email + '.' })
}

function listen() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!R || listening.value) return
  const r = new R(); r.lang = 'en-US'; listening.value = true
  r.onresult = (e) => { query.value = e.results[0][0].transcript }
  r.onend = () => { listening.value = false; inputEl.value?.focus() }
  r.onerror = () => { listening.value = false }
  r.start()
}

function ping() {
  const C = window.AudioContext || window.webkitAudioContext
  if (!C) return
  try {
    const c = new C(), g = c.createGain(), o = c.createOscillator()
    g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(0.05, c.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.3)
    o.frequency.setValueAtTime(620, c.currentTime); o.frequency.setValueAtTime(820, c.currentTime + 0.13)
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.3); setTimeout(() => c.close?.(), 450)
  } catch { /* sound is optional */ }
}

async function scrollDown() { await nextTick(); if (scroller.value) scroller.value.scrollTop = scroller.value.scrollHeight }
async function openPanel() { open.value = true; teaser.value = false; await nextTick(); inputEl.value?.focus(); scrollDown() }
async function closePanel() { open.value = false; speechSynthesis?.cancel?.(); await nextTick(); launchEl.value?.focus() }
const onKey = (e) => { if (e.key === 'Escape' && open.value) closePanel() }
let t1, t2
onMounted(() => {
  window.addEventListener('keydown', onKey)
  t1 = setTimeout(() => { if (!open.value) teaser.value = true }, 4500)
  t2 = setTimeout(() => { teaser.value = false }, 14000)
})
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); clearTimeout(t1); clearTimeout(t2) })
</script>

<template>
  <div class="kc">
    <Transition name="kc-pop">
      <section v-if="open" :class="['kc__panel', `kc__panel--s${size}`]" role="dialog" aria-label="Kumedasai, portfolio assistant">
        <header class="kc__head">
          <span class="kc__avatar" aria-hidden="true">☕<i></i></span>
          <div><strong>Kumedasai</strong><small>Online · ask or send an inquiry</small></div>
          <button class="kc__close" type="button" @click="closePanel" aria-label="Close assistant">×</button>
        </header>

        <div class="kc__tools" role="group" aria-label="Accessibility options">
          <button type="button" :aria-pressed="size > 0" @click="size = (size + 1) % 3" :aria-label="`Text size, currently ${['normal', 'large', 'extra large'][size]}. Press to change`"><b>Aa</b> Text size</button>
          <button type="button" :aria-pressed="speak" @click="speak = !speak; if (!speak) speechSynthesis?.cancel?.()"><IconGlyph :name="speak ? 'volume' : 'volume-off'" :size="14" /> Read aloud</button>
          <button type="button" :aria-pressed="chime" @click="chime = !chime">Chime {{ chime ? 'on' : 'off' }}</button>
        </div>

        <div ref="scroller" class="kc__log" role="log" aria-live="polite" tabindex="0" aria-label="Conversation">
          <template v-for="(m, i) in messages" :key="i">
            <div :class="['kc__msg', `kc__msg--${m.role}`]">{{ m.text }}</div>
            <div v-if="m.actions?.length && m.role === 'assistant' && (i === messages.length - 1 || !m.actions.every((a) => a.cancel))" class="kc__actions">
              <button v-for="a in m.actions" :key="a.label" type="button" :class="{ 'kc__act--ghost': a.cancel || a.copy }" @click="act(a)">{{ a.label }}<span v-if="a.to || a.href || a.send || a.start" aria-hidden="true"> ↗</span></button>
            </div>
            <div v-if="m.chips?.length && i === messages.length - 1 && !typing" class="kc__chips">
              <button v-for="c in m.chips" :key="c" type="button" @click="send(c)">{{ c }}</button>
            </div>
          </template>
          <div v-if="typing" class="kc__msg kc__msg--assistant kc__typing" role="status" aria-label="Kumedasai is typing"><i></i><i></i><i></i></div>
        </div>

        <div v-if="flow" class="kc__step" aria-hidden="true"><i v-for="(s, n) in steps" :key="s.key" :class="{ on: n <= flow.step }"></i></div>
        <form class="kc__form" @submit.prevent="send()">
          <input ref="inputEl" v-model="query" :type="flow && steps[flow.step].mode === 'email' ? 'email' : 'text'" :disabled="typing" :placeholder="placeholder()" :aria-label="flow ? `Inquiry: ${steps[flow.step].ph}` : 'Ask a question'" autocomplete="off" />
          <button v-if="canVoice" type="button" :class="['kc__mic', { on: listening }]" @click="listen" :aria-label="listening ? 'Listening…' : 'Speak your message'">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>
          </button>
          <button type="submit" class="kc__send" :disabled="typing" aria-label="Send">↑</button>
        </form>
        <p class="kc__note">Answers come from Kent’s portfolio. For anything else, send an inquiry.</p>
      </section>
    </Transition>

    <Transition name="kc-pop"><p v-if="teaser && !open" class="kc__teaser">How can I help? <button type="button" @click="teaser = false" aria-label="Dismiss">×</button></p></Transition>
    <button v-if="!open" ref="launchEl" class="kc__launch" type="button" @click="openPanel" aria-label="Open Kumedasai assistant"><span>☕</span><i></i></button>
  </div>
</template>
