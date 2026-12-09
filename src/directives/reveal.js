let observer

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.dataset.revealState = 'visible'
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
  }

  return observer
}

export const reveal = {
  mounted(element, { value }) {
    element.dataset.reveal = value || 'up'

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      element.dataset.revealState = 'visible'
      return
    }

    element.dataset.revealState = 'pending'
    window.requestAnimationFrame(() => getObserver().observe(element))
  },
  unmounted(element) {
    observer?.unobserve(element)
  },
}
