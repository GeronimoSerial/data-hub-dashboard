import type { Metadata } from 'next'
import { MarcaHorizontal } from '@/components/marca'
import { COPE_URL } from '@/miniapps/cope/lib/host'
import { Cifra, Revelador } from './animaciones'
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

const CIFRAS = [
  { valor: 1440, etiqueta: 'escuelas con padrón cargado' },
  { valor: 13429, etiqueta: 'secciones y divisiones' },
  { valor: 227598, etiqueta: 'alumnos en el padrón nominal' },
  { valor: 0, etiqueta: 'conexión a internet necesaria durante el examen' },
]

const NECESIDADES = [
  { titulo: 'Medir con un criterio común', texto: 'Un mismo examen, redactado y aprobado por el Ministerio, se aplica igual en toda la provincia. Así los resultados se pueden comparar entre escuelas, departamentos y niveles.' },
  { titulo: 'Llegar a las escuelas sin conectividad', texto: 'Muchas escuelas tienen internet intermitente o no tienen. Una plataforma solo web dejaría afuera justamente a las que más necesitan ser acompañadas.' },
  { titulo: 'Dejar atrás el papel', texto: 'Imprimir, trasladar, corregir y cargar a mano es lento, caro y propenso a errores. Plan Cope califica solo y consolida los datos sin pasos intermedios.' },
  { titulo: 'Decidir con información a tiempo', texto: 'Los resultados quedan disponibles en tableros por escuela, departamento y provincia, en lugar de llegar meses después en planillas.' },
]

type Lugar = 'central' | 'escuela'
const PASOS: { titulo: string, texto: string, lugar: Lugar }[] = [
  { titulo: 'Redacción', texto: 'El equipo técnico arma el examen: opción múltiple, verdadero o falso, imágenes y clave de corrección.', lugar: 'central' },
  { titulo: 'Revisión y publicación', texto: 'Pasa por borrador, revisión y aprobación. Solo lo publicado llega a las escuelas.', lugar: 'central' },
  { titulo: 'Distribución', texto: 'Cada escuela descarga los exámenes publicados apenas tiene conexión.', lugar: 'escuela' },
  { titulo: 'Sesión en el aula', texto: 'Los alumnos se conectan a la PC de la escuela por la red local, con Wi-Fi o cable.', lugar: 'escuela' },
  { titulo: 'Respuestas a salvo', texto: 'Cada respuesta se guarda al instante. Si se corta la luz o se cierra una pestaña, el intento se recupera.', lugar: 'escuela' },
  { titulo: 'Envío y calificación', texto: 'Con conexión, los resultados viajan a Central y se califican automáticamente.', lugar: 'central' },
  { titulo: 'Estadísticas', texto: 'Tableros por escuela, departamento y provincia, y sesiones en curso en vivo.', lugar: 'central' },
]

const PRIVACIDAD = [
  { titulo: 'Sin DNI legible en la escuela', texto: 'La búsqueda de alumnos por documento usa un código cifrado. El número no queda guardado a la vista.' },
  { titulo: 'Datos personales fuera de la sincronización', texto: 'Central rechaza cualquier envío que incluya documentos o datos de identificación.' },
  { titulo: 'Grupos pequeños ocultos', texto: 'Las estadísticas compartidas ocultan todo valor calculado sobre menos de 5 alumnos, para que nadie pueda ser identificado.' },
  { titulo: 'Cada cuenta ve lo suyo', texto: 'Supervisores y directivos acceden solo a las escuelas o zonas que les corresponden.' },
  { titulo: 'Equipos revocables', texto: 'Si una PC escolar se pierde, se la da de baja desde Central y se borran sus padrones y exámenes. Los resultados pendientes se conservan hasta entregarlos.' },
  { titulo: 'Actualizaciones verificadas', texto: 'Cada actualización del nodo escolar se valida antes de instalarse y espera a que termine cualquier examen en curso.' },
]

