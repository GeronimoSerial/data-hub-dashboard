'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import styles from './page.module.css'

/**
 * Scroll container that reveals `[data-revelar]` blocks as they enter the
 * viewport. Content is visible in the server HTML: the hidden starting state
 * only applies once this component has mounted (`data-animar`), so a slow or
 * failed script never leaves the page blank.
 */
export function Revelador({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reducir = useReducedMotion()

  useEffect(() => {
    const raiz = ref.current
    if (!raiz || reducir || typeof IntersectionObserver === 'undefined') return
    const bloques = Array.from(raiz.querySelectorAll<HTMLElement>('[data-revelar]'))
    const observador = new IntersectionObserver((entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue
        entrada.target.setAttribute('data-visible', '')
        observador.unobserve(entrada.target)
      }
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })
    raiz.setAttribute('data-animar', '')
    bloques.forEach(bloque => observador.observe(bloque))
    return () => observador.disconnect()
  }, [reducir])

  return <div ref={ref} className={styles.page}>{children}</div>
}
