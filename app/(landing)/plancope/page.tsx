import type { Metadata } from 'next'
import { MarcaHorizontal } from '@/components/marca'
import { COPE_URL } from '@/miniapps/cope/lib/host'
import { Revelador } from './animaciones'
import { DiagramaSecuencia, GraficoOcultamiento } from './diagrama'
import { EscenaSincronizacion } from './escena'
import styles from './page.module.css'

const DESCRIPCION = 'Plataforma del Ministerio de Educación de Corrientes para crear, distribuir y aplicar evaluaciones en todas las escuelas de la provincia, incluso sin internet.'

export const metadata: Metadata = {
  title: 'Plan Cope · Evaluación provincial',
  description: DESCRIPCION,
  metadataBase: new URL(COPE_URL),
  alternates: { canonical: COPE_URL },
  openGraph: { title: 'Plan Cope', description: DESCRIPCION, url: COPE_URL, locale: 'es_AR', type: 'website' },
}
export const dynamic = 'force-static'

const NECESIDADES = [
  { titulo: 'Medir con un criterio común', texto: 'Un mismo examen, redactado y aprobado por el Ministerio, se aplica igual en toda la provincia. Así los resultados se pueden comparar entre escuelas, departamentos y niveles.', habilita: 'Un diagnóstico provincial comparable y el seguimiento entre operativos.' },
  { titulo: 'Llegar a las escuelas sin conectividad', texto: 'Muchas escuelas tienen internet intermitente o no tienen. Una plataforma solo web dejaría afuera justamente a las que más necesitan ser acompañadas.', habilita: 'Las escuelas rurales participan en igualdad de condiciones, con una PC y una red local.' },
  { titulo: 'Dejar atrás el papel', texto: 'Imprimir, trasladar, corregir y cargar a mano es lento, caro y propenso a errores. Plan Cope califica solo y consolida los datos sin pasos intermedios.', habilita: 'Sin impresión, traslado ni corrección manual.' },
  { titulo: 'Decidir con información a tiempo', texto: 'Los resultados quedan disponibles en tableros por escuela, departamento y provincia, en lugar de llegar meses después en planillas.', habilita: 'Datos consolidados para planificar y priorizar recursos.' },
]

type Lugar = 'central' | 'escuela'
const PASOS: { titulo: string, texto: string, lugar: Lugar, rol: string }[] = [
  { titulo: 'Redacción', texto: 'El equipo técnico arma el examen: opción múltiple, verdadero o falso, imágenes y clave de corrección.', lugar: 'central', rol: 'Equipo técnico-pedagógico' },
  { titulo: 'Revisión y publicación', texto: 'Pasa por borrador, revisión y aprobación. Solo lo publicado llega a las escuelas.', lugar: 'central', rol: 'Equipo técnico-pedagógico' },
  { titulo: 'Distribución', texto: 'Cada escuela descarga los exámenes publicados apenas tiene conexión.', lugar: 'escuela', rol: 'Nodo escolar, automático' },
  { titulo: 'Sesión en el aula', texto: 'Los alumnos se conectan a la PC de la escuela por la red local, con Wi-Fi o cable.', lugar: 'escuela', rol: 'Operadores escolares y alumnos' },
  { titulo: 'Guardado de respuestas', texto: 'Cada respuesta se guarda al instante. Si se corta la luz o se cierra una pestaña, el intento se recupera.', lugar: 'escuela', rol: 'Nodo escolar' },
  { titulo: 'Envío y calificación', texto: 'Con conexión, los resultados viajan a Central y se califican automáticamente.', lugar: 'central', rol: 'Central, automático' },
  { titulo: 'Estadísticas', texto: 'Tableros por escuela, departamento y provincia, y sesiones en curso en vivo.', lugar: 'central', rol: 'Autoridades, supervisores y directivos' },
]

const PRIVACIDAD = [
  { titulo: 'Sin DNI legible en la escuela', texto: 'La búsqueda de alumnos por documento usa un código cifrado. El número no queda guardado a la vista.' },
  { titulo: 'Datos personales fuera de la sincronización', texto: 'Central rechaza cualquier envío que incluya documentos o datos de identificación.' },
  { titulo: 'Cada cuenta ve lo suyo', texto: 'Supervisores y directivos acceden solo a las escuelas o zonas que les corresponden.' },
  { titulo: 'Equipos revocables', texto: 'Si una PC escolar se pierde, se la da de baja desde Central y se borran sus padrones y exámenes. Los resultados pendientes se conservan hasta entregarlos.' },
  { titulo: 'Actualizaciones verificadas', texto: 'Cada actualización del nodo escolar se valida antes de instalarse y espera a que termine cualquier examen en curso.' },
]

function Titulo({ id, children }: { id: string, children: React.ReactNode }) {
  return (
    <div className={styles.titulo} data-revelar>
      <h2 id={id}>{children}</h2>
    </div>
  )
}

