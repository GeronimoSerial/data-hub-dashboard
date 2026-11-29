import styles from './page.module.css'

/**
 * Looping hero scene, CSS keyframes only (12s cycle):
 * connected → the exam travels down; offline → answers queue in the school
 * outbox; reconnected → results travel up and Central's charts grow.
 * With reduced motion every element keeps its base (static) state.
 */
export function EscenaSincronizacion() {
  const dispositivos = [
    { x: 140, y: 322, dx: 96, dy: 24 },
    { x: 140, y: 372, dx: 96, dy: -24 },
    { x: 350, y: 322, dx: -96, dy: 24 },
    { x: 350, y: 372, dx: -96, dy: -24 },
  ]
  return (
    <figure className={styles.escena}>
      <svg viewBox="0 0 520 440" role="img" aria-labelledby="escena-titulo" aria-describedby="escena-desc">
        <title id="escena-titulo">Cómo viaja una evaluación</title>
        <desc id="escena-desc">Central envía el examen a la escuela. Sin internet, la escuela sigue evaluando y guarda las respuestas. Al volver la conexión, los resultados viajan a Central y se convierten en estadísticas.</desc>

        {/* Central */}
        <rect x="140" y="16" width="240" height="108" rx="6" className={styles.caja} />
        <text x="162" y="52" className={styles.escenaTitulo}>CENTRAL</text>
        <text x="162" y="72" className={styles.escenaTexto}>Ministerio · nube</text>
        <text x="162" y="104" className={styles.escenaMicro}>Exámenes y estadísticas</text>
        {[0, 1, 2, 3].map(i => (
          <rect key={i} x={300 + i * 16} y={56} width="10" height="50" className={i % 2 ? `${styles.barra} ${styles.barraAlt}` : styles.barra} style={{ animationDelay: `${i * 0.18}s` }} />
        ))}

        {/* Link between Central and the school */}
        <line x1="260" y1="124" x2="260" y2="222" className={styles.enlace} />
        <line x1="260" y1="124" x2="260" y2="222" className={styles.enlaceCortado} />
        <g className={styles.corte}><line x1="250" y1="164" x2="270" y2="184" /><line x1="270" y1="164" x2="250" y2="184" /></g>
        <rect x="253" y="128" width="14" height="14" className={styles.paqueteExamen} />
        {[0, 1, 2].map(i => (
          <rect key={i} x="254" y="204" width="12" height="12" className={styles.paqueteResultado} style={{ animationDelay: `${i * 0.45}s` }} />
        ))}

        <g className={`${styles.chip} ${styles.chipOnline}`}><rect x="284" y="160" width="128" height="28" rx="14" /><circle cx="300" cy="174" r="5" /><text x="312" y="179">Con internet</text></g>
        <g className={`${styles.chip} ${styles.chipOffline}`}><rect x="284" y="160" width="128" height="28" rx="14" /><circle cx="300" cy="174" r="5" /><text x="312" y="179">Sin internet</text></g>
        <g className={`${styles.chip} ${styles.chipSync}`}><rect x="284" y="160" width="140" height="28" rx="14" /><circle cx="300" cy="174" r="5" /><text x="312" y="179">Enviando resultados</text></g>

        {/* School */}
        <polygon points="110,262 260,222 410,262" className={styles.techo} />
        <rect x="120" y="262" width="280" height="160" className={styles.caja} />
        <text x="140" y="292" className={styles.escenaTitulo}>ESCUELA</text>
        <text x="140" y="310" className={styles.escenaTexto}>Nodo local · red del aula</text>
        {dispositivos.map((d, i) => (
          <g key={i}>
            <line x1={d.x + 15} y1={d.y + 11} x2={d.x + 15 + d.dx} y2={d.y + 11 + d.dy} className={styles.redLocal} />
            <rect x={d.x} y={d.y} width="30" height="22" rx="3" className={styles.dispositivo} />
            <circle cx={d.x + 15} cy={d.y + 11} r="4" className={styles.respuesta}
              style={{ '--dx': `${d.dx}px`, '--dy': `${d.dy}px`, animationDelay: `${i * 0.35}s` } as React.CSSProperties} />
          </g>
        ))}
        <rect x="226" y="346" width="68" height="44" rx="3" className={styles.pc} />
        <text x="260" y="374" textAnchor="middle" className={styles.pcTexto}>PC</text>
        {[0, 1, 2].map(i => (
          <rect key={i} x={234 + i * 18} y="398" width="14" height="10" className={styles.bandeja} style={{ animationDelay: `${i * 0.9}s` }} />
        ))}
        <text x="260" y="336" textAnchor="middle" className={styles.escenaMicro}>Bandeja de salida</text>
      </svg>
      <figcaption>La escuela evalúa aunque no haya internet. Cuando vuelve la conexión, los resultados viajan solos a Central.</figcaption>
    </figure>
  )
}
