import { useState, useRef, useEffect, type ReactNode } from 'react'
import heroImage from './assets/studio/hero.webp'
import clLogo from './assets/brand/cl-logo.png'
import clLogoLight from './assets/brand/cl-logo-light.png'
import candeImg from './assets/studio/cande.webp'
import servicioAlisado from './assets/studio/servicio-alisado.webp'
import servicioBotox from './assets/studio/servicio-botox.webp'
import servicioCorte from './assets/studio/servicio-corte.webp'
import servicioPeinado from './assets/studio/servicio-peinado.webp'

// Fotos reales de antes y después
import alisadoAntes from './assets/studio/alisado-antes.webp'
import alisadoDespues from './assets/studio/alisado-despues.webp'
import botoxAntes from './assets/studio/botox-antes.webp'
import botoxDespues from './assets/studio/botox-despues.webp'
import corteAntes from './assets/studio/corte-antes.webp'
import corteDespues from './assets/studio/corte-despues.webp'

// Fotos oficiales de productos (WebP optimizadas)
import fideliteKeratina from './assets/productos/fidelite-keratina.webp'
import fideliteAlmendras from './assets/productos/fidelite-almendras.webp'
import fideliteCoco from './assets/productos/fidelite-coco.webp'
import rosaJericoProtector from './assets/productos/rosa-jerico-protector.webp'
import mythicalArgan from './assets/productos/mythical-argan.webp'
import hanPlex from './assets/productos/han-plex.webp'
import rosaJericoMascara from './assets/productos/rosa-jerico-mascara.webp'
import karseell from './assets/productos/karseell.webp'

// Canal único oficial por Instagram DM
const INSTAGRAM_URL = 'https://www.instagram.com/clhairstudio.ba/'

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={down ? 'rotate-90' : ''}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
    </svg>
  )
}

function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
      {children}
    </svg>
  )
}

// Comparador deslizable con fotos reales
function BeforeAfterSlider({
  beforeImg,
  afterImg,
  title,
}: {
  beforeImg: string
  afterImg: string
  title: string
}) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDraggingRef = useRef(false)
  const hasAnimatedRef = useRef(false)

  // Micro-interacción: animación sutil de 1 ciclo (50% -> 38% -> 50% en 900ms) al entrar en pantalla
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true
          const startTime = performance.now()
          const duration = 900

          const animate = (currentTime: number) => {
            if (isDraggingRef.current) return
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)

            // Curva senoidal suave: 50% -> 38% -> 50%
            const factor = Math.sin(progress * Math.PI)
            const currentPos = 50 - factor * 12

            setSliderPos(currentPos)

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setSliderPos(50)
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(percent)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updatePosition(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    updatePosition(e.clientX)
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      // Ignorar si el puntero ya no está capturado
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSliderPos((prev) => Math.max(0, prev - 5))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSliderPos((prev) => Math.min(100, prev + 5))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setSliderPos(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSliderPos(100)
    }
  }

  return (
    <div
      ref={containerRef}
      className="comparison-slider"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      role="slider"
      tabIndex={0}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      aria-label={`Comparador antes y después de ${title}`}
    >
      <img
        src={afterImg}
        alt={`${title} — después`}
        className="slider-img"
        loading="lazy"
        decoding="async"
      />
      <span className="tag after">Después</span>

      <div
        className="slider-clipped-wrap"
        style={{
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
          WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
        }}
      >
        <img
          src={beforeImg}
          alt={`${title} — antes`}
          className="slider-img"
          loading="lazy"
          decoding="async"
        />
        <span className="tag before">Antes</span>
      </div>

      <div className="slider-divider" style={{ left: `${sliderPos}%` }}>
        <div className="slider-thumb" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  )
}

