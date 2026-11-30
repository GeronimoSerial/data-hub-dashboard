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
  it('names the program institutionally and states it works without internet', () => {
    render(<PlanCopePage />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Evaluación provincial de los aprendizajes')
    expect(screen.getByText(/con o sin conexión a internet/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Cómo viaja una evaluación' })).toBeInTheDocument()
  })

  it('states the loaded-roster figures as prose, without a stats strip above the fold', () => {
    render(<PlanCopePage />)
    const lede = screen.getByText(/El padrón cargado reúne/)
    expect(lede).toHaveTextContent('227.598 alumnos de 1.440 escuelas, en 13.429 secciones y divisiones')
    expect(screen.queryByLabelText('El sistema en números')).toBeNull()
  })

  it('drops the eyebrow line above the headline', () => {
    render(<PlanCopePage />)
    expect(screen.queryByText('Plan Cope · Ministerio de Educación de Corrientes')).toBeNull()
  })

  it('walks the seven steps between Central and the school in order', () => {
    render(<PlanCopePage />)
    const pasos = screen.getAllByRole('heading', { level: 3 }).map(h => h.textContent)
    const esperado = ['Redacción', 'Revisión y publicación', 'Distribución', 'Sesión en el aula', 'Guardado de respuestas', 'Envío y calificación', 'Estadísticas']
    expect(pasos.filter(p => esperado.includes(p ?? ''))).toEqual(esperado)
  })

  it('explains the cycle with a sequence diagram and the privacy rule with an illustrative chart', () => {
    render(<PlanCopePage />)
    expect(screen.getAllByRole('img', { name: 'Recorrido de una evaluación entre Central y la escuela' })).toHaveLength(2)
    expect(screen.getByRole('img', { name: /Resultado promedio por sección, ejemplo ilustrativo/ })).toBeInTheDocument()
    expect(screen.getByText(/la sección C no muestra su resultado/)).toBeInTheDocument()
  })

  it('keeps the hero plus five titled sections, without section numbers', () => {
    render(<PlanCopePage />)
    const titulos = screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent)
    expect(titulos).toEqual(['Por qué existe', 'Cómo funciona', 'En el aula', 'Privacidad de los alumnos', 'Estadísticas'])
    expect(screen.queryByText(/^0\d$/)).toBeNull()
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
