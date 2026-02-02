import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden font-sans bg-gray-900">

      {/* IMAGEM DE FUNDO */}
      <div className="absolute inset-0 w-full h-full mt-[50px]">
        <img
          src="sw4.1.jpeg"
          alt="Nova SW4 Diamond"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black via-black/70 to-transparent"></div>
      </div>

      {/* CONTEÚDO */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center items-end text-right pt-12">

        {/* TAGLINE */}
        <div className="mb-3 inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
          <span className="text-xs font-medium text-gray-200 tracking-widest uppercase">
            Edição Limitada 2026
          </span>
        </div>

        {/* TÍTULO */}
        <h1 className="flex flex-col items-end text-white leading-tight mb-5">
          <span className="text-2xl md:text-3xl font-light tracking-wide opacity-90">
            A NOVA DEFINIÇÃO DE
          </span>
          <span className="text-5xl md:text-7xl font-black italic tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 drop-shadow-lg">
            SUPREMACIA
          </span>
        </h1>

        {/* DESCRIÇÃO */}
        <p className="text-gray-300 text-sm md:text-base font-light max-w-xl mb-6 leading-relaxed">
          Não é apenas sobre chegar ao destino. É sobre como você domina o caminho até lá.
          A união perfeita entre a brutalidade off-road e o luxo de uma primeira classe.
        </p>

        {/* STATS */}
        <div className="flex flex-wrap justify-end gap-6 md:gap-10 mb-8 border-t border-white/10 pt-5">

          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-red-500 mb-1">
              <span className="font-bold text-xs uppercase tracking-wider">Potência</span>
            </div>
            <p className="text-lg md:text-xl font-bold text-white">
              224 cv <span className="text-xs font-normal text-gray-400">Turbo</span>
            </p>
          </div>

          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-red-500 mb-1">
              <span className="font-bold text-xs uppercase tracking-wider">Terreno</span>
            </div>
            <p className="text-lg md:text-xl font-bold text-white">
              4x4 <span className="text-xs font-normal text-gray-400">Reduzida</span>
            </p>
          </div>

          <div className="text-right">
            <div className="flex items-center justify-end gap-2 text-red-500 mb-1">
              <span className="font-bold text-xs uppercase tracking-wider">Interior</span>
            </div>
            <p className="text-lg md:text-xl font-bold text-white">
              7 <span className="text-xs font-normal text-gray-400">Lugares VIP</span>
            </p>
          </div>

        </div>

        {/* BOTÕES */}
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">

          <button className="group relative px-6 py-3 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-all flex items-center justify-center gap-3">
            <span>Configurar a Minha</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-x-1 transition-transform"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          <button className="px-6 py-3 border border-white/30 text-white text-sm uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3 backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span>Assistir Teaser</span>
          </button>

        </div>

      </div>
    </section>
  );
};

export default Hero;
