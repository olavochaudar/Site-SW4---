import React from 'react'

const Line = () => {
  return (
    <section>
      <div className="relative w-full">
        {/* Linha vermelha mais grossa */}
        <div className="w-full h-20 bg-red-600">
          {/* Carrossel da palavra "TOYOTA", centralizado verticalmente */}
          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 flex animate-marquee">
            {/* Adicionando várias instâncias da palavra "TOYOTA" para criar um loop infinito */}
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            {/* Mais instâncias para o loop contínuo */}
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
            <span className="text-white text-2xl font-bold tracking-widest mx-10">
              TOYOTA
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Line
