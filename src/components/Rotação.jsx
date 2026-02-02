import React, { useState, useEffect, useRef } from 'react';

const Rotacao360 = () => {
  // --- 1. CONFIGURAÇÃO DAS IMAGENS ---
  // Adicionei todos os arquivos que você mandou.
  // IMPORTANTE: Se o giro parecer "quebrado", troque a ordem das linhas abaixo
  // para que siga a sequência: Frente -> Lado Direito -> Trás -> Lado Esquerdo.
  const imageSources = [
    "imagemfrontal.png",      // 0 - Frente
    "imagemLateral.png",      // 1 - Diagonal (exemplo)
    "LateralDireita.png",     // 2 - Lado Direito
    "Lateral4.png",           // 3 - Traseira Diagonal
    "imagemTraseira.png",     // 4 - Traseira
    "Lateral5.png",           // 5 - Traseira Diagonal outro lado
    "lateralEsquerda.png",    // 6 - Lado Esquerdo
    "imagemlateral2.png"      // 7 - Frente Diagonal
  ];

  // Estados do componente
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [loadedImages, setLoadedImages] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const containerRef = useRef(null);
  const totalFrames = imageSources.length;

  // --- 2. PRÉ-CARREGAMENTO (Loading) ---
  // Garante que todas as 8 imagens baixem antes de mostrar o carro
  useEffect(() => {
    let loadedCount = 0;
    imageSources.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        setLoadedImages(loadedCount);
        if (loadedCount === totalFrames) setIsReady(true);
      };
      img.onerror = () => {
        // Se der erro em alguma imagem, continua para não travar
        console.error("Erro ao carregar:", src);
        loadedCount++;
        if (loadedCount === totalFrames) setIsReady(true);
      };
    });
  }, []);

  // --- 3. LÓGICA DE ARRASTO SUAVE ---

  // AQUI ESTÁ O SEGREDO DA SUAVIDADE:
  // Antes estava 30. Mudei para 75.
  // Significa que o usuário tem que arrastar 75 pixels para mudar 1 foto.
  // Quanto maior esse número, mais LENTO e PESADO o carro gira.
  const sensitivity = 75;

  const handleStart = (clientX) => {
    setIsDragging(true);
    setStartX(clientX);
  };

  const handleMove = (clientX) => {
    if (!isDragging) return;

    const delta = clientX - startX;

    // Só troca a imagem se o movimento for maior que a sensibilidade
    if (Math.abs(delta) > sensitivity) {
      // Define se gira para direita ou esquerda
      const direction = delta > 0 ? -1 : 1;

      let newIndex = currentFrame + direction;

      // Loop Infinito (se passar do último, volta pro primeiro)
      if (newIndex < 0) newIndex = totalFrames - 1;
      if (newIndex >= totalFrames) newIndex = 0;

      setCurrentFrame(newIndex);

      // Reseta a posição inicial para o próximo movimento ser calculado a partir daqui
      // Isso evita que o carro gire descontroladamente
      setStartX(clientX);
    }
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  const loadingProgress = Math.round((loadedImages / totalFrames) * 100);

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 to-gray-100 py-12 md:py-20 select-none border-t border-gray-200">

      <div className="max-w-7xl mx-auto px-4">

        {/* Cabeçalho */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 uppercase tracking-tight">
            Design <span className="text-red-600">360º</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base mt-2 tracking-wide font-light">
            Sinta a robustez em cada ângulo
          </p>
        </div>

        {/* --- ÁREA DO CARRO --- */}
        {/* Altura responsiva: menor no celular, maior no PC */}
        <div className="relative w-full h-[300px] md:h-[550px] flex items-center justify-center group">

          {/* Efeito de Sombra no chão */}
          <div className="absolute bottom-5 w-2/3 h-8 bg-black/10 blur-xl rounded-[50%] pointer-events-none transition-transform duration-500 group-hover:scale-110"></div>

          {!isReady ? (
            /* TELA DE CARREGAMENTO */
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm rounded-xl z-20">
              <span className="text-4xl font-light text-gray-400 mb-2">{loadingProgress}%</span>
              <div className="w-40 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-600 transition-all duration-300"
                  style={{ width: `${loadingProgress}%` }}
                ></div>
              </div>
            </div>
          ) : (
            /* O CARRO ROTACIONÁVEL */
            <div
              ref={containerRef}
              className={`
                relative w-full h-full flex items-center justify-center 
                cursor-grab active:cursor-grabbing touch-none
                transition-transform duration-300
                ${isDragging ? 'scale-[1.02]' : 'scale-100'}
              `}
              // Eventos Mouse (PC)
              onMouseDown={(e) => handleStart(e.clientX)}
              onMouseMove={(e) => handleMove(e.clientX)}
              onMouseUp={handleEnd}
              onMouseLeave={handleEnd}
              // Eventos Touch (Celular)
              onTouchStart={(e) => handleStart(e.touches[0].clientX)}
              onTouchMove={(e) => handleMove(e.touches[0].clientX)}
              onTouchEnd={handleEnd}
            >
              <img
                src={imageSources[currentFrame]}
                alt="Toyota SW4 360"
                draggable="false"
                className="max-h-full max-w-full object-contain drop-shadow-2xl pointer-events-none select-none animate-fadeIn"
              />

              {/* Instrução Visual (some ao arrastar) */}
              <div className={`
                absolute bottom-0 flex items-center gap-2 px-5 py-2 
                bg-white/90 backdrop-blur rounded-full shadow-lg border border-gray-100
                transition-opacity duration-500 pointer-events-none
                ${isDragging ? 'opacity-0' : 'opacity-100'}
              `}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <span className="text-xs font-bold text-gray-700 uppercase tracking-widest">
                  Arraste para girar
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Indicadores (Bolinhas) */}
        <div className="flex justify-center gap-2 mt-8">
          {imageSources.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentFrame(idx)}
              className={`transition-all duration-300 rounded-full ${currentFrame === idx
                  ? 'w-8 h-1.5 bg-red-600'
                  : 'w-2 h-1.5 bg-gray-300 hover:bg-gray-400'
                }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Rotacao360;