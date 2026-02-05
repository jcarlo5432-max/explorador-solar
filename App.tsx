
import React, { useState } from 'react';
import { Screen } from './types';
import SolarSystemView from './components/SolarSystemView';
import PlanetFlashcards from './components/PlanetFlashcards';
import TheoryView from './components/TheoryView';
import MiniGames from './components/MiniGames';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.EXPLORE);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.EXPLORE:
        return <SolarSystemView />;
      case Screen.PLANETS:
        return <PlanetFlashcards />;
      case Screen.THEORY:
        return <TheoryView />;
      case Screen.GAMES:
        return <MiniGames />;
      default:
        return <SolarSystemView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white pb-20">
      {/* Header */}
      <header className="p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-xl shadow-[0_0_15px_rgba(79,70,229,0.5)]">
              🚀
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                Misión Sistema Solar
              </h1>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Agencia Espacial Europea (ESA)</p>
            </div>
          </div>
          
          <nav className="flex bg-slate-800/50 p-1 rounded-xl border border-slate-700">
            {[
              { id: Screen.EXPLORE, label: 'Explorar', icon: '🌍' },
              { id: Screen.PLANETS, label: 'Fichas', icon: '🃏' },
              { id: Screen.THEORY, label: 'Teoría', icon: '📖' },
              { id: Screen.GAMES, label: 'Juegos', icon: '🎮' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentScreen(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  currentScreen === tab.id 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="hidden sm:inline font-semibold">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {renderScreen()}
      </main>

      {/* Footer Info */}
      <footer className="p-6 text-center text-slate-500 text-sm">
        <p>© 2025 Explorador Espacial Educativo • Datos basados en la ESA</p>
      </footer>
    </div>
  );
};

export default App;
