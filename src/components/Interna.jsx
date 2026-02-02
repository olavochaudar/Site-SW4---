import React from 'react';

// Mantivemos os ícones SVG nativos (sem dependências)
const Icons = {
  Seat: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 0022.63 6.3 11.99 11.99 0 0116.18 5.2c-.35.78-1.03 1.4-1.9 1.62l-6.16 1.44a5.96 5.96 0 00-4.04 7.68m0 0a5.96 5.96 0 007.41 1.76m.29 4.3a6 6 0 007.72-2.31" />
    </svg>
  ),
  Screen: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
    </svg>
  ),
  Wind: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 00-7.5-7.5H4.5m0-6.75h.75c7.87 0 14.25 6.38 14.25 14.25v.75M6 18.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  Speaker: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
    </svg>
  ),
  Wheel: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
    </svg>
  ),
  Sun: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  Diamond: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </svg>
  ),
  Shield: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </svg>
  ),
  Layers: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3" />
    </svg>
  )
};

const features = [
  {
    icon: <Icons.Seat />,
    title: "Couro Premium",
    desc: "Ajuste elétrico e revestimento perfurado."
  },
  {
    icon: <Icons.Screen />,
    title: "Conectividade",
    desc: "Multimídia 9\" com Android Auto® e Apple CarPlay®."
  },
  {
    icon: <Icons.Wind />,
    title: "Tri-Zone",
    desc: "Climatização independente para todos os ocupantes."
  },
  {
    icon: <Icons.Speaker />,
    title: "Sistema JBL®",
    desc: "10 alto-falantes e subwoofer de alta fidelidade."
  },
  {
    icon: <Icons.Wheel />,
    title: "Multifuncional",
    desc: "Volante em couro com paddle shifts integrados."
  },
  {
    icon: <Icons.Sun />,
    title: "Ambient Light",
    desc: "LEDs internos para atmosfera noturna sofisticada."
  },
  {
    icon: <Icons.Diamond />,
    title: "Acabamento Diamond",
    desc: "Detalhes em Black Piano e madeira texturizada."
  },
  {
    icon: <Icons.Shield />,
    title: "Visão 360°",
    desc: "Câmeras panorâmicas e sensores avançados."
  },
  {
    icon: <Icons.Layers />,
    title: "Alcântara",
    desc: "Opcionais de acabamento para toque esportivo."
  }
];

const Interna = () => {
  return (
    // Ajuste de padding vertical: py-12 no mobile, py-20 no desktop
    <section className="bg-neutral-950 text-white py-12 md:py-20 relative overflow-hidden">

      {/* Background Decorativo (Ajustado tamanho e opacidade para mobile) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10 md:opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-48 h-48 md:w-96 md:h-96 bg-red-900 rounded-full blur-[80px] md:blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 md:w-80 md:h-80 bg-gray-800 rounded-full blur-[60px] md:blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 md:px-12 relative z-10">

        {/* Cabeçalho Responsivo */}
        <div className="text-center mb-10 md:mb-16 max-w-4xl mx-auto">
          <span className="uppercase tracking-[0.2em] text-red-500 font-bold text-xs md:text-sm mb-2 block">
            Design Interior
          </span>
          {/* Fonte ajustada: text-3xl no mobile, 5xl no desktop */}
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6 leading-tight">
            Sofisticação em Cada <span className="block md:inline text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">Detalhe</span>
          </h2>
          <p className="text-base md:text-lg text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
            A SW4 Diamond redefine o luxo. Um santuário de tecnologia projetado para quem exige o melhor.
          </p>
        </div>

        {/* Galeria Grid Responsiva */}
        {/* Mobile: 1 coluna, Tablet: 2 colunas, Desktop: 3 colunas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12 md:mb-20">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="group relative h-52 md:h-64 overflow-hidden rounded-xl md:rounded-2xl shadow-xl bg-gray-800">
              <img
                src={`interna${item}.jpg`}
                alt={`Detalhe Interior ${item}`}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/400x300/1a1a1a/ffffff?text=Toyota+SW4";
                }}
              />
              {/* Overlay visível apenas no hover (desktop) ou toque longo */}
              <div className="hidden md:flex absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 items-end p-6">
                <p className="text-white font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Visualizar
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid Responsivo */}
        <div className="mb-10 md:mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12">
            Especificações <span className="text-red-500">Premium</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                // Padding reduzido no mobile (p-6) vs desktop (p-8)
                className="bg-neutral-900/50 border border-neutral-800 p-6 md:p-8 rounded-xl hover:border-red-500/50 hover:bg-neutral-800/60 transition-all duration-300 group flex md:block items-start md:items-center gap-4 md:gap-0"
              >
                {/* Ícone fixo à esquerda no mobile, acima no desktop */}
                <div className="shrink-0 text-red-500 group-hover:text-white transition-colors duration-300 bg-neutral-800 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg group-hover:bg-red-600 shadow-lg md:mb-4">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-semibold text-gray-100 mb-1 md:mb-2 group-hover:text-red-400 transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Mobile Friendly */}
        <div className="text-center mt-10 md:mt-16 border-t border-neutral-800 pt-8 md:pt-10">
          <p className="text-gray-400 mb-6 text-sm md:text-base">Quer sentir essa experiência pessoalmente?</p>
          {/* Botão largura total no mobile (w-full) e auto no desktop */}
          <button className="w-full sm:w-auto bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold py-4 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-red-900/50 transform hover:-translate-y-1 uppercase tracking-wider text-sm">
            Agendar Test Drive
          </button>
        </div>

      </div>
    </section>
  );
};

export default Interna;