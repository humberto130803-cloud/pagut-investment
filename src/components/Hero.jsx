import { motion } from 'framer-motion'
import { site } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex flex-col items-center justify-center overflow-hidden isolate"
      style={{
        minHeight: '100dvh',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${site.images.hero}')` }}
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/80 via-black/60 to-[#0A0A0A]" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/40 via-transparent to-black/40" />

      {/* Gold horizontal rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent z-[3]" />

      {/* Content */}
      <div className="relative z-[4] text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center justify-center gap-4"
        >
          <div className="h-px w-16 bg-[#C9A84C]" />
          <span
            className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            República de Panamá
          </span>
          <div className="h-px w-16 bg-[#C9A84C]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight mb-4"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Estrategia.
          <br />
          <span className="text-[#C9A84C]">Inversión.</span>
          <br />
          Resultados.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 text-base md:text-lg text-[#9A9A9A] max-w-2xl mx-auto leading-relaxed tracking-wide"
        >
          Consultoría estratégica de alto nivel para empresarios, inversionistas
          y grupos familiares que buscan un socio de confianza en Panamá.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contacto"
            className="px-10 py-4 bg-[#C9A84C] text-black text-sm font-semibold tracking-widest uppercase hover:bg-[#E8C97A] transition-all duration-300"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Consulta Sin Costo
          </a>
          <a
            href="#servicios"
            className="px-10 py-4 border border-white/30 text-white text-sm tracking-widest uppercase hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Nuestros Servicios
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[4] flex flex-col items-center gap-2"
      >
        <span className="text-[#C9A84C] text-xs tracking-widest uppercase" style={{ fontFamily: 'var(--font-heading)' }}>
          Descubrir
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-[#C9A84C] to-transparent"
        />
      </motion.div>
    </section>
  )
}