const ACTORES = [
  { actor: 'Equipo técnico-pedagógico', hace: 'Redacta, revisa y publica los exámenes.', obtiene: 'Un único instrumento, aplicado igual en toda la provincia.' },
  { actor: 'Autoridades y equipos de gestión', hace: 'Consultan tableros provinciales y departamentales.', obtiene: 'Datos consolidados para planificar y priorizar recursos.' },
  { actor: 'Supervisores y directivos', hace: 'Siguen las escuelas a su cargo.', obtiene: 'Un diagnóstico de su institución o zona.' },
  { actor: 'Operadores escolares', hace: 'Docentes, preceptores y referentes TIC abren y acompañan la sesión.', obtiene: 'Una herramienta simple que funciona sin internet.' },
  { actor: 'Alumnos', hace: 'Responden desde un dispositivo conectado a la red del aula.', obtiene: 'Una evaluación estable, sin respuestas perdidas.' },
  { actor: 'Equipo de sistemas', hace: 'Opera nodos, accesos y actualizaciones.', obtiene: 'Control centralizado del estado de cada escuela.' },
]

const IMPACTO = [
  { area: 'Educativo', puntos: ['Diagnóstico provincial comparable sobre más de 227 mil alumnos.', 'Detección de escuelas, secciones y zonas que necesitan acompañamiento.', 'Seguimiento entre operativos con el mismo instrumento.'] },
  { area: 'Equidad territorial', puntos: ['Las escuelas rurales o con mala conectividad participan en igualdad de condiciones.', 'No hace falta laboratorio ni internet: alcanza con una PC y una red local.'] },
  { area: 'Operativo', puntos: ['Sin impresión, traslado ni corrección manual.', 'Calificación automática y consolidación al reconectarse.', 'Monitoreo en vivo de las escuelas que están evaluando.'] },
  { area: 'Institucional', puntos: ['El Ministerio conserva el control de sus datos y su infraestructura.', 'Datos de alumnos protegidos con criterios explícitos de privacidad.', 'Una plataforma reutilizable para futuros operativos y niveles.'] },
]

const ESTADO = [
  ['Central y nodo escolar', 'En producción'],
  ['Activación y revalidación de escuelas', 'Operativo'],
  ['Calificación automática', 'Operativo'],
  ['Estadísticas y enlaces compartidos', 'Operativo'],
  ['Sesiones en vivo', 'Operativo'],
  ['Actualizaciones automáticas', 'Operativo'],
] as const

