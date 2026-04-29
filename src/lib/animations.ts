import gsap from 'gsap'

// GSAP config for centralized timeline management and matchMedia queries

export const initGSAP = () => {
  // Ensure GSAP plugins are registered if using ScrollTrigger, etc.
  // if (typeof window !== 'undefined') {
  //   gsap.registerPlugin(ScrollTrigger);
  // }
}

export const animations = {
  hero: {
    titleScreen: () => {
      return gsap.timeline()
        .fromTo('.hero-title-word', 
          { y: 100, opacity: 0, rotateZ: 5 }, 
          { y: 0, opacity: 1, rotateZ: 0, duration: 1.2, stagger: 0.05, ease: 'power4.out' }
        )
        .fromTo('.hero-subtitle', 
          { opacity: 0, y: 20 }, 
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 
          "-=0.5"
        )
    }
  },
  
  pageTransition: {
    enter: (node: Element) => {
      gsap.fromTo(node,
        { opacity: 0, filter: 'blur(10px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out' }
      )
    },
    exit: (node: Element) => {
      gsap.to(node,
        { opacity: 0, filter: 'blur(10px)', duration: 0.4, ease: 'power2.inOut' }
      )
    }
  }
}
