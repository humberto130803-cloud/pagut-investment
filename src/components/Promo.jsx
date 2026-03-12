import { motion } from 'framer-motion'
import { FiArrowRight, FiCalendar } from 'react-icons/fi'

export default function Promo() {
  return (
    <section className="py-24 bg-[#1C1C1E]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative border border-[#C9A84C]/30 p-12 md:p-16 text-center"
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#C9A84C]" />
          <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-[#C9A84C]" />
          <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-[#C9A84C]" />
          <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#C9A84C]" />

          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2 bg-[#C9A84C]/10 border border-[#C9A84C]/30">
            <FiCalendar className="text-[#C9A84C] text-sm" />
            <span
              className="text-[#C9A84C] text-xs tracking-widest uppercase"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Oferta Especial
            </span>
          </div>

          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Consulta Estratégica Inicial
            <br />
            <span className="text-[#C9A84C]">Sin Costo</span>
          </h2>

          <p className="text-[#9A9A9A] max-w-xl mx-auto mb-10 leading-relaxed">
            Compartamos su visión empresarial. En una sesión inicial confidencial,
            evaluamos sus objetivos y presentamos las mejores estrategias disponibles
            para su caso específico — sin compromiso y sin costo alguno.
          </p>

          <a
            href="#contacto"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#C9A84C] text-black text-sm font-semibold tracking-widest uppercase hover:bg-[#E8C97A] transition-all duration-300 group"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Agendar Consulta
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <p className="mt-6 text-xs text-[#9A9A9A]/60 italic">
            Consulta sujeta a disponibilidad. Completamente confidencial.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
