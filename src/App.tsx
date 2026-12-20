import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ThreeHero from './components/ThreeHero'
import { CONTACT, translations, type Lang } from './i18n/translations'

gsap.registerPlugin(ScrollTrigger)

const GALLERY = ['images/hero.jpg', 'images/salon.jpg', 'images/tagine.jpg', 'images/tea.jpg']

function StarMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="5">
        <rect x="27" y="27" width="46" height="46" />
        <rect x="27" y="27" width="46" height="46" transform="rotate(45 50 50)" />
      </g>
      <circle cx="50" cy="50" r="6" fill="currentColor" />
    </svg>
  )
}

function SectionHead({
  eyebrow,
  arabic,
  title,
  dark = false,
}: {
  eyebrow: string
  arabic?: string
  title: string
  dark?: boolean
}) {
  return (
    <div data-reveal className="mx-auto mb-14 max-w-2xl text-center">
      <p className={`eyebrow ${dark ? 'text-gold' : 'text-brass'}`}>{eyebrow}</p>
      {arabic && (
        <p className={`mt-3 font-arabic text-3xl ${dark ? 'text-beige' : 'text-terracotta'}`}>{arabic}</p>
      )}
      <h2 className={`mt-3 font-display text-4xl leading-tight sm:text-5xl ${dark ? 'text-cream' : 'text-espresso'}`}>
        {title}
      </h2>
      <div className="mt-6 flex items-center justify-center gap-3 text-brass">
        <span className="head-line h-px w-14 origin-left bg-brass/60" />
        <StarMark className="h-4 w-4" />
        <span className="head-line h-px w-14 origin-left bg-brass/60" />
      </div>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('benjamil-lang') as Lang) || 'fr')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [tab, setTab] = useState('plats')
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [reserved, setReserved] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const [navHidden, setNavHidden] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const t = translations[lang]

  useEffect(() => {
    localStorage.setItem('benjamil-lang', lang)
    document.documentElement.lang = lang
    document.title =
      lang === 'fr' ? 'Benjamil · Restaurant Marocain à Marrakech' : 'Benjamil · Moroccan Restaurant in Marrakech'
  }, [lang])

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      setNavHidden(window.scrollY > 420 && window.scrollY > lastY + 4)
      if (window.scrollY < lastY - 4 || window.scrollY <= 420) setNavHidden(false)
      lastY = window.scrollY
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // GSAP intro: preloader curtain -> hero reveal (first load only)
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => setIntroDone(true) })
    tl.fromTo('.pre-star', { scale: 0, rotate: -90, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.8)' })
      .fromTo('.pre-letter', { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.055 }, 0.15)
      .fromTo('.pre-bar', { scaleX: 0 }, { scaleX: 1, duration: 0.95, ease: 'power2.inOut' }, 0.25)
      .to('.preloader-inner', { y: -26, opacity: 0, duration: 0.45, ease: 'power2.in' }, 1.35)
      .to('.preloader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, 1.55)
      .fromTo('.hero-bg-img', { scale: 1.22 }, { scale: 1.06, duration: 2.4, ease: 'power2.out' }, 1.6)
      .fromTo(
        '.hero-line',
        { yPercent: 118, rotate: 2.5, filter: 'blur(6px)' },
        { yPercent: 0, rotate: 0, filter: 'blur(0px)', duration: 1.25, stagger: 0.16, ease: 'power4.out' },
        1.85,
      )
      .fromTo('.hero-fade', { y: 30, opacity: 0, filter: 'blur(4px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.95, stagger: 0.12 }, 2.25)
    return () => {
      tl.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // GSAP: scroll reveals + parallax + counters + tilt + magnetic
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll progress bar
      gsap.fromTo('.scroll-progress', { scaleX: 0 }, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
      })

      // Hero parallax on scroll (photo drifts, 3D layer fades up)
      gsap.to('.hero-bg-img', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: '#accueil', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.three-hero', {
        yPercent: -16,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: '#accueil', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-content', {
        yPercent: 22,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: '#accueil', start: 'top top', end: '75% top', scrub: true },
      })

      // Section heading gold lines grow
      gsap.utils.toArray<HTMLElement>('.head-line').forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      // Image clip reveals
      gsap.utils.toArray<HTMLElement>('[data-img-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(12% 8% 12% 8% round 24px)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%' },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el, i) => {
        const variant = el.dataset.reveal
        const from: gsap.TweenVars =
          variant === 'left'
            ? { x: -64, opacity: 0, filter: 'blur(5px)' }
            : variant === 'right'
              ? { x: 64, opacity: 0, filter: 'blur(5px)' }
              : variant === 'zoom'
                ? { scale: 0.88, y: 36, opacity: 0, filter: 'blur(5px)' }
                : { y: 52, opacity: 0, filter: 'blur(5px)' }
        gsap.fromTo(el, from, {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.1,
          delay: (i % 3) * 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 87%' },
        })
      })

      // 3D tilt on cards
      gsap.utils.toArray<HTMLElement>('[data-tilt]').forEach((el) => {
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.55, ease: 'power3.out' })
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.55, ease: 'power3.out' })
        gsap.set(el, { transformPerspective: 900 })
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect()
          ry(((e.clientX - r.left) / r.width - 0.5) * 10)
          rx(-((e.clientY - r.top) / r.height - 0.5) * 10)
        })
        el.addEventListener('mouseleave', () => {
          rx(0)
          ry(0)
        })
      })

      // Magnetic buttons
      gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' })
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - r.left - r.width / 2) * 0.28)
          yTo((e.clientY - r.top - r.height / 2) * 0.38)
        })
        el.addEventListener('mouseleave', () => {
          xTo(0)
          yTo(0)
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v))
          },
        })
      })
    }, rootRef)
    return () => ctx.revert()
  }, [lang])

  // Animate menu list on tab / language change
  useEffect(() => {
    gsap.fromTo(
      '.menu-item',
      { y: 30, opacity: 0, filter: 'blur(4px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, stagger: 0.07, ease: 'power3.out' },
    )
  }, [tab, lang])

  const navLinks = [
    { href: '#accueil', label: t.nav.home },
    { href: '#histoire', label: t.nav.about },
    { href: '#menu', label: t.nav.menu },
    { href: '#galerie', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ]

  const activeCategory = t.menu.categories.find((c) => c.id === tab) ?? t.menu.categories[0]

  const submitReservation = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const lines = [
      lang === 'fr' ? 'Bonjour Benjamil, je souhaite réserver :' : 'Hello Benjamil, I would like to book:',
      `${t.reservation.name} : ${data.get('name')}`,
      `${t.reservation.date} : ${data.get('date')} · ${t.reservation.time} : ${data.get('time')}`,
      `${t.reservation.guests} : ${data.get('guests')}`,
      data.get('notes') ? `${t.reservation.notes} : ${data.get('notes')}` : '',
    ].filter(Boolean)
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank')
    setReserved(true)
  }

  const inputCls =
    'w-full rounded-xl border border-beige bg-cream px-4 py-3 text-espresso placeholder:text-brown/40 transition'

  return (
    <div ref={rootRef} className="bg-cream font-body text-espresso">
      {/* Scroll progress */}
      <div className="scroll-progress fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-terracotta via-brass to-gold" />

      {/* ---------- PRELOADER ---------- */}
      {!introDone && (
        <div className="preloader pattern-star-dark fixed inset-0 z-[100] flex items-center justify-center bg-espresso">
          <div className="preloader-inner text-center">
            <span className="pre-star inline-block text-gold">
              <StarMark className="h-16 w-16" />
            </span>
            <p className="mt-6 font-display text-4xl tracking-[0.34em] text-cream sm:text-5xl">
              {'BENJAMIL'.split('').map((ch, i) => (
                <span key={i} className="pre-letter inline-block">
                  {ch}
                </span>
              ))}
            </p>
            <p className="mt-3 font-arabic text-2xl text-beige">بن جميل · مراكش</p>
            <div className="mx-auto mt-8 h-px w-52 overflow-hidden bg-cream/15">
              <div className="pre-bar h-full w-full origin-left bg-gold" />
            </div>
          </div>
        </div>
      )}

      {/* ---------- NAV ---------- */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${navHidden ? '-translate-y-full' : 'translate-y-0'} ${
          scrolled ? 'bg-cream/92 shadow-[0_10px_40px_rgba(46,27,18,0.12)] backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#accueil" className="flex items-center gap-3">
            <span className={scrolled ? 'text-brass' : 'text-gold'}>
              <StarMark className="h-9 w-9" />
            </span>
            <span className="leading-none">
              <span className={`block font-display text-2xl tracking-[0.18em] ${scrolled ? 'text-espresso' : 'text-cream'}`}>
                BENJAMIL
              </span>
              <span className={`mt-1 block font-arabic text-base leading-none ${scrolled ? 'text-terracotta' : 'text-beige'}`}>
                بن جميل · مراكش
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-[0.83rem] font-medium tracking-[0.16em] uppercase transition hover:text-brass ${
                  scrolled ? 'text-brown' : 'text-cream/90'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div
              className={`flex overflow-hidden rounded-full border text-[0.78rem] font-semibold tracking-widest ${
                scrolled ? 'border-beige' : 'border-cream/40'
              }`}
            >
              {(['fr', 'en'] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1.5 uppercase transition ${
                    lang === l ? 'bg-brass text-cream' : scrolled ? 'text-brown hover:bg-parchment' : 'text-cream hover:bg-cream/15'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a
              href="#reservation"
              className="hidden rounded-full bg-terracotta px-5 py-2.5 text-[0.83rem] font-semibold tracking-[0.14em] text-cream uppercase shadow-lg shadow-terracotta/30 transition hover:bg-brown sm:block"
            >
              {t.nav.reserve}
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden ${scrolled ? 'text-espresso' : 'text-cream'}`}
            >
              <span className="h-0.5 w-6 bg-current" />
              <span className="h-0.5 w-6 bg-current" />
              <span className="h-0.5 w-6 bg-current" />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-beige/60 bg-cream px-6 py-4 lg:hidden">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 font-display text-lg text-espresso"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setMenuOpen(false)}
              className="mt-3 block rounded-full bg-terracotta py-3 text-center font-semibold tracking-widest text-cream uppercase"
            >
              {t.nav.reserve}
            </a>
          </nav>
        )}
      </header>

      {/* ---------- HERO ---------- */}
      <section id="accueil" className="relative flex min-h-svh items-center overflow-hidden bg-espresso">
        <div className="absolute inset-0 overflow-hidden">
          <img src="images/hero.jpg" alt="Benjamil Marrakech" className="hero-bg-img h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/62 to-espresso/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-espresso/40" />
        </div>
        <ThreeHero />

        <div className="hero-content relative z-10 mx-auto w-full max-w-7xl px-5 pt-32 pb-24 sm:px-8">
          <p className="hero-fade font-arabic text-4xl text-gold sm:text-5xl">{t.hero.arabic}</p>
          <p className="hero-fade eyebrow mt-5 text-beige">{t.hero.eyebrow}</p>
          <h1 className="mt-5 font-display text-[13vw] leading-[1.04] text-cream sm:text-7xl lg:text-8xl">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">{t.hero.titleA}</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line block font-serif2 text-gold italic">{t.hero.titleB}</span>
            </span>
          </h1>
          <p className="hero-fade mt-6 max-w-xl text-lg leading-relaxed font-light text-parchment/95">{t.hero.subtitle}</p>
          <div className="hero-fade mt-10 flex flex-wrap gap-4">
            <a
              href="#menu"
              data-magnetic
              className="btn-shine rounded-full bg-brass px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-espresso uppercase shadow-xl shadow-black/30 transition hover:bg-gold"
            >
              {t.hero.ctaMenu}
            </a>
            <a
              href="#reservation"
              data-magnetic
              className="btn-shine rounded-full border border-cream/50 px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-cream uppercase backdrop-blur-sm transition hover:border-gold hover:text-gold"
            >
              {t.hero.ctaReserve}
            </a>
          </div>
          <p className="hero-fade mt-12 flex items-center gap-3 text-sm tracking-[0.22em] text-beige/90 uppercase">
            <StarMark className="floaty h-4 w-4 text-gold" />
            {t.hero.badge}
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
          <span className="text-[0.68rem] tracking-[0.34em] text-beige uppercase">{t.hero.scroll}</span>
          <span className="scrollhint block h-12 w-px bg-gold" />
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="overflow-hidden border-y border-brass/25 bg-parchment py-4">
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...t.marquee, ...t.marquee].map((word, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className={/[\u0600-\u06FF]/.test(word) ? 'font-arabic text-2xl text-terracotta' : 'font-display tracking-[0.22em] text-brown uppercase'}>
                {word}
              </span>
              <StarMark className="h-3.5 w-3.5 text-brass" />
            </span>
          ))}
        </div>
      </div>

      {/* ---------- ABOUT ---------- */}
      <section id="histoire" className="pattern-star relative overflow-hidden py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <div data-reveal="left" className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div data-img-reveal className="arch gold-frame overflow-hidden shadow-2xl shadow-brown/25">
              <img data-parallax src="images/salon.jpg" alt="Benjamil" className="h-[540px] w-full scale-110 object-cover" />
            </div>
            <div className="absolute -right-4 -bottom-8 hidden w-52 overflow-hidden rounded-2xl border-4 border-cream shadow-2xl sm:block lg:-right-8">
              <img src="images/tea.jpg" alt="Thé à la menthe" className="h-36 w-full object-cover" />
            </div>
            <p className="absolute -top-6 -left-2 font-arabic text-6xl text-brass/30 select-none">ضيافة</p>
          </div>

          <div>
            <div data-reveal>
              <p className="eyebrow text-brass">{t.about.eyebrow}</p>
              <p className="mt-3 font-arabic text-3xl text-terracotta">{t.about.arabic}</p>
              <h2 className="mt-3 font-display text-4xl leading-tight text-espresso sm:text-5xl">{t.about.title}</h2>
              <div className="mt-6 flex items-center gap-3 text-brass">
                <span className="head-line h-px w-14 origin-left bg-brass/60" />
                <StarMark className="h-4 w-4" />
              </div>
            </div>
            <p data-reveal className="mt-7 text-lg leading-relaxed font-light text-brown">
              {t.about.p1}
            </p>
            <p data-reveal className="mt-4 text-lg leading-relaxed font-light text-brown">
              {t.about.p2}
            </p>
            <p data-reveal className="mt-6 font-serif2 text-2xl text-terracotta italic">
              {t.about.signature}
            </p>

            <div data-reveal className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {t.about.stats.map((s) => (
                <div key={s.label} className="border-l-2 border-brass/50 pl-4">
                  <p className="font-display text-4xl text-espresso">
                    <span data-count={s.value}>0</span>
                    <span className="text-brass">{s.suffix}</span>
                  </p>
                  <p className="mt-1 text-sm leading-snug text-brown/80">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SIGNATURES ---------- */}
      <section className="bg-espresso py-24 sm:py-32">
        <div className="pattern-star-dark mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow={t.signatures.eyebrow} arabic={t.signatures.arabic} title={t.signatures.title} dark />
          <div className="grid gap-10 md:grid-cols-3">
            {t.signatures.items.map((dish, i) => (
              <article
                key={dish.name}
                data-reveal="zoom"
                data-tilt
                className={`group ${i === 1 ? 'md:-translate-y-6' : ''}`}
              >
                <div data-img-reveal className="arch-sm gold-frame overflow-hidden">
                  <img
                    src={dish.img}
                    alt={dish.name}
                    className="h-80 w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="px-2 pt-6 text-center">
                  <h3 className="font-display text-2xl text-cream">{dish.name}</h3>
                  <p className="mx-auto mt-3 max-w-xs leading-relaxed font-light text-beige/90">{dish.desc}</p>
                  <p className="mt-4 font-display text-xl text-gold">
                    {dish.price} <span className="text-sm tracking-widest">{t.signatures.currency}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- MENU ---------- */}
      <section id="menu" className="pattern-star py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionHead eyebrow={t.menu.eyebrow} arabic={t.menu.arabic} title={t.menu.title} />

          <div data-reveal className="mb-12 flex flex-wrap justify-center gap-3">
            {t.menu.categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setTab(c.id)}
                className={`rounded-full border px-6 py-2.5 text-sm font-semibold tracking-[0.14em] uppercase transition ${
                  tab === c.id
                    ? 'border-brass bg-brass text-cream shadow-lg shadow-brass/30'
                    : 'border-beige bg-cream/70 text-brown hover:border-brass hover:text-brass'
                }`}
              >
                {c.label} <span className="ml-1 font-arabic text-base normal-case">{c.arabic}</span>
              </button>
            ))}
          </div>

          <div className="rounded-[28px] border border-beige/80 bg-cream/85 p-7 shadow-xl shadow-brown/10 backdrop-blur-sm sm:p-12">
            <p className="mb-8 text-center font-arabic text-4xl text-terracotta">{activeCategory.arabic}</p>
            <ul className="space-y-7">
              {activeCategory.dishes.map((dish) => (
                <li key={dish.name} className="menu-item">
                  <div className="flex items-baseline">
                    <h3 className="font-display text-xl text-espresso sm:text-[1.35rem]">
                      {dish.name}
                      {dish.tag && (
                        <span className="ml-3 rounded-full bg-terracotta/12 px-2.5 py-0.5 align-middle text-[0.65rem] font-sans font-semibold tracking-[0.14em] text-terracotta uppercase">
                          {dish.tag}
                        </span>
                      )}
                    </h3>
                    <span className="leader" />
                    <span className="font-display text-xl whitespace-nowrap text-brass">
                      {dish.price} <span className="text-xs tracking-widest">MAD</span>
                    </span>
                  </div>
                  <p className="mt-1 max-w-xl font-light text-brown/85">{dish.desc}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 border-t border-beige/70 pt-6 text-center text-sm font-light text-brown/75">{t.menu.note}</p>
          </div>
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
      <section id="galerie" className="bg-parchment py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow={t.gallery.eyebrow} arabic={t.gallery.arabic} title={t.gallery.title} />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {GALLERY.map((src, i) => (
              <button
                key={src + i}
                data-reveal
                onClick={() => setLightbox(src)}
                className={`group relative overflow-hidden ${i % 2 === 0 ? 'arch-sm' : 'rounded-2xl lg:mt-10'}`}
              >
                <img src={src} alt={t.gallery.captions[i]} className="h-64 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-80" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/85 to-transparent px-4 pt-12 pb-4 text-left font-display text-cream">
                  {t.gallery.captions[i]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
          <div className="grid gap-8 md:grid-cols-3">
            {t.testimonials.items.map((item) => (
              <figure key={item.name} data-reveal="zoom" data-tilt className="rounded-[24px] border border-beige/80 bg-parchment/60 p-8 transition-shadow hover:shadow-xl hover:shadow-brown/10">
                <div className="flex gap-1 text-brass" aria-label="5/5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7L5.8 21l1.6-7L2 9.2l7.1-.6z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-5 font-serif2 text-[1.35rem] leading-snug text-espresso italic">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-display tracking-wide">{item.name}</p>
                  <p className="text-sm text-brown/70">{item.from}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- RESERVATION ---------- */}
      <section id="reservation" className="relative overflow-hidden bg-espresso py-24 sm:py-32">
        <img src="images/interior.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/70 to-espresso" />
        <div className="pattern-star-dark relative mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHead eyebrow={t.reservation.eyebrow} arabic={t.reservation.arabic} title={t.reservation.title} dark />
          <p data-reveal className="-mt-8 mb-12 text-center text-lg font-light text-beige">
            {t.reservation.subtitle}
          </p>

          {reserved ? (
            <div data-reveal className="rounded-[28px] border border-gold/40 bg-cream p-10 text-center shadow-2xl">
              <StarMark className="mx-auto h-12 w-12 text-brass" />
              <h3 className="mt-5 font-display text-3xl">{t.reservation.successTitle}</h3>
              <p className="mx-auto mt-3 max-w-md font-light text-brown">{t.reservation.successText}</p>
              <button
                onClick={() => setReserved(false)}
                className="mt-7 rounded-full border border-brass px-6 py-2.5 text-sm font-semibold tracking-widest text-brass uppercase transition hover:bg-brass hover:text-cream"
              >
                {t.reservation.again}
              </button>
            </div>
          ) : (
            <form
              data-reveal
              onSubmit={submitReservation}
              className="grid gap-5 rounded-[28px] border border-gold/30 bg-cream p-7 shadow-2xl sm:grid-cols-2 sm:p-10"
            >
              <label className="block">
                <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-brown uppercase">{t.reservation.name}</span>
                <input required name="name" className={inputCls} placeholder="Fatima Zahra" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-brown uppercase">{t.reservation.phone}</span>
                <input required name="phone" type="tel" className={inputCls} placeholder="+212 6 XX XX XX XX" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-brown uppercase">{t.reservation.date}</span>
                <input required name="date" type="date" min={new Date().toISOString().split('T')[0]} className={inputCls} />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-brown uppercase">{t.reservation.time}</span>
                <select required name="time" className={inputCls} defaultValue="20:00">
                  {['12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'].map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-brown uppercase">{t.reservation.guests}</span>
                <select required name="guests" className={inputCls} defaultValue="2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {t.reservation.guestsSuffix}
                    </option>
                  ))}
                  <option value="9+">9+ {t.reservation.guestsSuffix}</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs font-semibold tracking-[0.18em] text-brown uppercase">{t.reservation.notes}</span>
                <textarea name="notes" rows={3} className={`${inputCls} resize-none`} />
              </label>
              <button
                type="submit"
                className="rounded-full bg-terracotta py-4 text-sm font-semibold tracking-[0.18em] text-cream uppercase shadow-lg shadow-terracotta/30 transition hover:bg-brown sm:col-span-2"
              >
                {t.reservation.submit}
              </button>
              <p className="text-center text-sm text-brown/75 sm:col-span-2">
                {t.reservation.orCall} :{' '}
                <a href={CONTACT.phoneHref} className="font-semibold text-terracotta hover:underline">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="pattern-star py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow={t.contact.eyebrow} arabic={t.contact.arabic} title={t.contact.title} />
          <div className="grid items-stretch gap-10 lg:grid-cols-5">
            <div data-reveal="left" data-img-reveal className="arch-sm gold-frame relative overflow-hidden lg:col-span-3">
              <img data-parallax src="images/interior.jpg" alt="Benjamil Marrakech" className="h-full min-h-[380px] w-full scale-110 object-cover" />
            </div>
            <div data-reveal className="flex flex-col justify-center gap-8 lg:col-span-2">
              {[
                { label: t.contact.addressLabel, value: t.contact.address },
                { label: t.contact.hoursLabel, value: t.contact.hours },
                { label: t.contact.phoneLabel, value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
                { label: t.contact.emailLabel, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
              ].map((row) => (
                <div key={row.label} className="border-l-2 border-brass/50 pl-5">
                  <p className="eyebrow text-brass">{row.label}</p>
                  {row.href ? (
                    <a href={row.href} className="mt-2 block font-display text-2xl text-espresso transition hover:text-terracotta">
                      {row.value}
                    </a>
                  ) : (
                    <p className="mt-2 font-display text-2xl text-espresso">{row.value}</p>
                  )}
                </div>
              ))}
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit rounded-full bg-espresso px-7 py-3 text-sm font-semibold tracking-[0.16em] text-cream uppercase transition hover:bg-terracotta"
              >
                {t.contact.directions}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="pattern-star-dark bg-ink py-16 text-cream">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <StarMark className="mx-auto h-11 w-11 text-gold" />
          <p className="mt-5 font-display text-3xl tracking-[0.22em]">BENJAMIL</p>
          <p className="mt-2 font-arabic text-2xl text-beige">بن جميل · مراكش</p>
          <p className="mx-auto mt-5 max-w-md font-light text-beige/85">{t.footer.tagline}</p>
          <nav className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm tracking-[0.16em] text-cream/80 uppercase transition hover:text-gold">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mx-auto mt-10 h-px max-w-xl bg-gradient-to-r from-transparent via-brass/60 to-transparent" />
          <p className="mt-8 text-sm text-beige/70">
            © {new Date().getFullYear()} Benjamil · {t.footer.rights} · {t.footer.madeWith} ✦
          </p>
        </div>
      </footer>

      {/* ---------- LIGHTBOX ---------- */}
      {lightbox && (
        <button
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/92 p-5 backdrop-blur-sm"
          aria-label="Close"
        >
          <img src={lightbox} alt="" className="max-h-[88svh] max-w-full rounded-2xl border border-gold/40 object-contain shadow-2xl" />
        </button>
      )}
    </div>
  )
}
