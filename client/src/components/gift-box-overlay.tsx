import { useState, useEffect } from "react";
import { Gift, Heart } from "lucide-react";

interface GiftBoxOverlayProps {
  onComplete: () => void;
}

export default function GiftBoxOverlay({ onComplete }: GiftBoxOverlayProps) {
  const [stage, setStage] = useState<'idle' | 'clicked' | 'fading'>('idle');

  // Lock body scroll while overlay is visible
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleGiftClick = () => {
    if (stage !== 'idle') return;
    
    setStage('clicked');
    
    // Show surprise message for 2 seconds, then start fade out
    setTimeout(() => {
      setStage('fading');
      // Complete fade out after animation
      setTimeout(() => {
        onComplete();
      }, 700); // Match transition duration
    }, 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleGiftClick();
    }
  };

  return (
    <div 
      className={`fixed inset-0 z-[9999] bg-gradient-to-br from-romantic-lavender via-romantic-lightpink to-romantic-hotpink flex items-center justify-center transition-opacity duration-700 ease-out ${
        stage === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Birthday surprise gift box"
      data-testid="overlay-root"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-6xl animate-float">💕</div>
        <div className="absolute top-20 right-20 text-4xl animate-float" style={{ animationDelay: '1s' }}>🎂</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-float" style={{ animationDelay: '2s' }}>🎈</div>
        <div className="absolute bottom-10 right-10 text-4xl animate-float" style={{ animationDelay: '0.5s' }}>✨</div>
        <div className="absolute top-1/2 left-10 text-3xl animate-float" style={{ animationDelay: '1.5s' }}>🌸</div>
        <div className="absolute top-1/2 right-10 text-3xl animate-float" style={{ animationDelay: '2.5s' }}>🎀</div>
      </div>

      <div className="text-center max-w-md mx-auto px-4">
        {stage === 'idle' && (
          <>
            {/* Gift Box */}
            <button 
              className="relative mx-auto mb-8 cursor-pointer transform hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-white/50"
              onClick={handleGiftClick}
              onKeyDown={handleKeyDown}
              aria-label="Click to open your birthday surprise"
              tabIndex={0}
              data-testid="overlay-gift"
            >
              {/* Modern 3D Gift Box Container */}
              <div className="w-72 h-52 relative mx-auto" style={{ perspective: '1200px' }}>
                {/* Main Gift Box - Modern Rectangular with Glass Effect */}
                <div className="w-full h-full relative transform-gpu transition-all duration-500 hover:scale-105"
                     style={{ 
                       background: 'linear-gradient(135deg, #f8bbd9 0%, #ec4899 25%, #db2777 75%, #be185d 100%)',
                       boxShadow: `
                         0 25px 50px rgba(236, 72, 153, 0.4),
                         0 15px 35px rgba(0, 0, 0, 0.2),
                         inset 0 1px 0 rgba(255, 255, 255, 0.3),
                         inset 0 -1px 0 rgba(0, 0, 0, 0.1)
                       `,
                       transform: 'rotateX(8deg) rotateY(-8deg)',
                       borderRadius: '12px',
                       backdropFilter: 'blur(8px)',
                       border: '1px solid rgba(255, 255, 255, 0.2)'
                     }}>
                  
                  {/* Modern Geometric Pattern Overlay */}
                  <div className="absolute inset-0 opacity-20 rounded-xl overflow-hidden">
                    <div className="absolute inset-0"
                         style={{
                           background: `
                             radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 2px, transparent 2px),
                             radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2) 1px, transparent 1px),
                             linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.1) 50%, transparent 60%)
                           `,
                           backgroundSize: '25px 25px, 15px 15px, 100% 100%'
                         }}></div>
                  </div>
                  
                  {/* Gift Box Lid - Modern Glossy Effect */}
                  <div className="absolute top-0 left-0 right-0 h-14 transform-gpu rounded-t-xl"
                       style={{ 
                         background: 'linear-gradient(135deg, #f3e8ff 0%, #be185d 30%, #a21caf 70%, #701a75 100%)',
                         boxShadow: `
                           inset 0 2px 4px rgba(255,255,255,0.4),
                           inset 0 -2px 4px rgba(0,0,0,0.2),
                           0 4px 15px rgba(190, 24, 93, 0.3)
                         `,
                         transform: 'rotateX(-3deg)',
                         border: '1px solid rgba(255, 255, 255, 0.3)',
                         borderBottom: 'none'
                       }}></div>
                  
                  {/* Modern Ribbon Vertical - Metallic Maroon */}
                  <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-10"
                       style={{ 
                         background: `
                           linear-gradient(90deg, 
                             #7f1d1d 0%, 
                             #991b1b 25%, 
                             #b91c1c 50%, 
                             #991b1b 75%, 
                             #7f1d1d 100%
                           )
                         `,
                         boxShadow: `
                           inset 3px 0 6px rgba(0,0,0,0.3),
                           inset -3px 0 6px rgba(0,0,0,0.3),
                           inset 0 0 0 1px rgba(255,255,255,0.1)
                         `,
                         borderLeft: '1px solid rgba(255, 255, 255, 0.2)',
                         borderRight: '1px solid rgba(255, 255, 255, 0.2)'
                       }}></div>
                  
                  {/* Modern Ribbon Horizontal - Metallic Maroon */}
                  <div className="absolute top-14 left-0 right-0 h-10"
                       style={{ 
                         background: `
                           linear-gradient(180deg, 
                             #7f1d1d 0%, 
                             #991b1b 25%, 
                             #b91c1c 50%, 
                             #991b1b 75%, 
                             #7f1d1d 100%
                           )
                         `,
                         boxShadow: `
                           inset 0 3px 6px rgba(0,0,0,0.3),
                           inset 0 -3px 6px rgba(0,0,0,0.3),
                           inset 0 0 0 1px rgba(255,255,255,0.1)
                         `,
                         borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                         borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
                       }}></div>
                  
                  {/* Modern 3D Bow - Sophisticated Maroon */}
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      {/* Left bow piece - Modern style */}
                      <div className="w-20 h-10 transform rotate-12 absolute"
                           style={{ 
                             background: `
                               linear-gradient(145deg, 
                                 #7f1d1d 0%, 
                                 #991b1b 30%, 
                                 #b91c1c 50%, 
                                 #991b1b 70%, 
                                 #7f1d1d 100%
                               )
                             `,
                             boxShadow: `
                               4px 4px 12px rgba(0,0,0,0.4),
                               -2px -2px 6px rgba(255,255,255,0.1),
                               inset 1px 1px 3px rgba(255,255,255,0.2)
                             `,
                             borderRadius: '50% 50% 50% 20%',
                             border: '1px solid rgba(255, 255, 255, 0.1)'
                           }}></div>
                      {/* Right bow piece - Modern style */}
                      <div className="w-20 h-10 transform -rotate-12 absolute -mt-2"
                           style={{ 
                             background: `
                               linear-gradient(145deg, 
                                 #7f1d1d 0%, 
                                 #991b1b 30%, 
                                 #b91c1c 50%, 
                                 #991b1b 70%, 
                                 #7f1d1d 100%
                               )
                             `,
                             boxShadow: `
                               4px 4px 12px rgba(0,0,0,0.4),
                               -2px -2px 6px rgba(255,255,255,0.1),
                               inset 1px 1px 3px rgba(255,255,255,0.2)
                             `,
                             borderRadius: '50% 50% 20% 50%',
                             border: '1px solid rgba(255, 255, 255, 0.1)'
                           }}></div>
                      {/* Center knot - Premium style */}
                      <div className="w-8 h-8 rounded-full mx-auto mt-1 relative z-10"
                           style={{ 
                             background: `
                               radial-gradient(circle at 30% 30%, 
                                 #f3e8ff 0%, 
                                 #701a75 40%, 
                                 #86198f 60%, 
                                 #581c87 100%
                               )
                             `,
                             boxShadow: `
                               3px 3px 8px rgba(0,0,0,0.5),
                               -1px -1px 4px rgba(255,255,255,0.3),
                               inset 0 0 0 1px rgba(255,255,255,0.2)
                             `,
                             border: '1px solid rgba(255, 255, 255, 0.1)'
                           }}></div>
                    </div>
                  </div>
                  
                  {/* Modern Gift Icon with Glow */}
                  <div className="absolute bottom-14 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      <Gift className="w-14 h-14 text-white drop-shadow-2xl animate-bounce" 
                            style={{ 
                              filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.8)) drop-shadow(0 0 20px rgba(236,72,153,0.6))'
                            }} />
                      {/* Glow effect behind icon */}
                      <div className="absolute inset-0 bg-white/30 blur-xl rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  
                  {/* Subtle sparkle effects */}
                  <div className="absolute top-4 right-6 w-2 h-2 bg-white rounded-full opacity-80 animate-pulse" style={{ animationDelay: '0s' }}></div>
                  <div className="absolute top-8 right-12 w-1 h-1 bg-white rounded-full opacity-60 animate-pulse" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute bottom-8 left-6 w-1.5 h-1.5 bg-white rounded-full opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>
              </div>
            </button>

            {/* Modern Instructions */}
            <div className="space-y-6">
              <h1 className="font-dancing text-5xl md:text-6xl font-bold mb-6 tracking-wide" 
                  style={{ 
                    background: 'linear-gradient(135deg, #be185d 0%, #ec4899 50%, #f472b6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 4px 8px rgba(190, 24, 93, 0.3))'
                  }}>
                ✨ Tap to Open Your Gift! ✨
              </h1>
              <p className="font-playfair text-2xl font-medium tracking-wide" 
                 style={{ 
                   background: 'linear-gradient(135deg, #a21caf 0%, #be185d 100%)',
                   WebkitBackgroundClip: 'text',
                   WebkitTextFillColor: 'transparent',
                   backgroundClip: 'text',
                   filter: 'drop-shadow(0 2px 4px rgba(162, 28, 175, 0.3))'
                 }}>
                Something magical awaits you, Shreya...
              </p>
              <div className="flex justify-center gap-3 mt-6">
                <div className="relative">
                  <Heart className="h-7 w-7 animate-pulse-slow" style={{ color: '#be185d' }} />
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 opacity-30 blur-sm animate-pulse-slow"></div>
                </div>
                <div className="relative" style={{ animationDelay: '0.5s' }}>
                  <Heart className="h-7 w-7 animate-pulse-slow" style={{ color: '#ec4899' }} />
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500 opacity-30 blur-sm animate-pulse-slow"></div>
                </div>
                <div className="relative" style={{ animationDelay: '1s' }}>
                  <Heart className="h-7 w-7 animate-pulse-slow" style={{ color: '#be185d' }} />
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 opacity-30 blur-sm animate-pulse-slow"></div>
                </div>
              </div>
            </div>
          </>
        )}

        {stage === 'clicked' && (
          <div 
            className="text-center animate-in fade-in duration-500"
            data-testid="text-surprise"
            aria-live="polite"
          >
            <div className="mb-8">
              <div className="text-8xl mb-4 animate-bounce">🎉</div>
              <div className="flex justify-center gap-2 mb-6">
                <span className="text-4xl animate-float">🐰</span>
                <span className="text-4xl animate-float" style={{ animationDelay: '0.5s' }}>💕</span>
                <span className="text-4xl animate-float" style={{ animationDelay: '1s' }}>🐻</span>
              </div>
            </div>
            
            <h1 className="font-dancing text-5xl md:text-6xl font-bold mb-6 drop-shadow-lg leading-tight" 
                style={{ color: '#be185d' }}>
              Shreya, here is something for you! 💝
            </h1>
            
            <p className="font-playfair text-2xl drop-shadow-md" 
               style={{ color: '#a21caf' }}>
              From your new friend who wanted to make your birthday extra special! ✨
            </p>
            
            <div className="mt-6 flex justify-center">
              <div className="animate-spin">
                <Heart className="h-8 w-8" style={{ color: '#be185d' }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}