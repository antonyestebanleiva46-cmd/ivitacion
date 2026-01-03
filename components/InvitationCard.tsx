
import React from 'react';

interface InvitationCardProps {
  isOpen: boolean;
  isExpanded: boolean;
  imageUrl: string;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({ isOpen, isExpanded, imageUrl }) => {
  return (
    <div 
      className={`
        absolute transition-all ease-[cubic-bezier(0.23,1,0.32,1)] duration-[1100ms]
        ${isExpanded 
          ? 'fixed inset-0 w-full h-full z-[100] translate-x-0 translate-y-0 scale-100 opacity-100' 
          : 'w-[92%] h-[94%] left-[4%] top-[3%]'
        }
        ${isOpen && !isExpanded 
          ? 'z-10 -translate-y-[70%] opacity-100 scale-105 shadow-2xl' 
          : !isExpanded ? 'z-0 translate-y-0 opacity-0 scale-90 pointer-events-none' : ''
        }
      `}
      style={{
        perspective: '2500px',
        transformStyle: 'preserve-3d',
      }}
    >
      <div className={`
        relative w-full h-full flex items-center justify-center transition-all duration-1000
        ${isExpanded ? 'bg-[#fdf6f0]/95 backdrop-blur-md' : ''}
      `}>
        
        {/* CONTENEDOR DE LA TARJETA */}
        <div className={`
          relative transition-all duration-[1000ms] ease-[cubic-bezier(0.19,1,0.22,1)]
          ${isExpanded 
            ? 'w-[90%] h-[85vh] md:w-auto md:h-[90vh] aspect-[2/3] shadow-[0_20px_50px_rgba(0,0,0,0.15)]' 
            : 'w-full h-full'
          }
        `}
        style={{
          transformStyle: 'preserve-3d',
        }}>
          
          {/* ESTADO EXPANDIDO: Imagen única y plana para evitar el look "doblado" */}
          {isExpanded && (
            <div className="absolute inset-0 z-50 animate-in fade-in duration-500">
              <img 
                src={imageUrl} 
                alt="Invitación Completa" 
                className="w-full h-full object-contain md:object-cover bg-white"
              />
            </div>
          )}

          {/* ESTADO DE TRANSICIÓN (DOBLADA): Solo visible cuando sale del sobre */}
          {!isExpanded && (
            <>
              {/* Mitad Superior (La que se despliega) */}
              <div 
                className="absolute top-0 left-0 w-full h-1/2 origin-bottom transition-transform duration-[1200ms]"
                style={{
                  transform: 'rotateX(-179deg)',
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                  zIndex: 30,
                }}
              >
                <div className="w-full h-full overflow-hidden bg-white">
                  <img 
                    src={imageUrl} 
                    alt="Parte Superior" 
                    className="w-full h-[200%] object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                </div>
              </div>

              {/* Mitad Inferior (Base) */}
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white overflow-hidden z-10">
                <img 
                  src={imageUrl} 
                  alt="Parte Inferior" 
                  className="w-full h-[200%] object-cover object-bottom"
                  style={{ transform: 'translateY(-50%)' }}
                />
              </div>

              {/* Reverso decorativo mientras vuela */}
              <div 
                className="absolute top-0 left-0 w-full h-1/2 bg-[#fdfdfd] origin-bottom transition-transform duration-[1200ms]"
                style={{
                  transform: 'rotateX(-179deg) translateZ(-1px)',
                  backfaceVisibility: 'hidden',
                  zIndex: 20,
                }}
              >
                <div className="w-full h-full flex items-center justify-center border-2 border-amber-50">
                   <div className="w-12 h-[1px] bg-amber-200/30"></div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Detector de clics para cerrar */}
        {isExpanded && (
          <div className="absolute inset-0 z-[60] cursor-pointer" aria-label="Cerrar" />
        )}
      </div>
    </div>
  );
};