function Titulo({ id, numero, children }: { id: string, numero: string, children: React.ReactNode }) {
  return (
    <div className={styles.titulo} data-revelar>
      <span className={styles.numero}>{numero}</span>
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
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#en-el-aula">En el aula</a>
          <a href="#privacidad">Privacidad</a>
          <a href="#impacto">Impacto</a>
        </nav>
      </header>

      <main id="contenido">
        <section className={styles.hero} aria-labelledby="titulo">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Plan Cope · Ministerio de Educación de Corrientes</p>
            <h1 id="titulo">Evaluar a toda la provincia, <em>con o sin internet.</em></h1>
            <p className={styles.intro}>Plan Cope es la plataforma provincial para crear, distribuir y aplicar evaluaciones en todas las escuelas de Corrientes, y convertir los resultados en información útil para la gestión educativa.</p>
            <a className={styles.primary} href="#como-funciona">Conocer cómo funciona <span aria-hidden="true">↓</span></a>
          </div>
          <EscenaSincronizacion />
        </section>

        <section className={styles.cifras} aria-label="El sistema en números">
          {CIFRAS.map(c => (
            <div className={styles.cifra} key={c.etiqueta} data-revelar>
              <span className={styles.cifraValor}><Cifra valor={c.valor} /></span>
              <span className={styles.cifraEtiqueta}>{c.etiqueta}</span>
            </div>
          ))}
        </section>

        <section className={styles.seccion} aria-labelledby="proposito">
          <Titulo id="proposito" numero="01">Por qué existe</Titulo>
          <p className={styles.lede} data-revelar>El Ministerio necesita evaluar a todos los alumnos con el mismo instrumento y en las mismas condiciones. Pero una parte importante de las escuelas no puede depender de internet durante una evaluación.</p>
          <div className={styles.necesidades}>
            {NECESIDADES.map((n, i) => (
              <article key={n.titulo} className={styles.necesidad} data-revelar style={{ '--orden': i } as React.CSSProperties}>
                <h3>{n.titulo}</h3>
                <p>{n.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.seccion} ${styles.recorridoSeccion}`} id="como-funciona" aria-labelledby="como-funciona-titulo">
          <Titulo id="como-funciona-titulo" numero="02">Cómo funciona</Titulo>
          <p className={styles.lede} data-revelar>El trabajo se reparte en dos lugares. En <strong>Central</strong>, el Ministerio prepara los exámenes y lee los resultados. En cada <strong>escuela</strong>, una aplicación los aplica a través de la red del aula, sin necesitar internet.</p>
          <div className={styles.carriles} aria-hidden="true">
            <span className={styles.carrilCentral}>Central · nube</span>
            <span className={styles.carrilEscuela}>Escuela · nodo local</span>
          </div>
          <ol className={styles.recorrido} data-revelar>
            {PASOS.map((p, i) => (
              <li key={p.titulo} className={p.lugar === 'central' ? styles.pasoCentral : styles.pasoEscuela} style={{ '--orden': i, '--col': i + 1 } as React.CSSProperties}>
                <span className={styles.pasoNumero}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.pasoLugar}>{p.lugar === 'central' ? 'Central' : 'Escuela'}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.seccion} id="en-el-aula" aria-labelledby="aula-titulo">
          <Titulo id="aula-titulo" numero="03">En el aula</Titulo>
          <div className={styles.muestra} data-revelar>
            <div className={styles.muestraTexto}>
              <h3>La escuela abre la sesión</h3>
              <p>Desde la PC de la escuela, el operador elige el examen, la sección y el turno, y abre la sesión. Ve en todo momento cuántos alumnos entregaron y qué resultados quedan por enviar.</p>
              <ul className={styles.lista}>
                <li>Funciona con una PC y la red local del aula.</li>
                <li>Los exámenes se descargan solos cuando hay conexión.</li>
                <li>Los resultados pendientes nunca se pierden.</li>
              </ul>
            </div>
            <figure className={styles.pantalla}>
              <div className={styles.pantallaBarra} aria-hidden="true"><span /><span /><span /></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cope/consola-escuela.png" width={1440} height={900} loading="lazy" decoding="async" alt="Consola del nodo escolar con dos sesiones abiertas, entregas por sección y resultados pendientes de envío." />
              <figcaption>Consola de la escuela. Datos de demostración.</figcaption>
            </figure>
          </div>
          <div className={`${styles.muestra} ${styles.muestraInvertida}`} data-revelar>
            <div className={styles.muestraTexto}>
              <h3>El alumno responde</h3>
              <p>Cada alumno abre el examen desde su dispositivo. Ve qué preguntas respondió, cuáles le faltan y puede guardar antes de enviar. Si se corta la luz, retoma donde estaba.</p>
              <ul className={styles.lista}>
                <li>Opción múltiple, selección múltiple y verdadero o falso.</li>
                <li>Cada respuesta se guarda al instante en la escuela.</li>
                <li>Se adapta a computadoras, tablets y celulares.</li>
              </ul>
            </div>
            <div className={styles.pantallas}>
              <figure className={styles.pantalla}>
                <div className={styles.pantallaBarra} aria-hidden="true"><span /><span /><span /></div>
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

        <section className={`${styles.seccion} ${styles.sync}`} aria-labelledby="sync-titulo">
          <Titulo id="sync-titulo" numero="04">Datos que llegan, aunque tarden</Titulo>
          <p className={styles.lede} data-revelar>La nube tiene que poder recibir datos tarde, repetidos o desordenados sin corromperse. Por eso cada envío está diseñado para llegar una sola vez.</p>
          <div className={styles.garantias}>
            <article className={styles.garantia} data-revelar style={{ '--orden': 0 } as React.CSSProperties}>
              <div className={`${styles.icono} ${styles.iconoDuplicado}`} aria-hidden="true"><span /><span /></div>
              <h3>Sin duplicados</h3>
              <p>Cada resultado lleva una identificación única. Si un envío se repite, Central lo reconoce y no lo cuenta dos veces.</p>
            </article>
            <article className={styles.garantia} data-revelar style={{ '--orden': 1 } as React.CSSProperties}>
              <div className={`${styles.icono} ${styles.iconoReintento}`} aria-hidden="true"><span /><span /><span /><span /></div>
              <h3>Reintentos automáticos</h3>
              <p>Si el envío falla, la escuela vuelve a intentar con esperas cada vez más largas, hasta que llega.</p>
            </article>
            <article className={styles.garantia} data-revelar style={{ '--orden': 2 } as React.CSSProperties}>
              <div className={`${styles.icono} ${styles.iconoPulso}`} aria-hidden="true"><span /></div>
              <h3>Escuelas en vivo</h3>
              <p>Durante las sesiones, cada escuela avisa que está activa. Central muestra qué escuelas están evaluando en ese momento.</p>
            </article>
          </div>
        </section>

        <section className={styles.privacidad} id="privacidad" aria-labelledby="privacidad-titulo">
          <div className={styles.privacidadInner}>
            <Titulo id="privacidad-titulo" numero="05">Datos de menores, protegidos por diseño</Titulo>
            <p className={styles.lede} data-revelar>Plan Cope trabaja con datos de niñas, niños y adolescentes. Protegerlos es un requisito desde el primer día, no un agregado.</p>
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
              <Titulo id="estadisticas-titulo" numero="06">Del aula al tablero</Titulo>
              <p>Los resultados se califican solos y alimentan tableros por escuela, departamento y provincia. Cada usuario filtra por escuela, año, grado, sección y examen, y puede compartir resultados agregados con un enlace.</p>
            </div>
            <figure className={`${styles.telefono} ${styles.telefonoSolo}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cope/estadisticas-movil.png" width={390} height={844} loading="lazy" decoding="async" alt="Pantalla de estadísticas en un celular, con filtros por escuela, año lectivo, grado, sección y examen." />
            </figure>
          </div>
        </section>

        <section className={styles.seccion} aria-labelledby="publico-titulo">
          <Titulo id="publico-titulo" numero="07">Para quién</Titulo>
          <ul className={styles.actores}>
            {ACTORES.map((a, i) => (
              <li key={a.actor} data-revelar style={{ '--orden': i % 3 } as React.CSSProperties}>
                <h3>{a.actor}</h3>
                <p>{a.hace}</p>
                <p className={styles.obtiene}>{a.obtiene}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.seccion} id="impacto" aria-labelledby="impacto-titulo">
          <Titulo id="impacto-titulo" numero="08">Impacto</Titulo>
          <p className={styles.lede} data-revelar>Lo que el sistema habilita. Los resultados medidos en campo dependerán de cada operativo de evaluación.</p>
          <div className={styles.impacto}>
            {IMPACTO.map((b, i) => (
              <article key={b.area} data-revelar style={{ '--orden': i } as React.CSSProperties}>
                <h3>{b.area}</h3>
                <ul>{b.puntos.map(p => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.seccion} aria-labelledby="estado-titulo">
          <Titulo id="estado-titulo" numero="09">Hoy</Titulo>
          <dl className={styles.estado} data-revelar>
            {ESTADO.map(([area, estado]) => (
              <div key={area}><dt>{area}</dt><dd><span className={styles.punto} aria-hidden="true" />{estado}</dd></div>
            ))}
          </dl>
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
