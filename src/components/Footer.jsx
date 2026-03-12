import { FiMail, FiMapPin, FiExternalLink } from 'react-icons/fi'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/20">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <span
                className="block text-[#C9A84C] tracking-[0.2em] text-xs uppercase"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Pagut
              </span>
              <span
                className="block text-white tracking-[0.15em] text-2xl font-bold uppercase"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Investment
              </span>
            </div>
            <p className="text-xs text-[#9A9A9A] leading-relaxed max-w-xs">
              Consultoría estratégica de alto nivel para empresarios e inversionistas
              en Panamá y la región latinoamericana.
            </p>
            <div className="mt-6 h-px w-16 bg-[#C9A84C]/40" />
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                ['Inicio', '#inicio'],
                ['Nosotros', '#nosotros'],
                ['Servicios', '#servicios'],
                ['Testimonios', '#testimonios'],
                ['FAQ', '#faq'],
                ['Contacto', '#contacto'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-xs text-[#9A9A9A] hover:text-[#C9A84C] transition-colors duration-300 tracking-wider uppercase"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs tracking-widest uppercase text-[#C9A84C] mb-5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-[#C9A84C] text-sm mt-0.5 flex-shrink-0" />
                <span className="text-xs text-[#9A9A9A] leading-relaxed">
                  Panamá, República de Panamá
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FiMail className="text-[#C9A84C] text-sm mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contacto@pagutinvestment.com"
                  className="text-xs text-[#9A9A9A] hover:text-[#C9A84C] transition-colors"
                >
                  contacto@pagutinvestment.com
                </a>
              </li>
            </ul>

            <div className="mt-8 p-4 border border-[#C9A84C]/10 bg-[#1C1C1E]">
              <p className="text-xs text-[#9A9A9A]/70 leading-relaxed">
                Toda comunicación con Pagut Investment es estrictamente confidencial.
                Los servicios ofrecidos están sujetos a los marcos regulatorios de la
                República de Panamá.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9A9A9A]">
            © {year} Pagut Investment. Todos los derechos reservados.
          </p>
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#9A9A9A] hover:text-[#C9A84C] transition-colors"
          >
            Desarrollado por Axiom Software & AI Solutions
            <FiExternalLink className="text-xs" />
          </a>
        </div>
      </div>
    </footer>
  )
}
