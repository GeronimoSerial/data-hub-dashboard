import type { CSSProperties } from 'react'
import styles from './page.module.css'

/**
 * Conceptual sequence diagram of one evaluation cycle (no real figures).
 * Two lifelines (Central and the school) share one time axis; the outbox chart
 * underneath uses the same axis so the offline window lines up across both.
 * Elements with `.d` appear in `--i` order once the figure is revealed.
 */

const orden = (i: number) => ({ '--i': i }) as CSSProperties

/** Step path of pending results in the school outbox, in unit time and height. */
const COLA: [number, number][] = [
  [0, 0], [0.36, 0], [0.36, 1 / 6], [0.4, 1 / 6], [0.4, 2 / 6], [0.45, 2 / 6], [0.45, 3 / 6], [0.5, 3 / 6], [0.5, 4 / 6],
  [0.55, 4 / 6], [0.55, 5 / 6], [0.6, 5 / 6], [0.6, 1], [0.705, 1], [0.705, 2 / 3], [0.735, 2 / 3], [0.735, 1 / 3],
  [0.765, 1 / 3], [0.765, 0], [1, 0],
]

function trazoCola(x0: number, ancho: number, base: number, alto: number) {
  return COLA.map(([t, h], i) => `${i ? 'L' : 'M'}${(x0 + t * ancho).toFixed(1)} ${(base - h * alto).toFixed(1)}`).join(' ')
}

