export function Services() {
  const services = [
    {
      icon: '▶',
      title: 'Edição de Vídeos',
      description: 'Edições dinâmicas para YouTube, Instagram, TikTok e muito mais.',
    },
    {
      icon: '▣',
      title: 'Motion Design',
      description: 'Animações, vinhetas, legendas e efeitos que impressionam.',
    },
    {
      icon: '✎',
      title: 'Design Gráfico',
      description: 'Artes para redes sociais, banners, logotipos e identidade visual.',
    },
    {
      icon: '▤',
      title: 'Social Media',
      description: 'Conteúdos completos para impulsionar sua marca.',
    },
  ]

  return (
    <section id="servicos" className="py-20 px-[5%] border-b border-blue-500/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <small className="text-blue-400 font-black tracking-widest text-xs">SERVIÇOS</small>
          <h2 className="text-4xl md:text-5xl font-black mt-2 leading-tight uppercase tracking-tighter">
            Soluções criativas
            <br />
            para seu <span className="text-blue-400">negócio</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="min-h-56 p-8 border border-blue-400/20 bg-gradient-to-b from-slate-900/90 to-slate-950/90 rounded-lg text-center transition-all hover:-translate-y-2 hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer"
            >
              <div className="text-5xl mb-6 text-blue-400 drop-shadow-lg">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
