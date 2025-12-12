import React from 'react';
import Experience from './components/Experience';

const App: React.FC = () => {
  return (
    <main className="w-screen h-screen bg-black overflow-hidden relative">
      <div className="absolute inset-0 z-0">
        <Experience />
      </div>
      
      <div className="absolute top-8 right-8 z-50 flex flex-col items-end gap-2 text-white/70 mix-blend-difference font-cinzel text-xs pointer-events-none">
        <div className="flex items-center gap-2">
           <span>✊ FIST: CHRISTMAS TREE</span>
        </div>
        <div className="flex items-center gap-2">
           <span>✋ PALM: I LOVE YOU</span>
        </div>
        <div className="flex items-center gap-2">
           <span>✌️ VICTORY: CHEN JI GUI</span>
        </div>
      </div>
    </main>
  );
};

export default App;