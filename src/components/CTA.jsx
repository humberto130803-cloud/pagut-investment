import { motion } from 'framer-motion'
import { FiArrowRight, FiMail } from 'react-icons/fi'

export default function CTA() {
  return (
    <section
      id="contacto"
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920&q=80&auto=format&fit=crop)',
        }}
      />
      <div className="absolute inset-0 z-[1] bg-[#C9A84C]/90" />

      <div className="relative z-[2] max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p
            className="text-black/60 text-xs tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Comencemos Hoy
          </p>
          <h2
            className="text-4xl md:text-6xl font-black text-black leading-tight mb-8"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ¿Listo para Llevar
            <br />
            su Patrimonio al
            <br />
            Siguiente Nivel?
          </h2>
          <p className="text-black/70 max-w-lg mx-auto mb-12 leading-relaxed text-lg">
            Agende una consulta estratégica inicial sin costo y sin compromiso.
            Nuestro equipo está listo para escucharle.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:contacto@pagutinvestment.com"
              className="inline-flex items-center gap-3 px-10 py-4 bg-black text-white text-sm font-semibold tracking-widest uppercase hover:bg-[#0A0A0A] transition-all duration-300 group"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <FiMail />
              Escribir Mensaje
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <p className="mt-8 text-black/50 text-xs">
            Toda comunicación es estrictamente confidencial.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
