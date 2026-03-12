import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { site } from '../siteConfig'

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)

  const prev = () => {
    setDir(-1)
    setIndex((i) => (i - 1 + site.testimonials.length) % site.testimonials.length)
  }
  const next = () => {
    setDir(1)
    setIndex((i) => (i + 1) % site.testimonials.length)
  }

  const t = site.testimonials[index]

  return (
    <section
      id="testimonios"
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${site.images.meeting}')` }}
      />
      <div className="absolute inset-0 z-[1] bg-[#0A0A0A]/92" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent z-[2]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent z-[2]" />

      <div className="relative z-[3] max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Testimonios
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-16"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Lo Que Dicen
            <br />
            <span className="text-[#C9A84C]">Nuestros Clientes</span>
          </h2>
        </motion.div>

        {/* Testimonial card */}
        <div className="relative min-h-[260px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-4"
            >
              {/* Big quote mark */}
              <span
                className="text-[8rem] leading-none text-[#C9A84C]/20 select-none mb-0 -mt-8"
                style={{ fontFamily: 'var(--font-heading)' }}
                aria-hidden="true"
              >
                "
              </span>
              <p className="text-lg md:text-xl text-white leading-relaxed -mt-8 mb-8 max-w-2xl italic font-light">
                "{t.quote}"
              </p>
              <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-px bg-[#C9A84C] mb-3" />
                <p
                  className="text-sm font-semibold text-[#C9A84C]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {t.author}
                </p>
                <p className="text-xs text-[#9A9A9A] tracking-wider">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-8 mt-8">
          <button
            onClick={prev}
            className="w-12 h-12 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-black transition-all duration-300"
            aria-label="Anterior"
          >
            <FiChevronLeft />
          </button>
          <div className="flex gap-2">
            {site.testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDir(i > index ? 1 : -1); setIndex(i) }}
                className={`w-2 h-2 transition-all duration-300 ${
                  i === index ? 'bg-[#C9A84C] w-8' : 'bg-white/20'
                }`}
                aria-label={`Ir a testimonio ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-12 h-12 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-black transition-all duration-300"
            aria-label="Siguiente"
          >
            <FiChevronRight />
          </button>
        </div>

        <p className="mt-10 text-xs text-[#9A9A9A]/50 italic">
          * Testimonios de ejemplo. Reemplazar con testimonios reales y autorizados por los clientes.
        </p>
      </div>
    </section>
  )
}
