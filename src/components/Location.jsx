import { motion } from 'framer-motion'
import { FiMapPin, FiGlobe } from 'react-icons/fi'

export default function Location() {
  return (
    <section className="py-28 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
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
                Ubicación
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Presencia en el
              <br />
              <span className="text-[#C9A84C]">Centro Financiero</span>
              <br />
              de las Américas
            </h2>

            <p className="text-[#9A9A9A] leading-relaxed mb-8">
              Desde Panamá, uno de los hubs financieros y comerciales más importantes del
              hemisferio occidental, ofrecemos servicios con alcance regional e internacional.
              Nuestra posición estratégica nos permite operar con ventajas únicas de jurisdicción,
              conectividad global y acceso a mercados de capitales.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-8 h-8 border border-[#C9A84C]/40 flex items-center justify-center">
                  <FiMapPin className="text-[#C9A84C] text-sm" />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold text-white mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Dirección
                  </p>
                  <p className="text-sm text-[#9A9A9A]">Panamá, República de Panamá</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex-shrink-0 w-8 h-8 border border-[#C9A84C]/40 flex items-center justify-center">
                  <FiGlobe className="text-[#C9A84C] text-sm" />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold text-white mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Alcance
                  </p>
                  <p className="text-sm text-[#9A9A9A]">
                    Latinoamérica · América del Norte · Europa
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-5 border border-[#C9A84C]/20 bg-[#1C1C1E]">
              <p className="text-xs text-[#9A9A9A] leading-relaxed">
                <span className="text-[#C9A84C] font-semibold">Nota legal:</span> Si la firma ofrece
                servicios regulados de gestión de inversiones, operamos bajo las normativas de la
                Superintendencia del Mercado de Valores de Panamá (SMV) y demás organismos
                pertinentes. Consulte nuestro equipo para información sobre autorizaciones y alcances regulatorios.
              </p>
            </div>
          </motion.div>

          {/* Map image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
              <img
                src="/maps_photo.jpg"
                alt="Ubicación Pagut Investment en Panamá"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
              <div className="absolute inset-0 border border-[#C9A84C]/20" />

              {/* Location pin overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-[#C9A84C] shadow-lg shadow-[#C9A84C]/50 animate-pulse" />
                  <div className="w-px h-6 bg-[#C9A84C]" />
                  <div className="px-3 py-1 bg-[#C9A84C] text-black text-xs font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Panamá
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 w-full h-full border border-[#C9A84C]/20 z-[-1]" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
