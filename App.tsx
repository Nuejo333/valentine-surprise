import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Flowers from './components/Flowers';
import Intro from './components/Intro';
import TravelMap from './components/TravelMap';
import ConnectionRepo from './components/ConnectionRepo';
import LucyAlgo from './components/LucyAlgo';
import ValentineAsk from './components/ValentineAsk';
import RiggedSpinner from './components/RiggedSpinner';
import DestinationPicker from './components/DestinationPicker';
import { AppStage } from './types';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.GATE);

  // Global Audio Player removed per user request

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-val-light via-pink-100 to-red-50 overflow-x-hidden font-body">
      <FloatingHearts />
      <Flowers />

      {stage === AppStage.GATE && (
        <Intro onComplete={() => setStage(AppStage.TRAVEL_MAP)} />
      )}

      {stage === AppStage.TRAVEL_MAP && (
        <TravelMap onNext={() => setStage(AppStage.CONNECTION_REPO)} />
      )}

      {stage === AppStage.CONNECTION_REPO && (
        <ConnectionRepo onNext={() => setStage(AppStage.LUCY_ALGO)} />
      )}

      {stage === AppStage.LUCY_ALGO && (
        <LucyAlgo onNext={() => setStage(AppStage.VALENTINE_ASK)} />
      )}

      {stage === AppStage.VALENTINE_ASK && (
        <ValentineAsk onYes={() => setStage(AppStage.RIGGED_SPINNER)} />
      )}

      {stage === AppStage.RIGGED_SPINNER && (
        <RiggedSpinner onWin={() => setStage(AppStage.DESTINATION_PICKER)} />
      )}

      {stage === AppStage.DESTINATION_PICKER && (
        <DestinationPicker />
      )}

      {/* Footer */}
      <div className="fixed bottom-2 right-2 text-[10px] text-gray-400 pointer-events-none opacity-50 z-50">
        Project L.U.C.Y v2.0
      </div>
    </div>
  );
};

export default App;