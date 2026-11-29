'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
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

const formato = new Intl.NumberFormat('es-AR')

/** Figure that counts up once it is on screen; the server renders the final value. */
export function Cifra({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true, amount: 0.6 })
  const reducir = useReducedMotion()
  const [mostrado, setMostrado] = useState(valor)

  useEffect(() => {
    if (!visible || reducir || valor === 0) return
    const control = animate(0, valor, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: v => setMostrado(Math.round(v)),
    })
    return () => control.stop()
  }, [visible, reducir, valor])

  return <span ref={ref}>{formato.format(mostrado)}</span>
}
