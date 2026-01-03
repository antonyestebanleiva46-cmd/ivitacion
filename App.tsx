
import React, { useState, useCallback } from 'react';
import { Envelope } from './components/Envelope';
import { InvitationCard } from './components/InvitationCard';
import { Sparkles, Camera } from 'lucide-react';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [cardImage, setCardImage] = useState<string>('https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop');

  const handleInteraction = useCallback(() => {
    if (!isOpen) {
      setIsOpen(true);
      // Tiempo justo para que la tarjeta salga del sobre antes de aplanarse
      setTimeout(() => {
        setIsExpanded(true);
      }, 750);
    } else if (isExpanded) {
      setIsExpanded(false);
      setTimeout(() => {
        setIsOpen(false);
      }, 900);
    }
  }, [isOpen, isExpanded]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCardImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#fdf6f0] flex flex-col items-center justify-center">
      {/* Background soft glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8)_0%,rgba(253,246,240,1)_100%)]" />

      {/* Main Header UI */}
      <div className={`absolute top-[12%] left-0 w-full text-center z-10 transition-all duration-1000 px-6 ${isOpen ? 'opacity-0 -translate-y-8' : 'opacity-100'}`}>
        <h1 className="text-[#5d4037] font-cursive text-7xl md:text-9xl mb-2">
          Invitación
        </h1>
        <p className="text-[#a1887f] font-serif text-[10px] md:text-xs tracking-[0.4em] uppercase font-medium">
          Pulsa para abrir el sobre
        </p>
        <div className="mt-6 flex justify-center">
          <div className="w-1 h-1 bg-amber-400/40 rounded-full mx-1"></div>
          <div className="w-1 h-1 bg-amber-400/60 rounded-full mx-1"></div>
          <div className="w-1 h-1 bg-amber-400/40 rounded-full mx-1"></div>
        </div>
      </div>

      {/* Interactive Zone */}
      <div 
        className={`relative transition-all duration-700 ${isExpanded ? 'z-[100]' : 'z-20 cursor-pointer'}`}
        onClick={handleInteraction}
      >
        <div className="relative w-[300px] h-[200px] md:w-[500px] md:h-[340px]">
          {/* Envelope */}
          <div className={`absolute inset-0 transition-all duration-1000 ${isExpanded ? 'opacity-0 scale-95' : 'opacity-100'}`}>
            <Envelope isOpen={isOpen} />
          </div>
          
          {/* Invitation Card */}
          <InvitationCard 
            isOpen={isOpen} 
            isExpanded={isExpanded} 
            imageUrl={cardImage}
          />
        </div>
      </div>

      {/* Personalization Button (Mobile/Tablet Friendly) */}
      {!isOpen && (
        <label className="absolute bottom-12 cursor-pointer flex items-center space-x-2 bg-white border border-[#ece0d1] rounded-full px-5 py-2.5 shadow-sm hover:shadow-md transition-all z-50 active:scale-95 group">
          <Camera className="w-4 h-4 text-[#8d6e63] group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold text-[#5d4037] uppercase tracking-widest">Personalizar</span>
          <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
        </label>
      )}

      {/* Close Guide */}
      {isExpanded && (
        <div className="fixed bottom-10 left-0 w-full text-center z-[120] animate-pulse pointer-events-none">
          <p className="text-stone-400 font-serif italic text-[10px] tracking-[0.3em] uppercase">
            Pulsa para guardar en el sobre
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
