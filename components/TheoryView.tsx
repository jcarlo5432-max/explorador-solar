
import React from 'react';
import { CELESTIAL_BODIES } from '../constants';

const TheoryView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-white">Los Cuerpos Celestes</h2>
        <p className="text-slate-400 text-lg">Más allá de los planetas, el Sistema Solar está lleno de otros objetos fascinantes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CELESTIAL_BODIES.map((body, index) => (
          <div 
            key={index} 
            className="group bg-slate-900 rounded-3xl border border-slate-800 p-8 hover:border-indigo-500/50 hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] transition-all flex flex-col items-center text-center space-y-6"
          >
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform group-hover:rotate-12 duration-300 shadow-inner border border-slate-700">
              {body.icon}
            </div>
            
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-indigo-400">{body.title}</h3>
              <p className="text-slate-300 leading-relaxed">
                {body.description}
              </p>
            </div>

            <div className="w-full pt-6 mt-auto border-t border-slate-800">
              <p className="text-sm font-semibold text-indigo-300 uppercase tracking-widest mb-1">Ejemplo</p>
              <p className="text-slate-400 italic font-medium">"{body.example}"</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-900/20 to-blue-900/20 p-8 rounded-3xl border border-indigo-500/20 flex flex-col md:flex-row items-center gap-8">
        <div className="text-5xl">🌌</div>
        <div className="space-y-2">
          <h4 className="text-xl font-bold text-white">¿Sabías qué?</h4>
          <p className="text-slate-300">
            La Agencia Espacial Europea (ESA) tiene misiones activas estudiando cometas (como la histórica misión Rosetta) y lunas de Júpiter (misión JUICE) para buscar rastros de agua y vida.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TheoryView;
