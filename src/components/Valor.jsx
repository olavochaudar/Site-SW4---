import React, { useState } from 'react';
import { Check, Info } from 'lucide-react'; // Se não tiver lucide, pode remover os ícones

const Valor = () => {
  // Dados estruturados para facilitar a troca de estados
  const carColors = [
    {
      id: 'branco',
      name: 'Branco Lunar',
      code: '089',
      price: '420.020,00', // Preço diferenciado (Perolizado)
      image: 'brancolunarlateral.png',
      hex: '#f0f0f0', // Cor da bolinha
      type: 'Perolizado'
    },
    {
      id: 'granito',
      name: 'Cinza Granito',
      code: '1G3',
      price: '417.590,00', // Preço base (Metálico)
      image: 'granitolateral.png',
      hex: '#4b4b4b',
      type: 'Metálico'
    },
    {
      id: 'preto',
      name: 'Preto Atitude',
      code: '218',
      price: '417.590,00', // Preço base (Sólido/Metálico)
      image: 'pretolateral.png',
      hex: '#000000',
      type: 'Metálico'
    },
    {
      id: 'prata',
      name: 'Prata Névoa', // Assumindo Prata para a imagem "lateral" genérica
      code: '1D6',
      price: '417.590,00',
      image: 'imagemLateral.png',
      hex: '#c0c0c0',
      type: 'Metálico'
    }
  ];

  // Estado para controlar qual carro está sendo exibido (começa com o primeiro)
  const [selectedColor, setSelectedColor] = useState(carColors[0]);

  return (
    // SEÇÃO COM O FUNDO BASEADO NA SUA IMAGEM (Gradiente Branco/Cinza)
    <section className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-200 flex items-center justify-center py-12 px-4 md:px-0">

      <div className="container mx-auto max-w-7xl">

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

          {/* LADO ESQUERDO: Visualização do Carro */}
          <div className="w-full lg:w-2/3 relative flex flex-col items-center">
            {/* Título Mobile */}
            <h2 className="lg:hidden text-2xl font-bold text-gray-900 mb-6 uppercase tracking-wider">
              Monte a sua
            </h2>

            {/* Imagem do Carro com Transição */}
            <div className="relative w-full h-[300px] md:h-[500px] flex items-center justify-center">
              {carColors.map((car) => (
                <img
                  key={car.id}
                  src={car.image}
                  alt={`Toyota SW4 ${car.name}`}
                  className={`absolute top-0 left-0 w-full h-full object-contain transition-opacity duration-700 ease-in-out ${selectedColor.id === car.id ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                    }`}
                  // Fallback caso a imagem não carregue
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              ))}

              {/* Sombra realista no chão */}
              <div className="absolute bottom-10 md:bottom-20 w-3/4 h-4 bg-black/20 blur-[20px] rounded-[100%] z-[-1]"></div>
            </div>

            <p className="text-gray-400 text-xs mt-[-20px] md:mt-0">*Imagem meramente ilustrativa.</p>
          </div>

          {/* LADO DIREITO: Painel de Controle e Preço */}
          <div className="w-full lg:w-1/3 bg-white/80 backdrop-blur-md border border-white/50 shadow-2xl rounded-3xl p-8 lg:p-10 relative">

            {/* Cabeçalho do Card */}
            <div className="mb-8 border-b border-gray-200 pb-6">
              <span className="text-red-600 font-bold text-xs uppercase tracking-[0.2em] mb-2 block">
                Configurador
              </span>
              <h3 className="text-3xl font-bold text-gray-900">
                SW4 Diamond
              </h3>
              <p className="text-gray-500 text-sm mt-1">Selecione a cor externa</p>
            </div>

            {/* Seletor de Cores (Bolinhas) */}
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-4">
                {carColors.map((car) => (
                  <button
                    key={car.id}
                    onClick={() => setSelectedColor(car)}
                    className={`group relative w-10 h-10 rounded-full border-2 shadow-lg transition-all duration-300 ${selectedColor.id === car.id
                        ? 'border-red-600 scale-110 ring-2 ring-red-100'
                        : 'border-gray-300 hover:scale-110'
                      }`}
                    style={{ backgroundColor: car.hex }}
                    aria-label={`Selecionar cor ${car.name}`}
                  >
                    {/* Checkmark visual na cor selecionada (opcional, ajusta contraste) */}
                    {selectedColor.id === car.id && car.id !== 'branco' && (
                      <span className="absolute inset-0 flex items-center justify-center text-white">
                        <Check size={16} strokeWidth={3} />
                      </span>
                    )}
                    {selectedColor.id === car.id && car.id === 'branco' && (
                      <span className="absolute inset-0 flex items-center justify-center text-gray-800">
                        <Check size={16} strokeWidth={3} />
                      </span>
                    )}

                    {/* Tooltip com nome da cor */}
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs bg-gray-900 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                      {car.name}
                    </span>
                  </button>
                ))}
              </div>

              {/* Detalhes da Cor Selecionada */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xl font-semibold text-gray-800">{selectedColor.name}</p>
                  <p className="text-sm text-gray-500 font-mono">Cód. {selectedColor.code} • {selectedColor.type}</p>
                </div>
              </div>
            </div>

            {/* Área de Preço */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                Preço sugerido a partir de <Info size={14} />
              </p>
              <div className="text-4xl font-bold text-gray-900 tracking-tight">
                <span className="text-lg align-top mr-1">R$</span>
                {selectedColor.price}
              </div>
            </div>

            {/* Botão de CTA */}
            <button className="w-full mt-8 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-full shadow-lg shadow-red-600/30 transition-all hover:-translate-y-1 active:translate-y-0">
              SOLICITAR PROPOSTA
            </button>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Valor