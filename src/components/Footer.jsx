import React from 'react';

// Ícones SVG nativos
const SocialIcons = {
  Instagram: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  ),
  Linkedin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  ),
  ExternalLink: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  )
};

const Footer = () => {
  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-900 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">

        {/* Grid de Navegação Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Coluna 1: Marca e Redes Sociais */}
          <div>
            <h2 className="text-2xl font-bold tracking-widest mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold">T</span>
              TOYOTA
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Inovação, qualidade e confiabilidade. Descubra por que a Toyota é líder mundial em mobilidade sustentável e tecnologia automotiva.
            </p>
            <div className="flex gap-4">
              {/* Instagram */}
              <a
                href="https://instagram.com/olavodev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-gray-400 hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-red-500 hover:to-purple-600 hover:text-white transition-all duration-300"
                aria-label="Instagram Olavo Dev"
              >
                <SocialIcons.Instagram />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/olavo-chaudar/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-gray-400 hover:bg-[#0077b5] hover:text-white transition-all duration-300"
                aria-label="LinkedIn Olavo Chaudar"
              >
                <SocialIcons.Linkedin />
              </a>
            </div>
          </div>

          {/* Coluna 2: Modelos */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Modelos</h3>
            <ul className="space-y-4 text-gray-300">
              <li><a href="#" className="hover:text-red-500 transition-colors">SW4 Diamond</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Hilux GR-Sport</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Corolla Cross</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">RAV4 Hybrid</a></li>
            </ul>
          </div>

          {/* Coluna 3: Serviços */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Proprietários</h3>
            <ul className="space-y-4 text-gray-300">
              <li><a href="#" className="hover:text-red-500 transition-colors">Agendar Serviço</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Acessórios Genuínos</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Assistência 24h</a></li>
            </ul>
          </div>

          {/* Coluna 4: Newsletter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">Fique por dentro</h3>
            <p className="text-gray-500 text-sm mb-4">Receba novidades e ofertas exclusivas da linha Diamond.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="bg-neutral-900 border border-neutral-800 text-white px-4 py-3 rounded-l-lg w-full focus:outline-none focus:border-red-600 transition-colors"
              />
              <button className="bg-red-600 hover:bg-red-700 px-4 py-3 rounded-r-lg transition-colors font-bold text-sm">
                OK
              </button>
            </div>
          </div>
        </div>

        {/* Linha Divisória */}
        <div className="border-t border-neutral-800 my-8"></div>

        {/* Rodapé Inferior com Créditos */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Copyright Fake */}
          <div className="text-gray-600 text-xs text-center md:text-left">
            <p>&copy; 2024 Toyota Concept. Todos os direitos reservados.</p>
            <p className="mt-1 opacity-70">Projeto educacional sem fins comerciais.</p>
          </div>

          {/* CRÉDITOS DO DESENVOLVEDOR (Com seus Links) */}
          <div className="flex flex-col items-center md:items-end">
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl px-6 py-3 flex items-center gap-4 shadow-lg hover:border-red-900/50 transition-colors duration-300">
              <div className="text-right">
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                  Desenvolvido por
                </p>
                <p className="text-white text-sm font-bold tracking-wide">
                  Olavo <span className="text-red-500">Chaudar</span>
                </p>
              </div>
              <div className="h-8 w-[1px] bg-neutral-700 mx-1"></div>

              {/* Botão para seu LinkedIn */}
              <a
                href="https://www.linkedin.com/in/olavo-chaudar/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-xs font-medium bg-neutral-800 hover:bg-red-600 px-3 py-2 rounded-lg"
              >
                Conectar
                <SocialIcons.ExternalLink />
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;