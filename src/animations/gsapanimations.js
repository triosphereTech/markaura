import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Sync GSAP ScrollTrigger with Lenis smooth scroll
 * @param {object} lenis - Lenis instance
 */
export function syncLenisWithGSAP(lenis) {
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)
}

/**
 * Fade up reveal — standard section entrance
 * @param {string|Element} target - CSS selector or DOM element
 * @param {object} opts - overrides
 */
export function revealUp(target, opts = {}) {
  const defaults = {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    stagger: 0,
    delay: 0,
    scrollTrigger: null,
  }
  const config = { ...defaults, ...opts }

  const tl = gsap.fromTo(
    target,
    { y: config.y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: config.duration,
      ease: config.ease,
      stagger: config.stagger,
      delay: config.delay,
      scrollTrigger: config.scrollTrigger,
    }
  )
  return tl
}

/**
 * Stagger reveal for lists of elements
 * @param {string|Element[]} targets
 * @param {object} triggerEl - the ScrollTrigger trigger element
 * @param {object} opts
 */
export function staggerReveal(targets, triggerEl, opts = {}) {
  return gsap.fromTo(
    targets,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: opts.duration || 0.9,
      stagger: opts.stagger || 0.12,
      ease: opts.ease || 'power3.out',
      scrollTrigger: {
        trigger: triggerEl,
        start: opts.start || 'top 85%',
        once: true,
        ...opts.scrollTrigger,
      },
    }
  )
}

/**
 * Blur-to-clear reveal
 */
export function blurReveal(target, triggerEl, opts = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, filter: 'blur(12px)', y: 20 },
    {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      duration: opts.duration || 1.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: triggerEl,
        start: opts.start || 'top 80%',
        once: true,
        ...opts.scrollTrigger,
      },
    }
  )
}

/**
 * Scale reveal — for cards, stat numbers
 */
export function scaleReveal(target, triggerEl, opts = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, scale: 0.88 },
    {
      opacity: 1,
      scale: 1,
      duration: opts.duration || 0.85,
      ease: 'back.out(1.4)',
      stagger: opts.stagger || 0.1,
      scrollTrigger: {
        trigger: triggerEl,
        start: opts.start || 'top 85%',
        once: true,
        ...opts.scrollTrigger,
      },
    }
  )
}

/**
 * Parallax scroll effect
 */
export function parallaxReveal(target, opts = {}) {
  return gsap.to(target, {
    yPercent: opts.yPercent || -20,
    ease: 'none',
    scrollTrigger: {
      trigger: opts.trigger || target,
      start: 'top bottom',
      end: 'bottom top',
      scrub: opts.scrub || 1.5,
    },
  })
}

/**
 * Counter animation for stat numbers
 */
export function animateCounter(el, end, suffix = '', duration = 2) {
  const obj = { val: 0 }
  gsap.to(obj, {
    val: end,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = Math.round(obj.val) + suffix
    },
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      once: true,
    },
  })
}

/**
 * Horizontal line draw animation (for process timeline)
 */
export function drawLine(target, triggerEl, opts = {}) {
  return gsap.fromTo(
    target,
    { scaleX: 0, transformOrigin: 'left center' },
    {
      scaleX: 1,
      duration: opts.duration || 1.2,
      ease: 'power3.inOut',
      scrollTrigger: {
        trigger: triggerEl,
        start: opts.start || 'top 80%',
        once: true,
      },
    }
  )
}

export { gsap, ScrollTrigger }