const services = [
  {
    eyebrow: 'Tratamiento estrella',
    title: 'Alisado con Células Madres',
    subtitle: 'Sin Formol',
    price: '$90.000',
    combo: 'Combo con Corte: $100.000',
    desc: 'Lacio inmediato, brillo espejo, suavidad y cero frizz sin dañar la fibra. Te lo podés lavar enseguida manteniendo el resultado.',
    points: [
      'Activo natural de células madres',
      '100% libre de formol y vapores tóxicos',
      'Lavado inmediato (incluso flequillo)',
    ],
    image: servicioAlisado,
  },
  {
    eyebrow: 'Reparación intensiva',
    title: 'Botox Capilar',
    subtitle: 'Sin Formol',
    price: '$50.000',
    combo: 'Combo con Corte: $65.000',
    desc: 'No alisa ni cambia la forma de tu pelo, lo repara y rellena desde adentro. Ideal para pelos finitos, secos o castigados.',
    points: [
      'Rellena y repara la fibra desde adentro',
      'Apto pelos decolorados o castigados',
      'Mantiene y prolonga el alisado (dura ~1 mes)',
    ],
    image: servicioBotox,
  },
  {
    eyebrow: 'Diseño & Cuidado',
    title: 'Corte & Asesoramiento',
    subtitle: 'Corte + Mimo',
    price: 'desde $30.000',
    combo: 'Con Mascarilla $30.000 / Con Ampolla $40.000',
    desc: 'Arranca escuchando lo que buscás. Incluye lavado, diagnóstico, nutrición o reconstrucción y peinadito final para salir hermosa.',
    points: [
      'Diagnóstico personalizado previo',
      'Lavado con shampoo neutro',
      'Corte + Ampolla + Finalización: $40.000',
    ],
    image: servicioCorte,
  },
  {
    eyebrow: 'Social & Producciones',
    title: 'Peinados Sociales',
    subtitle: 'Eventos y Galas',
    price: 'desde $50.000',
    combo: 'Eventos, Fiestas & Galas',
    desc: 'Looks diseñados para eventos, fiestas y producciones fotográficas, pensados para acompañar tu estilo y durar impecables toda la jornada.',
    points: [
      'Ondas, recogidos y semirrecogidos',
      'Fijación duradera, liviana y flexible',
      'Asesoramiento según tu outfit y tipo de pelo',
    ],
    image: servicioPeinado,
  },
]

// Fotos reales de antes y después
const results = [
  {
    number: '01',
    title: 'Alisado con células madres',
    copy: 'Lacio inmediato con brillo espejo, caída natural y sin químicos agresivos.',
    beforeImg: alisadoAntes,
    afterImg: alisadoDespues,
  },
  {
    number: '02',
    title: 'Botox capilar',
    copy: 'Fibra capilar recuperada, nutrición profunda y control total del frizz.',
    beforeImg: botoxAntes,
    afterImg: botoxDespues,
  },
  {
    number: '03',
    title: 'Corte + ampolla',
    copy: 'Puntas renovadas, textura liviana y peinadito modelado para salir impecable.',
    beforeImg: corteAntes,
    afterImg: corteDespues,
  },
]

