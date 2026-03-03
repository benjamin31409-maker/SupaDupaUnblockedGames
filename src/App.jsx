/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import gamesData from './games.json';
import { Gamepad2, X, Maximize2 } from 'lucide-react';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const games = gamesData;

  const closeGame = () => {
    setSelectedGame(null);
    setIsFullscreen(false);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800 p-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="bg-indigo-500 p-2 rounded-lg">
            <Gamepad2 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Unblocked Games</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {selectedGame ? (
          <div className={`flex flex-col gap-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-black p-0' : 'h-[80vh]'}`}>
            <div className={`flex items-center justify-between bg-zinc-900 rounded-t-xl border-b border-zinc-800 ${isFullscreen ? 'p-4 rounded-none' : 'p-3'}`}>
              <h2 className="text-lg font-semibold">{selectedGame.title}</h2>
              <div className="flex items-center gap-2">
                <button 
                  onClick={toggleFullscreen}
                  className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                  title="Toggle Fullscreen"
                >
                  <Maximize2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={closeGame}
                  className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors"
                  title="Close Game"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className={`flex-1 bg-black rounded-b-xl overflow-hidden ${isFullscreen ? 'rounded-none' : 'border border-zinc-800 border-t-0'}`}>
              <iframe
                src={selectedGame.iframeUrl}
                title={selectedGame.title}
                className="w-full h-full border-none"
                allow="fullscreen; autoplay; gamepad"
              />
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Popular Games</h2>
              <p className="text-zinc-400">Select a game to start playing instantly.</p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {games.map((game) => (
                <button
                  key={game.id}
                  onClick={() => setSelectedGame(game)}
                  className="group flex flex-col items-center text-left bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-indigo-500/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <div className="w-full aspect-square bg-zinc-800 p-6 flex items-center justify-center relative overflow-hidden">
                    <img 
                      src={game.image} 
                      alt={game.title} 
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-indigo-500 text-white px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <Gamepad2 className="w-4 h-4" /> Play Now
                      </div>
                    </div>
                  </div>
                  <div className="w-full p-4">
                    <h3 className="font-semibold text-zinc-100 group-hover:text-indigo-400 transition-colors truncate">
                      {game.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
