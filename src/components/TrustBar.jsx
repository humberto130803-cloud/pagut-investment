import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { site } from '../siteConfig'

function Counter({ value, suffix, label, inView }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = value
    const duration = 2000
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex items-baseline gap-1">
        <span
          className="text-4xl md:text-5xl font-black text-[#C9A84C]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {count}
        </span>
        <span className="text-xl md:text-2xl font-bold text-[#C9A84C]" style={{ fontFamily: 'var(--font-heading)' }}>
          {suffix}
        </span>
      </div>
      <p className="mt-2 text-xs tracking-widest text-[#9A9A9A] uppercase">{label}</p>
    </div>
  )
}

export default function TrustBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="resultados"
      ref={ref}
      className="relative py-20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${site.images.buildings}')` }}
      />
      <div className="absolute inset-0 z-[1] bg-[#0A0A0A]/90" />

      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent z-[2]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent z-[2]" />

      <div className="relative z-[3] max-w-6xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs tracking-[0.4em] text-[#C9A84C] uppercase mb-12"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Trayectoria que Respalda
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {site.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                inView={inView}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center text-xs text-[#9A9A9A]/60 italic"
        >
          * Cifras estimadas. Confirmar datos exactos con el cliente.
        </motion.p>
      </div>
    </section>
  )
}