function Flecha({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" className={styles.puntaFlecha} />
      </marker>
      <pattern id={`${id}-trama`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" className={styles.trama} />
      </pattern>
    </defs>
  )
}

function Actividad({ x, y, ancho = 104, n, titulo, rol, i }: { x: number, y: number, ancho?: number, n: number, titulo: string, rol: string, i: number }) {
  return (
    <g className={styles.d} style={orden(i)}>
      <rect x={x} y={y} width={ancho} height="36" rx="3" className={styles.actividad} />
      <circle cx={x} cy={y} r="11" className={styles.marcador} />
      <text x={x} y={y + 4} textAnchor="middle" className={styles.marcadorTexto}>{n}</text>
      <text x={x + ancho / 2} y={y + 23} textAnchor="middle" className={styles.actividadTexto}>{titulo}</text>
      <text x={x + ancho / 2} y={y + 54} textAnchor="middle" className={styles.rol}>{rol}</text>
    </g>
  )
}

/** Wide layout: time runs left to right. */
function DiagramaHorizontal() {
  const flecha = 'sec-h'
  return (
    <svg viewBox="0 0 1120 480" className={styles.diagramaAncho} role="img" aria-labelledby="sec-h-titulo" aria-describedby="sec-h-desc">
      <title id="sec-h-titulo">Recorrido de una evaluación entre Central y la escuela</title>
      <desc id="sec-h-desc">Central redacta y publica el examen y la escuela lo descarga. Sin internet, la escuela toma el examen y guarda las respuestas mientras los envíos fallan y se reintentan con esperas cada vez más largas. Al volver la conexión los resultados llegan una sola vez, se califican y alimentan las estadísticas. Debajo, los resultados pendientes en la escuela suben durante el corte y se vacían al reconectar.</desc>
      <Flecha id={flecha} />

      {/* Phases */}
      <rect x="470" y="34" width="330" height="430" className={styles.franjaOffline} fill={`url(#${flecha}-trama)`} />
      <text x="160" y="22" className={styles.fase}>Con conexión</text>
      <text x="480" y="22" className={`${styles.fase} ${styles.faseCorte}`}>Sin internet</text>
      <text x="810" y="22" className={styles.fase}>Vuelve la conexión</text>

      {/* Lifelines */}
      <text x="0" y="90" className={styles.carril}>CENTRAL</text>
      <text x="0" y="108" className={styles.carrilSub}>Ministerio · nube</text>
      <line x1="150" y1="98" x2="1110" y2="98" className={styles.vida} />
      <text x="0" y="290" className={styles.carril}>ESCUELA</text>
      <text x="0" y="308" className={styles.carrilSub}>Nodo local · red del aula</text>
      <line x1="150" y1="298" x2="1110" y2="298" className={styles.vida} />

      <Actividad x={168} y={80} n={1} titulo="Redacción" rol="Equipo técnico" i={0} />
      <Actividad x={292} y={80} n={2} titulo="Revisión" rol="Equipo técnico" i={1} />

      <g className={styles.d} style={orden(2)}>
        <line x1="420" y1="118" x2="444" y2="276" className={styles.mensaje} markerEnd={`url(#${flecha})`} pathLength={1} />
        <circle cx="432" cy="197" r="11" className={styles.marcador} />
        <text x="432" y="201" textAnchor="middle" className={styles.marcadorTexto}>3</text>
        <text x="414" y="190" textAnchor="end" className={styles.etiquetaMensaje}>Examen publicado</text>
      </g>

      <Actividad x={490} y={280} n={4} titulo="Sesión" rol="Operador y alumnos" i={3} />
      <Actividad x={640} y={280} n={5} titulo="Guardado" rol="Cada respuesta, al instante" ancho={110} i={4} />

      {/* Failed sync attempts with growing waits */}
      {[[612, 5], [700, 6], [775, 7]].map(([x, i]) => (
        <g key={x} className={styles.d} style={orden(i)}>
          <line x1={x} y1="276" x2={x + 8} y2="196" className={styles.intento} />
          <path d={`M${x + 2} ${184} l12 12 M${x + 14} ${184} l-12 12`} className={styles.fallo} />
        </g>
      ))}
      <text x="612" y="166" className={`${styles.etiquetaMensaje} ${styles.d}`} style={orden(7)}>Reintentos con espera creciente</text>

      <g className={styles.d} style={orden(8)}>
        <line x1="822" y1="276" x2="846" y2="118" className={`${styles.mensaje} ${styles.mensajeResultado}`} markerEnd={`url(#${flecha})`} pathLength={1} />
        <circle cx="834" cy="197" r="11" className={styles.marcador} />
        <text x="834" y="201" textAnchor="middle" className={styles.marcadorTexto}>6</text>
        <text x="852" y="186" className={styles.etiquetaMensaje}>Resultados</text>
        <text x="852" y="204" className={styles.rol}>se cuentan una sola vez</text>
      </g>

      <Actividad x={868} y={80} n={6} titulo="Calificación" rol="Automática" i={9} />
      <Actividad x={990} y={80} n={7} titulo="Estadísticas" rol="Autoridades y supervisión" ancho={110} i={10} />

      {/* Outbox chart, same time axis */}
      <g className={styles.d} style={orden(6)}>
        <text x="0" y="404" className={styles.carrilSub}>Resultados</text>
        <text x="0" y="420" className={styles.carrilSub}>pendientes en</text>
        <text x="0" y="436" className={styles.carrilSub}>la escuela</text>
        <line x1="150" y1="456" x2="1110" y2="456" className={styles.ejeBase} />
        <path d={`${trazoCola(150, 960, 456, 76)} L1110 456 Z`} className={styles.colaArea} />
        <path d={trazoCola(150, 960, 456, 76)} className={styles.colaLinea} pathLength={1} />
        <text x="728" y="370" textAnchor="end" className={styles.rol}>esperan en la PC de la escuela</text>
        <text x="896" y="440" className={styles.rol}>se vacía al reconectar</text>
      </g>
    </svg>
  )
}

/** Narrow layout: time runs top to bottom. */
function DiagramaVertical() {
  const flecha = 'sec-v'
  return (
    <svg viewBox="0 0 360 780" className={styles.diagramaAngosto} role="img" aria-labelledby="sec-v-titulo" aria-describedby="sec-v-desc">
      <title id="sec-v-titulo">Recorrido de una evaluación entre Central y la escuela</title>
      <desc id="sec-v-desc">Central redacta y publica el examen y la escuela lo descarga. Sin internet, la escuela toma el examen y guarda las respuestas mientras los envíos fallan y se reintentan con esperas cada vez más largas. Al volver la conexión los resultados llegan una sola vez, se califican y alimentan las estadísticas.</desc>
      <Flecha id={flecha} />

      <rect x="0" y="262" width="360" height="262" className={styles.franjaOffline} fill={`url(#${flecha}-trama)`} />
      <text x="180" y="284" textAnchor="middle" className={`${styles.fase} ${styles.faseCorte}`}>Sin internet</text>
      <text x="180" y="546" textAnchor="middle" className={styles.fase}>Vuelve la conexión</text>

      <text x="90" y="20" textAnchor="middle" className={styles.carril}>CENTRAL</text>
      <text x="270" y="20" textAnchor="middle" className={styles.carril}>ESCUELA</text>
      <line x1="90" y1="32" x2="90" y2="776" className={styles.vida} />
      <line x1="270" y1="32" x2="270" y2="776" className={styles.vida} />

      <Actividad x={38} y={56} n={1} titulo="Redacción" rol="Equipo técnico" i={0} />
      <Actividad x={38} y={140} n={2} titulo="Revisión" rol="Equipo técnico" i={1} />

      <g className={styles.d} style={orden(2)}>
        <line x1="96" y1="214" x2="262" y2="250" className={styles.mensaje} markerEnd={`url(#${flecha})`} pathLength={1} />
        <text x="180" y="218" textAnchor="middle" className={styles.etiquetaMensaje}>Examen</text>
      </g>

      <Actividad x={218} y={304} n={4} titulo="Sesión" rol="Operador y alumnos" i={3} />
      <Actividad x={218} y={388} n={5} titulo="Guardado" rol="Al instante" i={4} />

      {[[372, 5], [446, 6], [506, 7]].map(([y, i]) => (
        <g key={y} className={styles.d} style={orden(i)}>
          <line x1="212" y1={y} x2="146" y2={y - 10} className={styles.intento} />
          <path d={`M${134} ${y - 16} l12 12 M${146} ${y - 16} l-12 12`} className={styles.fallo} />
        </g>
      ))}
      <text x="140" y="346" textAnchor="middle" className={`${styles.rol} ${styles.d}`} style={orden(7)}>reintentos</text>

      <g className={styles.d} style={orden(8)}>
        <line x1="262" y1="566" x2="98" y2="600" className={`${styles.mensaje} ${styles.mensajeResultado}`} markerEnd={`url(#${flecha})`} pathLength={1} />
        <text x="190" y="572" textAnchor="middle" className={styles.etiquetaMensaje}>Resultados</text>
      </g>

      <Actividad x={38} y={622} n={6} titulo="Calificación" rol="Automática" i={9} />
      <Actividad x={38} y={706} n={7} titulo="Estadísticas" rol="Autoridades" i={10} />
    </svg>
  )
}

/** Outbox chart for the narrow layout, where it cannot share the diagram's axis. */
function ColaAngosta() {
  const flecha = 'cola-v'
  return (
    <svg viewBox="0 0 360 150" className={styles.diagramaAngosto} role="img" aria-labelledby="cola-v-titulo">
      <title id="cola-v-titulo">Los resultados pendientes en la escuela suben durante el corte y se vacían al reconectar</title>
      <Flecha id={flecha} />
      <rect x={(12 + 0.36 * 336).toFixed(1)} y="24" width={(0.345 * 336).toFixed(1)} height="106" className={styles.franjaOffline} fill={`url(#${flecha}-trama)`} />
      <text x="12" y="16" className={styles.carrilSub}>Resultados pendientes en la escuela</text>
      <line x1="12" y1="130" x2="348" y2="130" className={styles.ejeBase} />
      <path d={`${trazoCola(12, 336, 130, 84)} L348 130 Z`} className={styles.colaArea} />
      <path d={trazoCola(12, 336, 130, 84)} className={styles.colaLinea} />
      <text x={(12 + 0.36 * 336).toFixed(1)} y="146" className={styles.rol}>sin internet</text>
    </svg>
  )
}

export function DiagramaSecuencia() {
  return (
    <figure className={styles.diagrama} data-revelar>
      <DiagramaHorizontal />
      <DiagramaVertical />
      <ColaAngosta />
      <figcaption>Esquema conceptual. Los tiempos y cantidades son ilustrativos.</figcaption>
    </figure>
  )
}

const SECCIONES = [
  { nombre: 'A', alumnos: 28, valor: 0.62 },
  { nombre: 'B', alumnos: 31, valor: 0.78 },
  { nombre: 'C', alumnos: 3, valor: null },
  { nombre: 'D', alumnos: 25, valor: 0.55 },
  { nombre: 'E', alumnos: 30, valor: 0.7 },
]

/** Illustrative bar chart: groups under five students show no result. */
export function GraficoOcultamiento() {
  const base = 196
  const alto = 150
  return (
    <figure className={styles.ocultamiento} data-revelar>
      <svg viewBox="0 0 440 250" role="img" aria-labelledby="ocultar-titulo" aria-describedby="ocultar-desc">
        <title id="ocultar-titulo">Resultado promedio por sección, ejemplo ilustrativo</title>
        <desc id="ocultar-desc">Cinco secciones. Cuatro muestran su resultado. La sección C tiene 3 alumnos y su resultado se oculta.</desc>
        <defs>
          <pattern id="ocultar-trama" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" className={styles.tramaClara} />
          </pattern>
        </defs>
        <line x1="0" y1={base} x2="440" y2={base} className={styles.ejeBaseOscuro} />
        {SECCIONES.map((s, i) => {
          const x = 14 + i * 86
          const h = (s.valor ?? 0.5) * alto
          return (
            <g key={s.nombre} className={styles.d} style={orden(i)}>
              {s.valor === null ? (
                <>
                  <rect x={x} y={base - h} width="60" height={h} rx="4" className={styles.barraOculta} fill="url(#ocultar-trama)" />
                  <text x={x + 30} y={base - h - 10} textAnchor="middle" className={styles.etiquetaOculta}>Oculto</text>
                </>
              ) : (
                <path d={`M${x} ${base} V${base - h + 4} q0 -4 4 -4 h52 q4 0 4 4 V${base} Z`} className={styles.barraDato} />
              )}
              <text x={x + 30} y={base + 22} textAnchor="middle" className={styles.ejeTexto}>Sección {s.nombre}</text>
              <text x={x + 30} y={base + 40} textAnchor="middle" className={s.valor === null ? styles.etiquetaOculta : styles.ejeTextoSuave}>{s.alumnos} alumnos</text>
            </g>
          )
        })}
      </svg>
      <figcaption>Ejemplo ilustrativo. Con menos de 5 alumnos, la sección C no muestra su resultado.</figcaption>
    </figure>
  )
}
