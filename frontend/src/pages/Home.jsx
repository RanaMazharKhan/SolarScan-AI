import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useReducedMotion, animate, AnimatePresence } from 'framer-motion'
import Reveal, { Arrow } from '../components/Reveal'

const DEFECTS = [
  { img: '/images/defect-dust.jpg', tag: 'RGB', title: 'Dust Soiling',
    text: 'Dust layers quietly cut generation. SolarScan spots soiling before your bill does.' },
  { img: '/images/defect-bird.jpg', tag: 'RGB', title: 'Bird Droppings',
    text: 'Droppings shade cells and create hot spots. See exactly where cleaning matters most.' },
  { img: '/images/defect-crack.jpg', tag: 'RGB', title: 'Cracks',
    text: 'Hairline cracks from hail or handling, found from a single close-up photo.' },
  { img: '/images/defect-physical.jpg', tag: 'RGB', title: 'Physical Damage',
    text: 'Broken glass, bent frames and impact damage, flagged with clear locations.' },
  { img: '/images/defect-electrical.jpg', tag: 'RGB', title: 'Electrical Damage',
    text: 'Burn marks and discolouration that point to failing cells and connections.' },
  { img: '/images/defect-hotspot.jpg', tag: 'THERMAL', thermal: true, title: 'Hotspots',
    text: 'Thermal images reveal overheating cells invisible to the naked eye.' },
]

const SERVICES = [
  { n: '01', title: 'RGB Defect Detection',
    text: 'Upload a normal phone photo. AI checks for dust, bird droppings, cracks and electrical damage.' },
  { n: '02', title: 'Thermal Hotspot Analysis',
    text: 'Add a thermal camera image to reveal hotspots and overheating cells before they fail.' },
  { n: '03', title: 'Panel Health Report',
    text: 'A clear health score with findings and practical fix-it steps for every inspection.' },
  { n: '04', title: 'For Technicians & Companies',
    text: 'Faster rooftop checks and client-ready reports for solar professionals and fleets.' },
]

const FAQS = [
  { q: 'Is SolarScan really free?',
    a: 'Yes. Both the RGB photo scan and the thermal scan are completely free for every home. Create an account and start scanning — no card required.' },
  { q: 'What photo do I need?',
    a: 'One clear photo of your panels from a phone, camera or drone. A close, straight-on shot in daylight works best. No drone is required.' },
  { q: 'What does SolarScan detect?',
    a: 'Dust soiling, bird droppings, cracks, physical damage and electrical damage from RGB photos, plus hotspots from thermal images.' },
  { q: 'How long does a scan take?',
    a: 'Upload a photo and the AI inspection runs in under a minute. You get a health score, the defects found and what to do next.' },
  { q: 'Do I need a thermal camera?',
    a: 'No. The RGB scan works with any normal photo. If you do have thermal images, adding them gives an even deeper check for hotspots.' },
  { q: 'Who can use SolarScan?',
    a: 'Homeowners, technicians and solar companies across Pakistan — anyone who wants to know the real health of their panels.' },
]

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration: 1.4, ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, reduce])
  return <span ref={ref}>{value}{suffix}</span>
}

