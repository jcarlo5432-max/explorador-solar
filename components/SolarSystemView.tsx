
import React, { useState } from 'react';
import { PLANETS } from '../constants';

const SolarSystemView: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [zoom, setZoom] = useState(0.8);
  const [animationSpeed, setAnimationSpeed] = useState(1);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-wrap justify-between items-center gap-6">
        <div className="flex-1 min-w-[200px]">
          <h2 className="text-xl font-bold">Modelo Dinámico Orbital</h2>
          <p className="text-slate-400 text-sm">Observa el movimiento de los planetas alrededor del Sol.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-6">
          {/* Animation Speed Control */}
          <div className="flex flex-col gap-1 min-w-[150px]">
            <div className="flex justify-between items-center">
              <label htmlFor="speed-range" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Velocidad: {animationSpeed.toFixed(1)}x
              </label>
            </div>
            <input 
              id="speed-range"
              type="range" 
              min="0.1" 
              max="10" 
              step="0.1" 
              value={animationSpeed} 
              onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-6 py-2 rounded-lg font-bold transition-all shadow-lg active:scale-95 flex items-center gap-2 whitespace-nowrap ${
                isPlaying ? 'bg-red-600 hover:bg-red-500' : 'bg-green-600 hover:bg-green-500'
              }`}
            >
              {isPlaying ? '⏸ Parar' : '▶️ Reproducir'}
            </button>
            <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
              <button 
                onClick={() => setZoom(z => Math.min(z + 0.1, 1.5))}
                className="p-2 hover:bg-slate-700 rounded-md transition-colors"
                title="Aumentar Zoom"
              >
                ➕
              </button>
              <div className="w-px bg-slate-700 mx-1"></div>
              <button 
                onClick={() => setZoom(z => Math.max(z - 0.1, 0.3))}
                className="p-2 hover:bg-slate-700 rounded-md transition-colors"
                title="Reducir Zoom"
              >
                ➖
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[600px] md:h-[750px] bg-slate-950 overflow-hidden flex items-center justify-center border border-slate-800 rounded-2xl shadow-inner group">
        {/* Background stars effect */}
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />
        
        {/* Solar System Model */}
        <div 
          className="relative transition-transform duration-700 ease-out"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* The Sun */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-400 rounded-full blur-[2px] shadow-[0_0_80px_rgba(250,204,21,0.9)] z-10 flex items-center justify-center font-black text-slate-900 text-sm tracking-widest uppercase">
            SOL
          </div>

          {/* Orbits and Planets */}
          {PLANETS.map((planet) => {
            const orbitSize = planet.distance * 2;
            // Base duration is inversely proportional to speed and multiplied by our global speed state
            const animationDuration = (50 / planet.orbitSpeed) / animationSpeed;

            return (
              <div key={planet.id}>
                {/* Orbit Path */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-slate-800/60 rounded-full pointer-events-none"
                  style={{ 
                    width: `${orbitSize}px`, 
                    height: `${orbitSize}px` 
                  }}
                />

                {/* Orbiting Container */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 orbit-animation"
                  style={{ 
                    width: `${orbitSize}px`, 
                    height: `${orbitSize}px`,
                    animationDuration: `${animationDuration}s`,
                    animationPlayState: isPlaying ? 'running' : 'paused'
                  }}
                >
                  {/* The Planet */}
                  <div 
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-lg group/planet cursor-pointer transition-transform hover:scale-125"
                    style={{ 
                      width: `${planet.size}px`, 
                      height: `${planet.size}px`, 
                      backgroundColor: planet.color,
                      boxShadow: `0 0 15px ${planet.color}44`
                    }}
                  >
                    {/* Planet Tooltip */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover/planet:opacity-100 transition-opacity whitespace-nowrap border border-slate-700 pointer-events-none z-50">
                      {planet.name}
                    </div>

                    {/* Rings for Saturn */}
                    {planet.hasRings && (
                      <div 
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-slate-500/40 rounded-full"
                        style={{ 
                          width: `${planet.size * 2.2}px`, 
                          height: `${planet.size * 0.8}px`,
                          transform: 'translate(-50%, -50%) rotate(25deg)'
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-2 p-4 bg-slate-900/80 backdrop-blur rounded-lg border border-slate-700 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
            <span>Planetas Interiores (Rocosos)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-orange-400"></div>
            <span>Gigantes de Gas e Hielo</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolarSystemView;
