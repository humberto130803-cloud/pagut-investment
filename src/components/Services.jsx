import { motion } from 'framer-motion'
import {
  FiBriefcase, FiTrendingUp, FiGlobe, FiShield,
  FiHome, FiCheckCircle, FiDollarSign, FiUsers,
} from 'react-icons/fi'
import { site } from '../siteConfig'

const iconMap = {
  FiBriefcase, FiTrendingUp, FiGlobe, FiShield,
  FiHome, FiCheckCircle, FiDollarSign, FiUsers,
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('${site.images.charts}')` }}
      />
      <div className="absolute inset-0 z-[1] bg-[#0A0A0A]/95" />

      <div className="relative z-[2] max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Áreas de Práctica
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Servicios Especializados
          </h2>
          <p className="mt-4 text-[#9A9A9A] max-w-xl mx-auto leading-relaxed">
            Soluciones integrales diseñadas para proteger, crecer y perpetuar el patrimonio
            de nuestros clientes con la mayor rigurosidad técnica.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {site.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group relative border border-white/5 bg-[#1C1C1E]/80 backdrop-blur-sm p-8 hover:border-[#C9A84C]/50 hover:bg-[#1C1C1E] transition-all duration-400 cursor-default"
              >
                {/* Gold top border on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C9A84C] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

                <div className="mb-5 inline-flex items-center justify-center w-12 h-12 border border-[#C9A84C]/30 group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/10 transition-all duration-300">
                  {Icon && <Icon className="text-[#C9A84C] text-xl" />}
                </div>

                <h3
                  className="text-sm font-semibold text-white mb-3 leading-snug"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {service.title}
                </h3>

                <p className="text-xs text-[#9A9A9A] leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
