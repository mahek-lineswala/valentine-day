import React, { useState } from 'react';

interface FlippableCardProps {
  onComplete: () => void;
}

export const FlippableCard: React.FC<FlippableCardProps> = ({ onComplete }) => {
  // Simplified state: Card just exists, waiting to be flipped.
  const [isFlipped, setIsFlipped] = useState(false);

  // Logic for the inner card interaction
  // 'none' = Question phase, 'A' = Top option clicked, 'B' = Bottom option clicked
  const [responseType, setResponseType] = useState<'none' | 'A' | 'B'>('none');

  // --- ASSET CONFIGURATION ---
  const FRONT_IMG = "assets/1.png"; // Cover of the card
  const QUESTION_IMG = "assets/2.png"; // Inside left/main content
  const RESPONSE_IMG_A = "assets/mhm.png"; 
  const RESPONSE_IMG_B = "assets/ofcourse.png"; 

  // --- HANDLERS ---
  const handleCardClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
    }
  };

  const handleOptionClick = (type: 'A' | 'B') => (e: React.MouseEvent) => {
    e.stopPropagation();
    setResponseType(type);
  };

  const handleStampClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onComplete();
  };

  const getBackImage = () => {
    switch (responseType) {
      case 'A': return RESPONSE_IMG_A;
      case 'B': return RESPONSE_IMG_B;
      default: return QUESTION_IMG;
    }
  };

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* 
         Pop In Animation Wrapper 
         The card appears immediately with a scale/fade effect.
      */}
      <div className="relative w-[300px] h-[450px] sm:w-[400px] sm:h-[600px] perspective-2000 group animate-pop-in">
        <div 
          className={`relative w-full h-full transition-transform duration-1000 transform-style-3d shadow-2xl ${isFlipped ? 'rotate-y-neg-180' : ''}`}
          onClick={handleCardClick}
        >
          {/* --- FRONT (Cover) --- */}
          <div className="absolute inset-0 w-full h-full backface-hidden cursor-pointer rounded-xl overflow-hidden border-4 border-white/10">
            <img src={FRONT_IMG} alt="Card Cover" className="w-full h-full object-cover" />
            {!isFlipped && (
               <div className="absolute bottom-4 left-0 w-full text-center text-white/80 animate-pulse text-sm font-light tracking-widest">
                 CLICK TO REVEAL
               </div>
            )}
          </div>

          {/* --- BACK (Content/Question) --- */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-neg-180 rounded-xl overflow-hidden border-4 border-white/10 bg-white">
            <img src={getBackImage()} alt="Card Inside" className="w-full h-full object-cover" />
            
          {/* 
                PHASE 1: OPTIONS (A/B)
                This wrapper applies the "Options" cursors (URL 3 & 4) to this area and its buttons.
            */}
            {responseType === 'none' && (
              <div className="absolute inset-0 cursor-scope-options">
                <button 
                  onClick={handleOptionClick('A')}
                  className="absolute left-[10%] w-[80%] h-[8%] z-50 focus:outline-none"
                  style={{ top: '65%' }} 
                />
                <button 
                  onClick={handleOptionClick('B')}
                  className="absolute left-[10%] w-[80%] h-[8%] z-50 focus:outline-none"
                  style={{ top: '75%' }} 
                />
              </div>
            )}

            {/* 
                PHASE 2: STAMP 
                This button applies the specific "Stamp" cursor (URL 5).
                It lives outside the options wrapper, so the rest of the card defaults to global cursor logic.
            */}
            {responseType !== 'none' && (
              <button 
                onClick={handleStampClick}
                className="absolute left-[41%] w-[10%] h-[7%] z-50 focus:outline-none cursor-pointer"
                style={{ bottom: '5%' }} 
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};