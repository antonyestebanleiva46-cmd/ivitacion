
import React from 'react';

interface EnvelopeProps {
  isOpen: boolean;
}

export const Envelope: React.FC<EnvelopeProps> = ({ isOpen }) => {
  return (
    <div className="absolute inset-0 preserve-3d transition-transform duration-1000">
      {/* 1. Fondo del sobre (Interior trasero) */}
      <div className="absolute inset-0 bg-[#fffefc] border border-amber-100 rounded-sm shadow-xl z-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#8b5e3c_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>
      
      {/* 2. Solapa Superior (Cierre) */}
      <div 
        className={`absolute top-0 left-0 w-full h-[55%] origin-top transition-transform duration-700 ease-in-out z-40 preserve-3d ${
          isOpen ? '-rotate-x-180' : 'rotate-x-0'
        }`}
        style={{
          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          backgroundColor: '#ffffff',
          boxShadow: isOpen ? 'none' : '0 8px 20px -5px rgba(0, 0, 0, 0.15)'
        }}
      >
        <div className="absolute inset-0 bg-amber-50/10"></div>
        {/* Sello de lacre */}
        {!isOpen && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-[#8b1a1a] rounded-full shadow-lg flex items-center justify-center border-4 border-amber-900/10 transition-transform hover:scale-110">
            <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-cursive select-none">V</span>
            </div>
          </div>
        )}
      </div>

      {/* 3. Bolsillo Frontal (Capas que abrazan la tarjeta) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {/* Laterales */}
        <div 
          className="absolute inset-0 bg-[#fafafa]" 
          style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }}
        ></div>
        <div 
          className="absolute inset-0 bg-[#fafafa]" 
          style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }}
        ></div>
        {/* Parte inferior que sella el bolsillo */}
        <div 
          className="absolute inset-0 bg-[#ffffff] shadow-[0_-8px_20px_rgba(0,0,0,0.04)]" 
          style={{ clipPath: 'polygon(0 100%, 50% 45%, 100% 100%)' }}
        ></div>
      </div>
    </div>
  );
};
