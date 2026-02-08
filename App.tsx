import React, { useState } from 'react';
import { VideoPlayer } from './components/VideoPlayer';
import { FlippableCard } from './components/FlippableCard';
import { ScrollReveal } from './components/ScrollReveal';
import { FallingPetals } from './components/FallingPetals';

export default function App() {
  // Application State Flow:
  // 'video' -> Playing/Finished video
  // 'card' -> Video clicked, showing the flipping cards
  // 'scroll' -> Invisible button clicked, showing final reveal
  const [stage, setStage] = useState<'video' | 'card' | 'scroll'>('video');

  // Backend option to mute video
  const MUTE_VIDEO_OPTION = false; 

  const handleVideoClick = () => {
    setStage('card');
  };

  const handleCardComplete = () => {
    setStage('scroll');
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
    
      {/* Layer 1: The Video Player (Always visible in background, blurred later) */}
      <div className={`absolute inset-0 transition-all duration-1000 ${stage !== 'video' ? 'blur-md brightness-50' : ''}`}>
        <VideoPlayer 
          isMuted={MUTE_VIDEO_OPTION} 
          onVideoClick={handleVideoClick} 
          disableInteraction={stage !== 'video'}
        />
      </div>

      {/* Layer 2: The Flippable Card Overlay */}
      {stage === 'card' && (
        <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
          <FlippableCard onComplete={handleCardComplete} />
        </div>
      )}

      {/* Layer 3: The Final Reveal Overlay (Spring Drop Card) */}
      {stage === 'scroll' && (
        <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-1000">
           {/* Falling Petals Effect */}
           <FallingPetals />
           <ScrollReveal />
        </div>
      )}

    </div>
  );
}