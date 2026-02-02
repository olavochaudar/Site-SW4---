import React, { useState } from 'react'

const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    // Fundo fixo preto/cinza escuro (Zinc-900) para garantir visibilidade
    <header className="w-full bg-zinc-900 border-b border-zinc-800 fixed top-0 left-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        {/* LADO ESQUERDO: LOGO */}
        <div className="flex items-center gap-4 cursor-pointer">
          {/* Filtro brightness-0 invert faz o logo ficar 100% branco se for svg preto */}
          <div className="w-12 h-12 flex items-center justify-center">
            <img
              src="toyota-logo-2.svg"
              alt="Toyota Logo"
              className="h-10 w-auto filter brightness-0 invert"
            />
          </div>
          {/* Texto opcional caso a imagem falhe */}
          <span className="text-white text-xl font-bold tracking-widest hidden sm:block">TOYOTA</span>
        </div>

        {/* CENTRO: MENU DESKTOP (Cinza Metálico ao passar o mouse) */}
        <nav className="hidden md:flex space-x-10">
          {['Início', 'Modelos', 'Sw4', 'Serviços'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium uppercase tracking-[0.15em] text-gray-300 hover:text-white transition-colors duration-300 relative group"
            >
              {item}
              {/* Linha animada embaixo */}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* LADO DIREITO: BOTÃO TEST DRIVE (Branco Puro para contraste) */}
        <div className="hidden md:flex items-center">
          <a
            href="#comprar"
            className="bg-white text-black font-bold uppercase text-xs px-8 py-3 tracking-widest hover:bg-gray-300 transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            Test Drive
          </a>
        </div>

        {/* MENU MOBILE (Ícone Hambúrguer) */}
        <div className="md:hidden text-white cursor-pointer" onClick={() => setIsMobileOpen(!isMobileOpen)}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </div>

      {/* MENU MOBILE EXPANDIDO (Fundo Preto Absoluto) */}
      {isMobileOpen && (
        <div className="md:hidden bg-black absolute top-20 left-0 w-full border-t border-zinc-800 py-8 flex flex-col items-center space-y-6 shadow-2xl">
          {['Início', 'Modelos', 'Hilux', 'Serviços', 'Comprar'].map((item) => (
            <a key={item} href="#" className="text-white text-lg uppercase tracking-widest font-light hover:text-gray-400">
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

export default Header