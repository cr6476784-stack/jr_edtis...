export function Footer() {
  return (
    <footer id="sobre" className="border-t border-blue-500/10 py-16 px-[5%] bg-slate-950/50">
      <div className="max-w-6xl mx-auto">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black tracking-tighter mb-4">
              Jr_<span className="text-blue-400 italic">edtis</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Edição de vídeos e design com criatividade e estratégia para resultados reais.
            </p>
            <div className="flex gap-3">
              {['◎', '▶', '♪', '☏'].map((icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Navegação</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {['Início', 'Serviços', 'Portfólio', 'Sobre', 'Depoimentos', 'Contato'].map((item) => (
                <li key={item} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Serviços</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              {['Edição de Vídeos', 'Motion Design', 'Design Gráfico', 'Social Media'].map((item) => (
                <li key={item} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Contato</h4>
            <div className="space-y-3 text-gray-400 text-sm">
              <p>(32) 99807-6315</p>
              <p>✉ contato@jr-edtis.com</p>
              <p>⌖ Guarará - MG, Brasil</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 text-center text-gray-500 text-sm">
          © 2026 Jr_edtis. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
