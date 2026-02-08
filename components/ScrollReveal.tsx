import React from 'react';
import { Download } from 'lucide-react';
export const ScrollReveal: React.FC = () => {
  // --- ASSET CONFIGURATION ---
  // This is the image for the third card
  const FINAL_CARD_IMG = "assets/3.png";

  const handleSaveReceipt = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Create a temporary anchor element to trigger download
    const link = document.createElement('a');
    link.href = FINAL_CARD_IMG;
    link.download = 'DateReceipt.jpg'; // The name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    // Container uses the same dimensions as FlippableCard (2:3 aspect ratio)
    <div className="flex flex-col items-center gap-8 animate-spring-drop z-50">
      <div className="w-[300px] h-[450px] sm:w-[400px] sm:h-[600px] relative group">
      
      {/* Card Visuals */}
      <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl border-4 border-white/10 bg-white relative">
        <img 
          src={FINAL_CARD_IMG} 
          alt="Final Reveal" 
          className="w-full h-full object-cover"
        />
        
        {/* Optional overlay for better integration */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
      </div>
      </div>
      {/* Save Receipt Button */}
      <button 
        onClick={handleSaveReceipt}
        className="group relative px-8 py-3 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-white tracking-[0.2em] text-xs transition-all duration-300 flex items-center gap-3 overflow-hidden cursor-pointer"
      >
        <span className="relative z-10 flex items-center gap-2">
          <Download size={16} className="text-white/80 group-hover:text-white" />
          SAVE RECEIPT
        </span>
        <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </button>
    </div>
  );
};