export function CTA() {
  return (
    <section id="contato" className="py-20 px-[5%]">
      <div className="max-w-4xl mx-auto">
        <div
          className="min-h-40 rounded-lg border border-blue-400/20 bg-gradient-to-r from-slate-900/95 to-slate-950/95 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 12% 50%, rgba(0, 153, 255, .2), transparent 20%)
            `,
          }}
        >
          {/* Rocket emoji */}
          <div className="text-7xl md:text-8xl drop-shadow-lg text-blue-400">🚀</div>

          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <small className="text-blue-400 font-black tracking-widest text-xs">
              VAMOS CRIAR ALGO INCRÍVEL?
            </small>
            <h2 className="text-2xl md:text-3xl font-black mt-2 leading-tight uppercase tracking-tighter">
              Fale comigo e leve sua marca
              <br />
              para o <span className="text-blue-400">próximo nível!</span>
            </h2>
          </div>

          {/* CTA Action */}
          <div className="text-center">
            <a
              href="https://wa.me/5532998076315"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-4 bg-gradient-to-r from-blue-400 to-cyan-400 text-slate-900 font-bold rounded-lg hover:-translate-y-0.5 transition-all hover:shadow-lg hover:shadow-blue-500/50 whitespace-nowrap"
            >
              ☏ Falar no WhatsApp
            </a>
            <p className="text-gray-400 text-sm mt-3">Resposta rápida garantida!</p>
          </div>
        </div>
      </div>
    </section>
  )
}
