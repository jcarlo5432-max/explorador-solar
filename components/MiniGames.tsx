
import React, { useState, useEffect } from 'react';
import { PLANETS } from '../constants';
import { PlanetData } from '../types';
import { getWhoAmIClue, getFeedback } from '../services/geminiService';

const MiniGames: React.FC = () => {
  const [activeGame, setActiveGame] = useState<'order' | 'whoami'>('order');

  return (
    <div className="space-y-8">
      <div className="flex justify-center">
        <div className="inline-flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800 shadow-lg">
          <button 
            onClick={() => setActiveGame('order')}
            className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeGame === 'order' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            📏 Orden Espacial
          </button>
          <button 
            onClick={() => setActiveGame('whoami')}
            className={`px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${activeGame === 'whoami' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            🤔 ¿Quién soy? (IA)
          </button>
        </div>
      </div>

      <div className="bg-slate-900/50 p-6 md:p-10 rounded-3xl border border-slate-800 backdrop-blur-sm min-h-[500px]">
        {activeGame === 'order' ? <OrderGame /> : <WhoAmIGame />}
      </div>
    </div>
  );
};

const OrderGame: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [shuffledPlanets, setShuffledPlanets] = useState<PlanetData[]>([]);
  const [message, setMessage] = useState('¡Haz clic en el planeta más cercano al Sol!');
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setShuffledPlanets([...PLANETS].sort(() => Math.random() - 0.5));
    setCurrentStep(0);
    setMessage('¡Haz clic en el planeta más cercano al Sol!');
    setIsFinished(false);
  };

  const handlePlanetClick = (planet: PlanetData) => {
    if (isFinished) return;

    const correctPlanet = PLANETS[currentStep];
    if (planet.id === correctPlanet.id) {
      if (currentStep === PLANETS.length - 1) {
        setMessage('¡Increíble! Has ordenado todo el Sistema Solar correctamente.');
        setIsFinished(true);
      } else {
        setMessage(`¡Correcto! ${planet.name} está en la posición ${currentStep + 1}. ¿Quién sigue?`);
        setCurrentStep(currentStep + 1);
      }
    } else {
      setMessage(`¡Ups! ${planet.name} no va ahí. Busca el que está en la posición ${currentStep + 1}.`);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-10">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-bold">Misión: Ordenar el Sistema</h3>
        <div className="bg-indigo-950/50 px-4 py-2 rounded-lg border border-indigo-500/30">
          <p className="text-indigo-300 font-medium">{message}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-2xl bg-slate-800 h-4 rounded-full overflow-hidden border border-slate-700 shadow-inner">
        <div 
          className="h-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-500"
          style={{ width: `${(currentStep / PLANETS.length) * 100}%` }}
        />
      </div>

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
        {shuffledPlanets.map((planet) => {
          const isPlaced = PLANETS.findIndex(p => p.id === planet.id) < currentStep;
          return (
            <button
              key={planet.id}
              onClick={() => handlePlanetClick(planet)}
              disabled={isPlaced}
              className={`w-28 h-28 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all p-2 ${
                isPlaced 
                ? 'opacity-20 grayscale cursor-default' 
                : 'bg-slate-800 hover:bg-slate-700 border-2 border-slate-700 hover:border-indigo-500 active:scale-90 shadow-lg'
              }`}
            >
              <div 
                className="w-10 h-10 rounded-full shadow-inner" 
                style={{ backgroundColor: planet.color }}
              />
              <span className="text-xs font-bold uppercase tracking-tighter">{planet.name}</span>
            </button>
          );
        })}
      </div>

      {isFinished && (
        <button 
          onClick={resetGame}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-2xl font-black text-xl shadow-xl hover:shadow-indigo-500/40 transition-all"
        >
          ¡JUGAR OTRA VEZ! 🚀
        </button>
      )}
    </div>
  );
};

const WhoAmIGame: React.FC = () => {
  const [targetPlanet, setTargetPlanet] = useState<PlanetData | null>(null);
  const [clue, setClue] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const startNewRound = async () => {
    setIsLoading(true);
    setFeedback(null);
    const randomPlanet = PLANETS[Math.floor(Math.random() * PLANETS.length)];
    setTargetPlanet(randomPlanet);
    const newClue = await getWhoAmIClue(randomPlanet);
    setClue(newClue);
    setIsLoading(false);
  };

  useEffect(() => {
    startNewRound();
  }, []);

  const handleGuess = async (planet: PlanetData) => {
    if (!targetPlanet || feedback) return;

    const isCorrect = planet.id === targetPlanet.id;
    if (isCorrect) setScore(s => s + 1);
    
    setIsLoading(true);
    const fb = await getFeedback(targetPlanet, isCorrect);
    setFeedback(fb);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col items-center space-y-10 max-w-3xl mx-auto">
      <div className="w-full flex justify-between items-center bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
        <h3 className="text-xl font-bold text-indigo-400">¿Quién soy?</h3>
        <div className="bg-slate-900 px-4 py-1 rounded-full text-indigo-300 font-bold border border-indigo-500/30">
          Puntos: {score}
        </div>
      </div>

      <div className="w-full bg-slate-900 p-8 rounded-3xl border border-indigo-500/20 shadow-2xl relative min-h-[150px] flex items-center justify-center">
        {isLoading ? (
          <div className="flex items-center gap-3 text-indigo-300 animate-pulse font-bold">
            <span className="text-2xl animate-spin">📡</span> Conectando con la IA...
          </div>
        ) : (
          <p className="text-xl md:text-2xl text-center italic text-slate-100 font-medium leading-relaxed">
            "{clue}"
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
        {PLANETS.map((planet) => (
          <button
            key={planet.id}
            onClick={() => handleGuess(planet)}
            disabled={isLoading || !!feedback}
            className={`py-4 rounded-xl font-bold transition-all border-2 text-sm uppercase tracking-wider ${
              feedback && planet.id === targetPlanet?.id
                ? 'bg-green-600/20 border-green-500 text-green-400'
                : 'bg-slate-800 border-slate-700 hover:border-indigo-500 text-slate-300'
            }`}
          >
            {planet.name}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="w-full bg-indigo-600 p-6 rounded-2xl shadow-xl animate-bounce-short">
          <p className="text-white font-bold mb-4 text-center">{feedback}</p>
          <button 
            onClick={startNewRound}
            className="w-full bg-white text-indigo-700 py-3 rounded-xl font-black uppercase hover:bg-slate-100 transition-colors shadow-lg"
          >
            Siguiente Pista ➡️
          </button>
        </div>
      )}
    </div>
  );
};

export default MiniGames;
