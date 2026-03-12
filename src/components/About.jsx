import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { site } from '../siteConfig'

const values = [
  { label: 'Confidencialidad', desc: 'Máxima discreción en cada operación y relación con el cliente.' },
  { label: 'Solidez', desc: 'Fundamentos sólidos en análisis, derecho y finanzas corporativas.' },
  { label: 'Visión Global', desc: 'Perspectiva internacional con conocimiento profundo del mercado panameño.' },
  { label: 'Resultados', desc: 'Comprometidos con el rendimiento medible y el éxito de cada cliente.' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-28 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: '4/5' }}
            >
              <img
                src={site.images.about}
                alt="Equipo Pagut Investment"
                className="w-full h-full object-cover grayscale contrast-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#C9A84C]/10 to-transparent mix-blend-overlay" />
            </div>
            {/* Gold frame accent */}
            <div className="absolute -bottom-4 -right-4 w-3/4 h-3/4 border border-[#C9A84C]/30 z-[-1]" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-[#C9A84C]/60" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-[#C9A84C]" />
              <span
                className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Quiénes Somos
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Su Socio Estratégico
              <br />
              <span className="text-[#C9A84C]">en el Hub Financiero</span>
              <br />
              de las Américas
            </h2>

            <p className="text-[#9A9A9A] leading-relaxed mb-6">
              Pagut Investment es una firma de consultoría estratégica e inversiones con presencia en
              Panamá, uno de los centros financieros más dinámicos de Latinoamérica. Combinamos
              experiencia técnica, rigor analítico y una red de contactos de alto nivel para
              ofrecer soluciones de valor real a nuestros clientes.
            </p>

            <p className="text-[#9A9A9A] leading-relaxed mb-10">
              Nuestro enfoque es el de un socio estratégico de confianza — no un prestador de servicios
              transaccional. Cada cliente recibe atención personalizada, estructuras hechas a medida y
              un seguimiento continuo orientado a resultados medibles.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border-l-2 border-[#C9A84C]/40 pl-4 py-1"
                >
                  <p
                    className="text-sm font-semibold text-white mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {v.label}
                  </p>
                  <p className="text-xs text-[#9A9A9A] leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>

            <a
              href="#contacto"
              className="inline-flex items-center gap-3 text-sm text-[#C9A84C] tracking-widest uppercase hover:gap-5 transition-all duration-300 group"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Iniciar Conversación
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
