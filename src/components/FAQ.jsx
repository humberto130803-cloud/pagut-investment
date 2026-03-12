import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiMinus } from 'react-icons/fi'
import { site } from '../siteConfig'

function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/10 last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-6 py-6 text-left group"
      >
        <span
          className="text-sm md:text-base text-white group-hover:text-[#C9A84C] transition-colors duration-300 leading-snug"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {q}
        </span>
        <span className="flex-shrink-0 mt-0.5 w-6 h-6 border border-[#C9A84C]/40 flex items-center justify-center text-[#C9A84C] group-hover:bg-[#C9A84C] group-hover:text-black transition-all duration-300">
          {isOpen ? <FiMinus className="text-xs" /> : <FiPlus className="text-xs" />}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-sm text-[#9A9A9A] leading-relaxed pl-0 border-l-2 border-[#C9A84C]/40 pl-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="py-28 bg-[#1C1C1E]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Preguntas Frecuentes
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Respuestas
            <br />
            <span className="text-[#C9A84C]">a Sus Dudas</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border border-white/10 bg-[#0A0A0A]/50 px-8 py-4"
        >
          {site.faq.map((item, i) => (
            <FAQItem
              key={i}
              q={item.q}
              a={item.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
