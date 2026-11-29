// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import PlanCopePage, { metadata } from './page'

// jsdom has no IntersectionObserver; nothing ever intersects, so the server-rendered final state stays.
beforeAll(() => {
  globalThis.IntersectionObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return [] }
  } as unknown as typeof IntersectionObserver
})
afterEach(cleanup)

describe('Plan Cope landing', () => {
  it('states what Plan Cope is and works without internet', () => {
    render(<PlanCopePage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Evaluar a toda la provincia, con o sin internet.')
    expect(screen.getByRole('img', { name: 'Cómo viaja una evaluación' })).toBeInTheDocument()
  })

  it('shows the roster figures with their loaded-roster qualifier, rendered final on the server', () => {
    render(<PlanCopePage />)
    for (const [valor, etiqueta] of [['1.440', 'escuelas con padrón cargado'], ['13.429', 'secciones y divisiones'], ['227.598', 'alumnos en el padrón nominal']]) {
      expect(screen.getByText(etiqueta).previousElementSibling).toHaveTextContent(valor)
    }
  })

  it('walks the seven steps between Central and the school in order', () => {
    render(<PlanCopePage />)
    const pasos = screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    const esperado = ['Redacción', 'Revisión y publicación', 'Distribución', 'Sesión en el aula', 'Respuestas a salvo', 'Envío y calificación', 'Estadísticas']
    expect(pasos.filter(p => esperado.includes(p ?? ''))).toEqual(esperado)
  })

  it('shows real product screenshots with descriptive alt text', () => {
    render(<PlanCopePage />)
    expect(screen.getByAltText(/Consola del nodo escolar/)).toHaveAttribute('src', '/cope/consola-escuela.png')
    expect(screen.getByAltText(/Examen de prueba/)).toHaveAttribute('src', '/cope/examen-alumno.png')
    expect(screen.getByAltText(/estadísticas en un celular/)).toHaveAttribute('src', '/cope/estadisticas-movil.png')
  })

  it('is informational only: every link stays on the page', () => {
    render(<PlanCopePage />)
    for (const link of screen.getAllByRole('link')) expect(link.getAttribute('href')).toMatch(/^#/)
    expect(screen.queryByRole('link', { name: /ingresar|descargar|login/i })).toBeNull()
  })

  it('declares the public cope host as canonical', () => {
    expect(metadata.alternates?.canonical).toBe('https://cope.sistemas.mec.gob.ar')
  })
})