function FaqItem({ item, open, onToggle }) {
  return (
    <div className={'faq-item' + (open ? ' open' : '')}>
      <button type="button" className="faq-q" onClick={onToggle} aria-expanded={open}>
        {item.q}
        <span className="faq-plus" aria-hidden="true">+</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="faq-a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <p>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const heroParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const heroChild = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0)
  const reduce = useReducedMotion()

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <motion.div variants={reduce ? undefined : heroParent} initial="hidden" animate="show">
            <motion.span className="eyebrow" variants={heroChild}>
              AI Solar Inspection — Built for Pakistan
            </motion.span>
            <motion.h1 variants={heroChild}>
              Your panels, inspected by <span className="copper">artificial intelligence.</span>
            </motion.h1>
            <motion.p className="lead" variants={heroChild}>
              One photo from your phone, camera or drone. SolarScan detects dust, cracks,
              bird droppings and hotspots — and gives you a clear panel health score in
              under a minute. Both scans are completely free.
            </motion.p>
            <motion.div className="hero-actions" variants={heroChild}>
              <Link className="btn btn-primary" to="/register">Scan my panels <Arrow /></Link>
              <a className="btn btn-outline" href="#how-it-works">See how it works</a>
            </motion.div>
            <motion.p className="hero-note" variants={heroChild}>
              <span aria-hidden="true">✦</span> No drone required · RGB + Thermal · Free for every home
            </motion.p>
          </motion.div>
          <motion.div
            className="hero-media"
            initial={reduce ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          >
            <img src="/images/hero-dusty.jpg" alt="Rooftop solar panels inspected by SolarScan AI" />
            <div className="glass-card">
              <span className="free-chip">Free</span>
              <h4>RGB + Thermal Analysis</h4>
              <p>Free for every home. Upload a photo, get a health score and fix-it steps.</p>
            </div>
          </motion.div>
        </div>
        <div className="hero-watermark" aria-hidden="true">SOLARSCAN</div>
      </section>

      {/* What SolarScan does */}
      <section className="section" id="how-it-works">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">What SolarScan does</span>
            <h2 className="section-title">One photo in. One health score out.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">
              Create an inspection, add RGB or thermal images, and SolarScan checks them for
              dust, bird droppings, cracks, electrical damage and hotspots — then tells you
              exactly what to fix first.
            </p>
            <div className="chip-row">
              <span className="chip">AI defect detection</span>
              <span className="chip">Thermal ready</span>
              <span className="chip">Health score</span>
              <span className="chip">Fix-it steps</span>
            </div>
            <Link className="btn btn-primary" to="/register">Start a free scan <Arrow /></Link>
          </Reveal>
        </div>
        <div className="wrap" style={{ marginTop: 64 }}>
          <Reveal className="process-row">
            <span className="process-pill pill-copper"><small>01</small> Upload</span>
            <span className="process-arrow" aria-hidden="true">→</span>
            <span className="process-pill pill-black"><small>02</small> AI detects</span>
            <span className="process-arrow" aria-hidden="true">→</span>
            <span className="process-pill pill-outline"><small>03</small> Report</span>
          </Reveal>
        </div>
      </section>

      {/* Defects */}
      <section className="section section-soft">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Defect detection</span>
            <h2 className="section-title">Six defects, one scan.</h2>
            <p className="lead">
              From everyday dust on Lahore rooftops to hidden thermal hotspots — one
              inspection covers the problems that quietly steal your generation.
            </p>
          </Reveal>
          <div className="defect-grid">
            {DEFECTS.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 0.08}>
                <article className="defect-card">
                  <img src={d.img} alt={d.title + ' on a solar panel'} loading="lazy" />
                  <div className="defect-body">
                    <span className={'tag' + (d.thermal ? ' tag-thermal' : '')}>{d.tag}</span>
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Services</span>
            <h2 className="section-title">What SolarScan does best</h2>
          </Reveal>
          <div style={{ marginTop: 40 }}>
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05}>
                <div className="service-row">
                  <span className="service-num">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                  <Link className="arrow-circle" to="/register" aria-label={'Start with ' + s.title}>↗</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats band — honest numbers only */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="stats-band">
            <span className="eyebrow">Why SolarScan</span>
            <h2>Proof in the inspection, not the words.</h2>
            <div className="stats-grid">
              <div>
                <div className="stat-num"><CountUp to={6} /></div>
                <div className="stat-label">Defect types detected in one scan</div>
              </div>
              <div>
                <div className="stat-num"><CountUp to={2} /></div>
                <div className="stat-label">Scan types — RGB and thermal, both free</div>
              </div>
              <div>
                <div className="stat-num"><CountUp to={100} /></div>
                <div className="stat-label">Point panel health score on every report</div>
              </div>
              <div>
                <div className="stat-num">100<span className="copper">%</span></div>
                <div className="stat-label">Free for homes — no card, no hidden charges</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Both scans free */}
      <section className="section section-soft" style={{ paddingTop: 96 }}>
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Pricing</span>
            <h2 className="section-title">Both scans, completely free.</h2>
            <p className="lead">No per-photo charges and no card required. Pick a scan and start today.</p>
          </Reveal>
          <div className="free-grid">
            <Reveal>
              <article className="free-card">
                <span className="free-chip">Free</span>
                <h3>RGB Photo Analysis</h3>
                <div className="free-price">Free <span>forever</span></div>
                <ul>
                  <li>Unlimited RGB panel scans</li>
                  <li>Dust, bird droppings, cracks &amp; electrical damage</li>
                  <li>Panel health score</li>
                  <li>Clear fix-it steps</li>
                </ul>
                <Link className="btn btn-primary" to="/register">Start RGB scan <Arrow /></Link>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="free-card dark">
                <span className="free-chip">Free</span>
                <h3>Thermal Photo Analysis</h3>
                <div className="free-price">Free <span>forever</span></div>
                <ul>
                  <li>Unlimited thermal panel scans</li>
                  <li>Hotspot and overheating-cell detection</li>
                  <li>Combine with RGB in one inspection</li>
                  <li>Panel health score</li>
                </ul>
                <Link className="btn btn-light" to="/register">Start thermal scan <Arrow /></Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="wrap split">
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Questions, answered.</h2>
            <p className="lead">Everything you need to know before your first free scan.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              {FAQS.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
