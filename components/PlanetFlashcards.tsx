
import React, { useState } from 'react';
import { PLANETS } from '../constants';
import { PlanetId } from '../types';

const PlanetFlashcards: React.FC = () => {
  const [flippedPlanets, setFlippedPlanets] = useState<Set<PlanetId>>(new Set());

  const toggleFlip = (id: PlanetId) => {
    const newFlipped = new Set(flippedPlanets);
    if (newFlipped.has(id)) {
      newFlipped.delete(id);
    } else {
      newFlipped.add(id);
    }
    setFlippedPlanets(newFlipped);
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-3xl font-bold text-indigo-400">Fichas de los Planetas</h2>
        <p className="text-slate-400">Haz clic en cada ficha para descubrir datos fascinantes recopilados por la Agencia Espacial Europea.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
        {PLANETS.map((planet) => (
          <div 
            key={planet.id} 
            className="h-80 w-full cursor-pointer group"
            onClick={() => toggleFlip(planet.id)}
          >
            <div className={`relative w-full h-full planet-card-inner transform-style-3d ${flippedPlanets.has(planet.id) ? 'is-flipped' : ''}`}>
              {/* Front Side */}
              <div className="absolute inset-0 bg-slate-900 border border-slate-700 rounded-2xl backface-hidden flex flex-col items-center justify-center p-6 text-center space-y-4 hover:border-indigo-500/50 transition-colors shadow-xl">
                <div 
                  className="w-24 h-24 rounded-full relative shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-transform group-hover:scale-110 duration-500"
                  style={{ 
                    backgroundColor: planet.color,
                    backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2) 0%, transparent 70%)`
                  }}
                >
                   {planet.hasRings && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[40%] border-2 border-slate-300/30 rounded-full rotate-[25deg]"></div>
                  )}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{planet.name}</h3>
                  <p className="text-indigo-400 text-sm font-semibold uppercase tracking-wider">
                    {planet.type === 'inner' ? 'Interior' : 'Exterior'}
                  </p>
                </div>
                <div className="px-4 py-1.5 bg-indigo-950/50 rounded-full border border-indigo-500/30 text-xs text-indigo-300">
                  Click para girar 🔄
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 bg-indigo-950 border-2 border-indigo-500/50 rounded-2xl backface-hidden rotate-y-180 flex flex-col p-6 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 p-4 text-4xl opacity-10 font-black italic">
                  {planet.id.slice(0, 3).toUpperCase()}
                </div>
                
                <h3 className="text-xl font-bold text-white border-b border-indigo-400/30 pb-2 mb-4">
                  {planet.name}
                </h3>

                <div className="space-y-4 flex-1">
                  <div className="space-y-1">
                    <p className="text-indigo-300 text-[10px] font-bold uppercase">Descripción</p>
                    <p className="text-sm text-slate-100 leading-relaxed">{planet.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-indigo-300 text-[10px] font-bold uppercase">Satélites</p>
                      <p className="text-lg font-bold text-white">
                        {planet.moons === 0 ? 'Ninguno' : planet.moons}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-indigo-300 text-[10px] font-bold uppercase">Color/Clave</p>
                      <p className="text-sm font-bold text-white">{planet.characteristic.split('.')[0]}</p>
                    </div>
                  </div>

                  <div className="space-y-1 bg-slate-900/40 p-3 rounded-lg border border-indigo-400/20">
                    <p className="text-indigo-300 text-[10px] font-bold uppercase">Dato ESA</p>
                    <p className="text-xs text-slate-200">{planet.characteristic}</p>
                  </div>
                </div>

                <div className="mt-auto text-center pt-4">
                   <span className="text-indigo-400/70 text-xs font-medium">Click para volver 🔄</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlanetFlashcards;