const faqs = [
  {
    q: '¿El botox alisa?',
    a: 'No, no modifica la forma del pelo, solo lo mejora, nutre y controla el frizz. Es un tratamiento reparador para rellenar la fibra capilar, aportar brillo, suavidad y manejabilidad desde la primera aplicación, sin alterar la estructura natural de tu cabello.',
  },
  {
    q: '¿Cuánto dura el botox?',
    a: 'Dura aproximadamente 1 mes (varias semanas). Además, para quienes ya se hicieron el alisado con células madres, es la forma ideal de mantenerlo impecable y prolongar el lacio por mucho más tiempo.',
  },
  {
    q: '¿Sirve si tengo el pelo decolorado o dañado?',
    a: 'Sí, totalmente. El botox capilar está especialmente pensado para rellenar y recuperar cabellos dañados por calor, coloraciones, decoloraciones y formol previo, devolviéndole volumen y fuerza al pelo finito o castigado.',
  },
  {
    q: '¿Cómo reservo turno?',
    a: 'Por mensaje directo en Instagram (@clhairstudio.ba). Ahí me contás qué servicio buscás o me mandás una foto de tu pelo actual para evaluar juntas el diagnóstico, día y horario.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  // Selector interactivo de variedad para Card 1 (Fidelité)
  const [fideliteVariant, setFideliteVariant] = useState<'keratina' | 'almendras' | 'coco'>('keratina')
  const [isFading, setIsFading] = useState(false)
  const fadeTimeoutRef = useRef<number | null>(null)

  const handleFideliteVariant = (variant: 'keratina' | 'almendras' | 'coco') => {
    if (variant === fideliteVariant) return
    if (fadeTimeoutRef.current !== null) {
      window.clearTimeout(fadeTimeoutRef.current)
    }
    setIsFading(true)
    fadeTimeoutRef.current = window.setTimeout(() => {
      setFideliteVariant(variant)
      setIsFading(false)
      fadeTimeoutRef.current = null
    }, 120)
  }

  useEffect(() => {
    return () => {
      if (fadeTimeoutRef.current !== null) {
        window.clearTimeout(fadeTimeoutRef.current)
      }
    }
  }, [])

  // Bloqueo de scroll y cierre por Escape cuando el menú mobile está abierto
  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const fideliteImg =
    fideliteVariant === 'keratina'
      ? fideliteKeratina
      : fideliteVariant === 'almendras'
      ? fideliteAlmendras
      : fideliteCoco

  const fideliteVariantName =
    fideliteVariant === 'keratina'
      ? 'Keratina'
      : fideliteVariant === 'almendras'
      ? 'Almendras'
      : 'Coco & Vainilla'

  // Scroll Reveal escalonado para la sección de productos
  const productsRef = useRef<HTMLElement>(null)
  const [productsRevealed, setProductsRevealed] = useState(false)

  useEffect(() => {
    const el = productsRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setProductsRevealed(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setProductsRevealed(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Carrusel de fila única de productos
  const productsCarouselRef = useRef<HTMLDivElement>(null)

  const scrollProducts = (direction: 'left' | 'right') => {
    if (!productsCarouselRef.current) return
    const track = productsCarouselRef.current
    const card = track.querySelector<HTMLElement>('.product-card')
    const cardWidth = card ? card.offsetWidth + 24 : 360
    track.scrollBy({ left: direction === 'left' ? -cardWidth : cardWidth, behavior: 'smooth' })
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app-container">
      {/* Backdrop con desenfoque para cerrar menú mobile al tocar afuera */}
      <div
        className={`mobile-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Drawer de Navegación Mobile Independiente (fuera de nav-shell para libre posicionamiento y scroll completo) */}
      <aside
        aria-label="Menú de navegación mobile"
        aria-hidden={!menuOpen}
        className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
      >
        <div className="mobile-menu-inner">
          <div className="mobile-menu-brand-header">
            <span className="mobile-menu-tag">✦ CL HAIR STUDIO · VILLA LURO</span>
            <span className="mobile-menu-sub">Pelo saludable · 100% Libre de formol</span>
          </div>

          <div className="mobile-menu-nav-list">
            <a href="#servicios" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <span className="nav-num">01</span>
              <span className="nav-text">Servicios & Precios</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#resultados" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <span className="nav-num">02</span>
              <span className="nav-text">Antes y Después</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#productos" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <span className="nav-num">03</span>
              <span className="nav-text">Productos en Estudio</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#estudio" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <span className="nav-num">04</span>
              <span className="nav-text">Sobre Cande</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </a>
            <a href="#preguntas" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              <span className="nav-num">05</span>
              <span className="nav-text">Preguntas Frecuentes</span>
              <span className="mobile-nav-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="mobile-menu-footer">
            <a
              className="pill primary mobile-menu-cta"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              Escribime por DM <Arrow />
            </a>
            <div className="mobile-menu-info">
              <p>📍 Villa Luro, CABA · Cerca de Av. Juan B. Justo y Av. Lope de Vega</p>
              <p className="mobile-menu-hint">✦ La dirección exacta se envía al confirmar el turno</p>
              <p className="mobile-menu-handle">@clhairstudio.ba</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Navbar con Logo Original y Navegación Desktop */}
      <header className="nav-shell">
        <a aria-label="CL Hair Studio, inicio" className="brand" href="#inicio" onClick={closeMenu}>
          <img src={clLogo} alt="CL Hair Studio" className="brand-logo" decoding="async" />
        </a>

        {/* Navegación Desktop (5 ítems limpios) */}
        <nav aria-label="Navegación principal" className="desktop-nav">
          <a href="#servicios">Servicios</a>
          <a href="#resultados">Resultados</a>
          <a href="#productos">Productos</a>
          <a href="#estudio">Sobre Cande</a>
          <a href="#preguntas">Preguntas</a>
        </nav>

        <a className="pill primary nav-cta whitespace-nowrap" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Reservar turno <Arrow />
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className={`menu-button ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </header>

      <main>
      {/* 2. Hero Limpio con encuadre de luz neón completo sin cortes */}
      <section className="hero min-h-[85vh] lg:min-h-[90vh] relative overflow-hidden" id="inicio">
        <img
          src={heroImage}
          alt="Estudio CL Hair Studio en Villa Luro"
          className="hero-bg-img absolute inset-0 w-full h-full object-cover object-[50%_15%] pointer-events-none"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>
            Cuando le das a tu pelo
            <br />
            lo que <em>necesita.</em>
          </h1>
          <p>
            Alisado con células madres sin formol, botox capilar, cortes con asesoramiento y peinados en nuestro estudio de Villa Luro. Pelo saludable, sin daño y sin vapores tóxicos.
          </p>
          <div className="hero-actions">
            <a className="pill primary" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Reservar turno <Arrow />
            </a>
            <a className="pill ghost" href="#servicios">
              Ver servicios
            </a>
          </div>
        </div>
        <a className="scroll-hint" href="#diferenciales">
          <span>Descubrí el estudio</span>
          <Arrow down />
        </a>
      </section>

      {/* 3. Franja de Diferenciales (4 pilares simétricos y cortos) */}
      <section className="pillars" id="diferenciales">
        <article>
          <LineIcon>
            <path d="M16 4v24M4 16h24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M9 24c-4-5 1-8 4-11 2-2 2-5 1-7 5 3 9 8 9 13 0 5-4 8-8 8-2 0-4-1-6-3Z" stroke="currentColor" strokeWidth="1.5" />
          </LineIcon>
          <div>
            <strong>100% Sin Formol</strong>
            <span>Sin daño químico ni vapores tóxicos</span>
          </div>
        </article>
        <article>
          <LineIcon>
            <path d="M16 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-9 10c1-5 4-7 9-7s8 2 9 7" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
            <path d="M22 14l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </LineIcon>
          <div>
            <strong>Asesoramiento Real</strong>
            <span>Escuchamos qué necesita tu pelo</span>
          </div>
        </article>
        <article>
          <LineIcon>
            <path d="M12 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M24 20l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          </LineIcon>
          <div>
            <strong>Todos los Cortes Incluyen Mimo</strong>
            <span>Ampolla o mascarilla + peinadito final</span>
          </div>
        </article>
        <article>
          <LineIcon>
            <path d="M5 13l11-8 11 8v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V13Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 25v-8h8v8" stroke="currentColor" strokeWidth="1.5" />
          </LineIcon>
          <div>
            <strong>Espacio en Villa Luro</strong>
            <span>Una casa para relajarte y disfrutar</span>
          </div>
        </article>
      </section>

      {/* 4. Sección Servicios (Grilla editorial 2x2 de tarjetas horizontales) */}
      <section className="section services" id="servicios">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span />Servicios</div>
            <h2>Lo que tu pelo <em>necesita</em></h2>
          </div>
          <p>Tratamientos 100% sin formol y cortes con diagnóstico honesto, pensados para cuidar tu fibra capilar.</p>
        </div>
        <div className="service-grid grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <article className="service-card flex flex-col sm:flex-row rounded-3xl overflow-hidden" key={service.title}>
              <div className="service-media sm:w-[44%] aspect-[3/4] sm:aspect-auto sm:min-h-[380px] sm:relative overflow-hidden shrink-0">
                <img
                  src={service.image}
                  alt={`Fotografía de ${service.title}`}
                  className="service-img w-full h-full object-cover object-top sm:absolute sm:inset-0"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="service-copy sm:w-[56%] p-6 lg:p-7 flex flex-col justify-between">
                <div>
                  <div className="service-meta-top">
                    <div className="service-kicker-group">
                      <span className="card-eyebrow">{service.eyebrow}</span>
                      <small className="service-tag">{service.subtitle}</small>
                    </div>
                    <span className="service-price-badge">{service.price}</span>
                  </div>
                  <div className="service-title">
                    <h3>{service.title}</h3>
                  </div>
                  {service.combo && <span className="service-combo">{service.combo}</span>}
                  <p className="service-desc">{service.desc}</p>
                  <ul>
                    {service.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
                <a className="text-link service-cta mt-auto pt-4" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Consultar turno por DM <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="services-extra-note">
          <p>
            ✦ <strong>Lavado con shampoo neutro:</strong> $12.000 &nbsp;·&nbsp; <strong>Adicional por extra cantidad de pelo:</strong> $12.000
          </p>
        </div>
      </section>

      {/* Resultados de Antes y Después con Comparador Deslizable */}
      <section className="section results" id="resultados">
        <div className="section-heading results-heading">
          <div>
            <div className="eyebrow"><span />Resultados reales & comparador deslizable</div>
            <h2>Tu pelo, pero en su <em>mejor versión</em></h2>
          </div>
          <p>Deslizá la barra sobre cada imagen para ver la transformación real: brillo, caída natural y salud capilar.</p>
        </div>
        <div className="results-grid">
          {results.map((result) => (
            <article className="result-card" key={result.title}>
              <BeforeAfterSlider
                beforeImg={result.beforeImg}
                afterImg={result.afterImg}
                title={result.title}
              />
              <div className="result-copy">
                <span>{result.number}</span>
                <div>
                  <h3>{result.title}</h3>
                  <p>{result.copy}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <a className="pill outline" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Ver más en Instagram @clhairstudio.ba <Arrow />
        </a>
      </section>

      {/* 5. Catálogo real de Productos en el Estudio (Carrusel en fila única con controles) */}
      <section
        ref={productsRef}
        className={`section products products-section ${productsRevealed ? 'is-revealed' : ''}`}
        id="productos"
      >
        <div className="section-heading products-heading-with-nav">
          <div>
            <div className="eyebrow"><span />Cuidado en casa</div>
            <h2>Productos en el <em>estudio</em></h2>
            <p>Líneas profesionales seleccionadas por Cande para nutrir tu fibra, protegerla del calor y mantener tu tratamiento.</p>
          </div>
          <div className="carousel-nav-arrows" aria-label="Navegación del carrusel de productos">
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={() => scrollProducts('left')}
              aria-label="Ver productos anteriores"
            >
              ←
            </button>
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={() => scrollProducts('right')}
              aria-label="Ver siguientes productos"
            >
              →
            </button>
          </div>
        </div>

        <div
          className="products-carousel-track grid grid-flow-col auto-cols-[82%] sm:auto-cols-[46%] lg:auto-cols-[calc((100%-3rem)/3)] items-stretch gap-6"
          ref={productsCarouselRef}
        >
          {/* Card 1 — Máscaras Fidelité con selector interactivo */}
          <article className="product-card h-full flex flex-col" style={{ '--stagger': 0 } as React.CSSProperties}>
            <div className="product-pedestal h-64">
              <div className="pedestal-halo" aria-hidden="true" />
              <div className="pedestal-shadow" aria-hidden="true" />
              <img
                src={fideliteImg}
                alt={`Máscara Fidelité ${fideliteVariantName}`}
                className="product-bottle max-h-56 w-auto object-contain"
                loading="lazy"
                decoding="async"
                style={{
                  opacity: isFading ? 0.2 : 1,
                  transform: isFading ? 'translateY(-6px) scale(0.96)' : undefined,
                }}
              />
            </div>
            <div className="product-content flex-1 flex flex-col justify-between">
              <div className="product-info-block">
                <div className="product-header-row">
                  <span className="product-tag">Nutrición & Brillo</span>
                  <span className="product-price-badge">$5.500</span>
                </div>
                <h3 className="product-name">Máscaras Fidelité (270 g)</h3>
                <p className="product-desc">
                  Baño de crema intensivo. Elegí la variedad según lo que tu pelo necesite: nutrición, suavidad o fuerza.
                </p>
                {/* Selector táctil interactivo de 3 píldoras */}
                <div className="variant-selector" role="group" aria-label="Variedad de Máscara Fidelité">
                  <button
                    type="button"
                    aria-pressed={fideliteVariant === 'keratina'}
                    className={`variant-pill ${fideliteVariant === 'keratina' ? 'active' : ''}`}
                    onClick={() => handleFideliteVariant('keratina')}
                  >
                    Keratina
                  </button>
                  <button
                    type="button"
                    aria-pressed={fideliteVariant === 'almendras'}
                    className={`variant-pill ${fideliteVariant === 'almendras' ? 'active' : ''}`}
                    onClick={() => handleFideliteVariant('almendras')}
                  >
                    Almendras
                  </button>
                  <button
                    type="button"
                    aria-pressed={fideliteVariant === 'coco'}
                    className={`variant-pill ${fideliteVariant === 'coco' ? 'active' : ''}`}
                    onClick={() => handleFideliteVariant('coco')}
                  >
                    Coco & Vainilla
                  </button>
                </div>
              </div>
              <a
                className="pill primary product-card-cta mt-auto"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar stock por DM <Arrow />
              </a>
            </div>
          </article>

          {/* Card 2 — Protector Térmico Rosa de Jericó */}
          <article className="product-card h-full flex flex-col" style={{ '--stagger': 1 } as React.CSSProperties}>
            <div className="product-pedestal h-64">
              <div className="pedestal-halo" aria-hidden="true" />
              <div className="pedestal-shadow" aria-hidden="true" />
              <img
                src={rosaJericoProtector}
                alt="Protector Térmico Rosa de Jericó"
                className="product-bottle max-h-56 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="product-content flex-1 flex flex-col justify-between">
              <div className="product-info-block">
                <div className="product-header-row">
                  <span className="product-tag">Protección & Anti-Frizz</span>
                  <span className="product-price-badge">$8.000</span>
                </div>
                <h3 className="product-name">Protector Térmico Rosa de Jericó (125 ml)</h3>
                <p className="product-desc">
                  Spray protector térmico y UV, desenredante y anti-frizz. Cuidado esencial antes de secador o planchita.
                </p>
              </div>
              <a
                className="pill primary product-card-cta mt-auto"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar stock por DM <Arrow />
              </a>
            </div>
          </article>

          {/* Card 3 — Mythical Argán Fidelité */}
          <article className="product-card h-full flex flex-col" style={{ '--stagger': 2 } as React.CSSProperties}>
            <div className="product-pedestal h-64">
              <div className="pedestal-halo" aria-hidden="true" />
              <div className="pedestal-shadow" aria-hidden="true" />
              <img
                src={mythicalArgan}
                alt="Mythical Argán Fidelité"
                className="product-bottle max-h-56 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="product-content flex-1 flex flex-col justify-between">
              <div className="product-info-block">
                <div className="product-header-row">
                  <span className="product-tag">Revitalizante</span>
                  <span className="product-price-badge">$9.000</span>
                </div>
                <h3 className="product-name">Mythical Argán Fidelité (250 ml)</h3>
                <p className="product-desc">
                  Máscara revitalizante con aceite de argán virgen para brillo espejo, nutrición y suavidad extrema.
                </p>
              </div>
              <a
                className="pill primary product-card-cta mt-auto"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar stock por DM <Arrow />
              </a>
            </div>
          </article>

          {/* Card 4 — Bálsamo Intensivo Han Plex */}
          <article className="product-card h-full flex flex-col" style={{ '--stagger': 3 } as React.CSSProperties}>
            <div className="product-pedestal h-64">
              <div className="pedestal-halo" aria-hidden="true" />
              <div className="pedestal-shadow" aria-hidden="true" />
              <img
                src={hanPlex}
                alt="Bálsamo Intensivo Han Plex"
                className="product-bottle max-h-56 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="product-content flex-1 flex flex-col justify-between">
              <div className="product-info-block">
                <div className="product-header-row">
                  <span className="product-tag">Sin enjuague</span>
                  <span className="product-price-badge">$9.500</span>
                </div>
                <h3 className="product-name">Bálsamo Intensivo Han Plex (100 cc)</h3>
                <p className="product-desc">
                  Tratamiento hidronutritivo sin enjuague para pelos dañados y procesados (sin sulfatos, parabenos ni siliconas).
                </p>
              </div>
              <a
                className="pill primary product-card-cta mt-auto"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar stock por DM <Arrow />
              </a>
            </div>
          </article>

          {/* Card 5 — Máscara Rosa de Jericó */}
          <article className="product-card h-full flex flex-col" style={{ '--stagger': 4 } as React.CSSProperties}>
            <div className="product-pedestal h-64">
              <div className="pedestal-halo" aria-hidden="true" />
              <div className="pedestal-shadow" aria-hidden="true" />
              <img
                src={rosaJericoMascara}
                alt="Máscara Rosa de Jericó"
                className="product-bottle max-h-56 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="product-content flex-1 flex flex-col justify-between">
              <div className="product-info-block">
                <div className="product-header-row">
                  <span className="product-tag">Reparación profunda</span>
                  <span className="product-price-badge">$11.500</span>
                </div>
                <h3 className="product-name">Máscara Rosa de Jericó (300 ml)</h3>
                <p className="product-desc">
                  Tratamiento intensivo de reparación, nutrición y protección para devolverle elasticidad y vida a la fibra.
                </p>
              </div>
              <a
                className="pill primary product-card-cta mt-auto"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar stock por DM <Arrow />
              </a>
            </div>
          </article>

          {/* Card 6 — Karseell Maca Power Collagen */}
          <article className="product-card h-full flex flex-col" style={{ '--stagger': 5 } as React.CSSProperties}>
            <div className="product-pedestal h-64">
              <div className="pedestal-halo" aria-hidden="true" />
              <div className="pedestal-shadow" aria-hidden="true" />
              <img
                src={karseell}
                alt="Karseell Maca Power Collagen"
                className="product-bottle max-h-56 w-auto object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="product-content flex-1 flex flex-col justify-between">
              <div className="product-info-block">
                <div className="product-header-row">
                  <span className="product-tag">Tratamiento premium</span>
                  <span className="product-price-badge">$25.000</span>
                </div>
                <h3 className="product-name">Karseell Maca Power Collagen (500 g)</h3>
                <p className="product-desc">
                  Máscara con colágeno hidrolizado y esencia de maca para hidratación, elasticidad y reparación profunda.
                </p>
              </div>
              <a
                className="pill primary product-card-cta mt-auto"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar stock por DM <Arrow />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Testimonios limpios sin nombres ni etiquetas */}
      <section className="testimonials-strip">
        <div className="testimonials-inner">
          <div className="eyebrow"><span />Reacciones reales de clientas</div>
          <div className="testimonials-grid">
            <article className="testimonial-card">
              <p className="testimonial-quote">“Me salvaste el pelo y la autoestima.”</p>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Me quedó un pelazo, estoy muy contenta.”</p>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Amoooo ❤️ Ya me lo lavé y me quedó hermoso hasta el flequillo y todo.”</p>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-quote">“Estoy enamorada de cómo quedó, gracias por cuidar tanto mi pelito.”</p>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Bloque 'Sobre Cande' con Divisores Orgánicos Neón de Doble Trazo */}
      <div className="about-wrap">
        <div className="wave-divider top" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" fill="none" style={{ overflow: 'visible' }}>
            <path d="M0,60 C360,10 720,50 1080,15 C1260,0 1380,35 1440,25 L1440,60 L0,60 Z" fill="#6b6b32" />
            {/* Trazo base naranja con resplandor neón */}
            <path
              d="M0,60 C360,10 720,50 1080,15 C1260,0 1380,35 1440,25"
              stroke="#D95B16"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 8px rgba(217, 91, 22, 0.65))' }}
            />
            {/* Núcleo fino blanco-cálido superpuesto */}
            <path
              d="M0,60 C360,10 720,50 1080,15 C1260,0 1380,35 1440,25"
              stroke="#FFF6EB"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <section className="about" id="estudio">
          <div className="about-photo">
            <div className="cande-portrait-frame">
              <div className="cande-offset-backdrop" aria-hidden="true" />
              <img
                src={candeImg}
                alt="Candela Luján Lestido en CL Hair Studio"
                className="cande-portrait-img w-full max-w-[440px] h-auto object-contain rounded-2xl"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="about-copy">
            <div className="eyebrow light"><span />Sobre mí & el estudio</div>
            <h2>Hola, soy <em>Cande.</em></h2>
            <p className="lead">
              Muchas veces pensamos que para tener el pelo lindo hay que llenarse de productos. Mi filosofía es exactamente la contraria: dejá de comprarte productos porque sí. La clave es entender qué necesita tu pelo en cada etapa, con asesoramiento honesto y sin químicos agresivos.
            </p>
            <p>
              Me recibí de peluquera a los 19 años y, después de mucho trabajo y aprendizaje, en mayo de 2025 abrí mi primer estudio. Hoy damos un paso más en esta nueva casa en Villa Luro junto a colegas de estética (@aguscau.studio y @belash.mua), creando un espacio donde venir a relajarte y salir con tu pelo en su mejor versión.
            </p>
            <div className="about-location-reference">
              <p>
                📍 <strong>Villa Luro, CABA</strong> · Cerca de Av. Juan B. Justo y Av. Lope de Vega
                <br />
                <span className="location-hint">✦ La dirección exacta se envía al confirmar el turno</span>
              </p>
            </div>
            <a className="pill cream" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Escribile a Cande por DM <Arrow />
            </a>
          </div>
        </section>

        <div className="wave-divider bottom" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" fill="none" style={{ overflow: 'visible' }}>
            <path d="M0,0 L1440,0 L1440,30 C1200,55 960,10 640,45 C320,60 120,20 0,35 Z" fill="#6b6b32" />
            {/* Trazo base naranja con resplandor neón */}
            <path
              d="M1440,30 C1200,55 960,10 640,45 C320,60 120,20 0,35"
              stroke="#D95B16"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 8px rgba(217, 91, 22, 0.65))' }}
            />
            {/* Núcleo fino blanco-cálido superpuesto */}
            <path
              d="M1440,30 C1200,55 960,10 640,45 C320,60 120,20 0,35"
              stroke="#FFF6EB"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 8. Proceso de Reserva ('¿Cómo coordinamos tu visita?') con Conexión LED en Badges */}
      <section className="booking section">
        <div className="booking-intro">
          <h2>¿Cómo coordinamos <em>tu visita?</em></h2>
        </div>
        <div className="steps-wrapper">
          {/* Conexión LED horizontal orgánica inspirada en la pared del estudio entre badges 01, 02 y 03 */}
          <div className="steps-led-connector" aria-hidden="true">
            <svg viewBox="0 0 1000 60" preserveAspectRatio="none" fill="none" style={{ overflow: 'visible' }}>
              {/* Borde exterior naranja #FF7A2F de 4px con drop-shadow cálido */}
              <path
                d="M 50,30 C 180,35 280,15 450,28 C 620,40 760,12 880,22 C 920,25 950,38 938,48 C 926,58 908,50 914,38 C 920,26 942,28 965,32"
                stroke="#FF7A2F"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: 'drop-shadow(0 0 8px rgba(255, 122, 47, 0.75)) drop-shadow(0 0 18px rgba(217, 91, 22, 0.45))' }}
              />
              {/* Tubo central incandescente #FFF8EE de 2px */}
              <path
                d="M 50,30 C 180,35 280,15 450,28 C 620,40 760,12 880,22 C 920,25 950,38 938,48 C 926,58 908,50 914,38 C 920,26 942,28 965,32"
                stroke="#FFF8EE"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <div>
                <h3>Escribime por DM de Instagram</h3>
                <p>
                  Contame qué servicio buscás o mandame una foto de tu pelo actual por DM a{' '}
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline font-medium">
                    @clhairstudio.ba
                  </a>{' '}
                  para evaluar tu caso.
                </p>
              </div>
            </article>
            <article className="step-card">
              <span className="step-number">02</span>
              <div>
                <h3>Diagnóstico & Asesoramiento</h3>
                <p>Evaluamos juntas la mejor opción para tu fibra capilar y coordinamos día y horario.</p>
              </div>
            </article>
            <article className="step-card">
              <span className="step-number">03</span>
              <div>
                <h3>Disfrutá en el estudio</h3>
                <p>Vení a relajarte a nuestra casa en Villa Luro, CABA (cerca de Av. Juan B. Justo y Av. Lope de Vega). Salís peinada y con tu pelo renovado. La dirección exacta se envía al confirmar el turno.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq section" id="preguntas">
        <div className="faq-title">
          <div className="eyebrow"><span />Antes de venir</div>
          <h2>Preguntas <em>frecuentes</em></h2>
          <p>Dudas respondidas por Cande con total transparencia sobre nuestros tratamientos.</p>
          <a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Hacer otra consulta por DM <Arrow /></a>
        </div>
        <div className="accordion">
          {faqs.map((faq, index) => {
            const open = index === openFaq
            return (
              <article className={open ? 'faq-item open' : 'faq-item'} key={faq.q}>
                <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? -1 : index)}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{faq.q}</strong>
                  <i aria-hidden="true">{open ? '−' : '+'}</i>
                </button>
                <div className="faq-answer"><p>{faq.a}</p></div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div>
          <span className="cta-kicker">Tu próximo buen día de pelo empieza acá</span>
          <h2>Hablemos de <em>tu pelo.</em></h2>
          <p>Escribinos por Instagram DM (@clhairstudio.ba) y te asesoramos de forma personalizada.</p>
        </div>
        <a className="pill dark" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Escribir por Instagram DM <Arrow /></a>
      </section>

      </main>

      {/* Footer con Logo Oficial y Villa Luro */}
      <footer>
        <div className="footer-brand">
          <img src={clLogoLight} alt="CL Hair Studio" className="footer-logo" loading="lazy" decoding="async" />
          <p>Cabello saludable.<br />Tratamientos sin formol & Asesoramiento real.</p>
        </div>
        <div>
          <span className="footer-label">Ubicación</span>
          <p>
            Villa Luro, CABA<br />
            Cerca de Av. Juan B. Justo y Av. Lope de Vega<br />
            <small style={{ opacity: 0.75, display: 'block', marginTop: '4px' }}>
              La dirección exacta se envía al confirmar el turno
            </small>
          </p>
        </div>
        <div>
          <span className="footer-label">Turnos</span>
          <p>Atención personalizada<br />Solo con turno previo por DM de Instagram</p>
        </div>
        <div>
          <span className="footer-label">Comunidad</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@clhairstudio.ba</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 CL Hair Studio · Candela Luján Lestido</span>
          <span>Hecho con cuidado en Villa Luro, CABA</span>
        </div>
      </footer>
    </div>
  )
}

export default App
