export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen pt-32 pb-16 px-[5%] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center overflow-hidden border-b border-blue-500/10"
      style={{
        backgroundImage: `
          radial-gradient(circle at 78% 18%, rgba(0, 145, 255, .24), transparent 28%),
          radial-gradient(circle at 15% 45%, rgba(0, 145, 255, .10), transparent 30%)
        `,
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/98 via-slate-950/76 to-slate-950/10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <span className="inline-block px-3.5 py-2.5 border border-blue-400/20 rounded-lg text-blue-400 text-xs font-black tracking-widest bg-blue-400/5 mb-6">
          EDIÇÃO DE VÍDEOS & DESIGN
        </span>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tighter mb-6 uppercase">
          Transformo ideias
          <br />
          em conteúdos que
          <br />
          <span className="text-blue-400">impulsionam.</span>
        </h1>

        <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-lg">
          Edição de vídeos, motion design, artes gráficas e muito mais para destacar sua marca nas redes sociais.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <a
            href="#contato"
            className="px-6 py-4 bg-gradient-to-r from-blue-400 to-cyan-400 text-slate-900 font-bold rounded-lg hover:-translate-y-0.5 transition-all hover:shadow-lg hover:shadow-blue-500/50 inline-flex items-center justify-center"
          >
            Solicitar Orçamento ↗
          </a>
          <a
            href="#portfolio"
            className="px-6 py-4 border border-blue-400/50 text-white font-bold rounded-lg hover:-translate-y-0.5 transition-all hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/30 inline-flex items-center justify-center"
          >
            ▷ Ver Portfólio
          </a>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex gap-3 items-start">
            <div className="text-2xl">⚡</div>
            <div>
              <strong className="block text-sm">Entrega Rápida</strong>
              <small className="text-gray-400 text-xs">Prazo otimizado</small>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="text-2xl">☆</div>
            <div>
              <strong className="block text-sm">Alta Qualidade</strong>
              <small className="text-gray-400 text-xs">Padrão Profissional</small>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <div className="text-2xl">♢</div>
            <div>
              <strong className="block text-sm">Satisfação Garantida</strong>
              <small className="text-gray-400 text-xs">Revisões Inclusas</small>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Art */}
      <div className="relative hidden lg:block">
        <div className="relative w-full h-96 rounded-2xl overflow-hidden border border-blue-400/20 bg-gradient-to-br from-slate-900 to-slate-950 shadow-2xl shadow-blue-500/20">
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px),
                linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px)
              `,
              backgroundSize: '45px 45px',
              transform: 'perspective(700px) rotateY(-11deg)',
            }}
          />

          {/* Big brand text */}
          <div className="absolute right-8 top-12 text-9xl font-black leading-none tracking-tighter text-shadow">
            <div className="text-white">Jr</div>
            <div className="text-blue-400 italic">edtis</div>
          </div>

          {/* Tools sidebar */}
          <div className="absolute left-6 top-12 flex gap-4 flex-col">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-14 h-14 border border-blue-400/30 rounded-xl flex items-center justify-center text-blue-200 font-bold bg-blue-400/10 shadow-lg shadow-blue-500/20"
              >
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>

          {/* Timeline bottom */}
          <div className="absolute bottom-6 left-8 right-8 flex gap-1">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="flex-1 h-1.5 rounded-sm"
                style={{
                  background: `rgba(0, 153, 255, ${0.3 + i * 0.08})`,
                }}
              />
            ))}
          </div>

          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  )
}