export default function PlanCopePage() {
  return (
    <Revelador>
      <a className={styles.skip} href="#contenido">Ir al contenido</a>
      <header className={styles.header}>
        <div className={styles.cinta} aria-hidden="true"><span /><span /><span /><span /><span /></div>
        <div className={styles.headerInner}>
          <MarcaHorizontal className={styles.brand} />
          <p className={styles.producto}><strong>PLAN COPE</strong><span>Evaluación provincial</span></p>
        </div>
        <nav className={styles.nav} aria-label="Secciones">
          <a href="#por-que">Por qué existe</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#en-el-aula">En el aula</a>
          <a href="#privacidad">Privacidad</a>
        </nav>
      </header>

      <main id="contenido">
        <section className={styles.hero} aria-labelledby="titulo">
          <div className={styles.heroCopy}>
            <h1 id="titulo">Evaluación provincial <em>de los aprendizajes</em></h1>
            <p className={styles.intro}>Un mismo instrumento, aplicado en todas las escuelas de Corrientes, con o sin conexión a internet. Los resultados se convierten en información para la gestión educativa.</p>
            <a className={styles.primary} href="#como-funciona">Ver el recorrido de una evaluación <span aria-hidden="true">↓</span></a>
          </div>
          <EscenaSincronizacion />
        </section>

        <section className={styles.seccion} id="por-que" aria-labelledby="proposito">
          <Titulo id="proposito">Por qué existe</Titulo>
          <p className={styles.lede} data-revelar>El padrón cargado reúne <strong>227.598 alumnos</strong> de <strong>1.440 escuelas</strong>, en 13.429 secciones y divisiones. El Ministerio necesita evaluarlos con el mismo instrumento y en las mismas condiciones, aunque muchas de esas escuelas tengan internet intermitente o no lo tengan.</p>
          <div className={styles.necesidades}>
            {NECESIDADES.map((n, i) => (
              <article key={n.titulo} className={styles.necesidad} data-revelar style={{ '--orden': i } as React.CSSProperties}>
                <h3>{n.titulo}</h3>
                <p>{n.texto}</p>
                <p className={styles.habilita}>{n.habilita}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.seccion} id="como-funciona" aria-labelledby="como-funciona-titulo">
          <Titulo id="como-funciona-titulo">Cómo funciona</Titulo>
          <p className={styles.lede} data-revelar>El trabajo se reparte en dos lugares. En <strong>Central</strong>, el Ministerio prepara los exámenes y lee los resultados. En cada <strong>escuela</strong>, una aplicación los aplica a través de la red del aula, sin necesitar internet.</p>
          <DiagramaSecuencia />
          <ol className={styles.pasos}>
            {PASOS.map((p, i) => (
              <li key={p.titulo} data-revelar style={{ '--orden': i % 4 } as React.CSSProperties}>
                <span className={p.lugar === 'central' ? styles.pasoCentral : styles.pasoEscuela} aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{p.titulo}</h3>
                  <p className={styles.pasoRol}>{p.rol}</p>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.seccion} id="en-el-aula" aria-labelledby="aula-titulo">
          <Titulo id="aula-titulo">En el aula</Titulo>
          <div className={styles.muestra} data-revelar>
            <div className={styles.muestraTexto}>
              <h3>La escuela abre la sesión</h3>
              <p>Desde la PC de la escuela, el operador elige el examen, la sección y el turno, y abre la sesión. Ve en todo momento cuántos alumnos entregaron y qué resultados quedan por enviar.</p>
            </div>
            <figure className={styles.pantalla}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cope/consola-escuela.png" width={1440} height={900} loading="lazy" decoding="async" alt="Consola del nodo escolar con dos sesiones abiertas, entregas por sección y resultados pendientes de envío." />
              <figcaption>Consola de la escuela. Datos de demostración.</figcaption>
            </figure>
          </div>
          <div className={`${styles.muestra} ${styles.muestraInvertida}`} data-revelar>
            <div className={styles.muestraTexto}>
              <h3>El alumno responde</h3>
              <p>Cada alumno abre el examen desde una computadora, una tablet o un celular. Ve qué preguntas respondió y cuáles le faltan, y puede guardar antes de enviar. Si se corta la luz, retoma donde estaba.</p>
            </div>
            <div className={styles.pantallas}>
              <figure className={styles.pantalla}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/cope/examen-alumno.png" width={1440} height={900} loading="lazy" decoding="async" alt="Examen de prueba en pantalla de computadora, con el índice de preguntas respondidas y pendientes." />
              </figure>
              <figure className={styles.telefono}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/cope/examen-movil.png" width={390} height={844} loading="lazy" decoding="async" alt="El mismo examen en un celular." />
              </figure>
            </div>
          </div>
        </section>

        <section className={styles.privacidad} id="privacidad" aria-labelledby="privacidad-titulo">
          <div className={styles.privacidadInner}>
            <Titulo id="privacidad-titulo">Privacidad de los alumnos</Titulo>
            <div className={styles.privacidadIntro}>
              <p className={styles.lede} data-revelar>Plan Cope trabaja con datos de niñas, niños y adolescentes. Ningún tablero muestra un resultado calculado sobre menos de 5 alumnos, para que nadie pueda ser identificado.</p>
              <GraficoOcultamiento />
            </div>
            <ul className={styles.privacidadLista}>
              {PRIVACIDAD.map((p, i) => (
                <li key={p.titulo} data-revelar style={{ '--orden': i % 3 } as React.CSSProperties}>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.seccion} aria-labelledby="estadisticas-titulo">
          <div className={styles.muestra} data-revelar>
            <div className={styles.muestraTexto}>
              <Titulo id="estadisticas-titulo">Estadísticas</Titulo>
              <p>Los resultados se califican solos y alimentan tableros por escuela, departamento y provincia. Cada usuario filtra por escuela, año, grado, sección y examen, y puede compartir resultados agregados con un enlace.</p>
            </div>
            <figure className={`${styles.telefono} ${styles.telefonoSolo}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cope/estadisticas-movil.png" width={390} height={844} loading="lazy" decoding="async" alt="Pantalla de estadísticas en un celular, con filtros por escuela, año lectivo, grado, sección y examen." />
            </figure>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.cinta} aria-hidden="true"><span /><span /><span /><span /><span /></div>
        <div className={styles.footerInner}>
          <span>Plan Cope es una plataforma del<br />Ministerio de Educación de la Provincia de Corrientes</span>
          <a href="#titulo">Volver al inicio ↑</a>
        </div>
      </footer>
    </Revelador>
  )
}
