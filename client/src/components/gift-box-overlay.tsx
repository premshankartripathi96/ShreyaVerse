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
              {/* 3D Gift Box Container */}
              <div className="w-64 h-48 relative mx-auto" style={{ perspective: '1000px' }}>
                {/* Main Gift Box - Rectangular with 3D effect */}
                <div className="w-full h-full bg-gradient-to-br from-pink-400 to-pink-500 shadow-2xl relative transform-gpu"
                     style={{ 
                       background: 'linear-gradient(145deg, #ec4899, #db2777)',
                       boxShadow: '20px 20px 40px rgba(0,0,0,0.3), -5px -5px 20px rgba(255,255,255,0.2)',
                       transform: 'rotateX(5deg) rotateY(-5deg)'
                     }}>
                  
                  {/* Gift Box Lid - 3D effect */}
                  <div className="absolute top-0 left-0 right-0 h-12 shadow-lg transform-gpu"
                       style={{ 
                         background: 'linear-gradient(145deg, #be185d, #a21caf)',
                         boxShadow: 'inset 2px 2px 5px rgba(255,255,255,0.2), inset -2px -2px 5px rgba(0,0,0,0.3)',
                         transform: 'rotateX(-2deg)'
                       }}></div>
                  
                  {/* Ribbon Vertical - Dark Maroon */}
                  <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-8 shadow-inner"
                       style={{ 
                         background: 'linear-gradient(90deg, #7f1d1d, #991b1b, #7f1d1d)',
                         boxShadow: 'inset 2px 0 5px rgba(0,0,0,0.3), inset -2px 0 5px rgba(0,0,0,0.3)'
                       }}></div>
                  
                  {/* Ribbon Horizontal - Dark Maroon */}
                  <div className="absolute top-12 left-0 right-0 h-8 shadow-inner"
                       style={{ 
                         background: 'linear-gradient(180deg, #7f1d1d, #991b1b, #7f1d1d)',
                         boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.3), inset 0 -2px 5px rgba(0,0,0,0.3)'
                       }}></div>
                  
                  {/* 3D Bow - Dark Maroon */}
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      {/* Left bow piece */}
                      <div className="w-16 h-8 rounded-full transform rotate-12 absolute"
                           style={{ 
                             background: 'linear-gradient(145deg, #7f1d1d, #991b1b)',
                             boxShadow: '3px 3px 8px rgba(0,0,0,0.4), -1px -1px 3px rgba(255,255,255,0.1)'
                           }}></div>
                      {/* Right bow piece */}
                      <div className="w-16 h-8 rounded-full transform -rotate-12 absolute -mt-2"
                           style={{ 
                             background: 'linear-gradient(145deg, #7f1d1d, #991b1b)',
                             boxShadow: '3px 3px 8px rgba(0,0,0,0.4), -1px -1px 3px rgba(255,255,255,0.1)'
                           }}></div>
                      {/* Center knot */}
                      <div className="w-6 h-6 rounded-full mx-auto mt-1 relative z-10"
                           style={{ 
                             background: 'linear-gradient(145deg, #701a75, #86198f)',
                             boxShadow: '2px 2px 5px rgba(0,0,0,0.5), -1px -1px 2px rgba(255,255,255,0.2)'
                           }}></div>
                    </div>
                  </div>
                  
                  {/* Gift Icon */}
                  <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white">
                    <Gift className="w-12 h-12 animate-bounce drop-shadow-lg" />
                  </div>
                </div>
              </div>
            </button>

            {/* Instructions */}
            <div className="space-y-4">
              <h1 className="font-dancing text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg" 
                  style={{ color: '#be185d' }}>
                🎁 Tap to Open Your Gift! 🎁
              </h1>
              <p className="font-playfair text-xl drop-shadow-md" 
                 style={{ color: '#a21caf' }}>
                Something special is waiting for you, Shreya...
              </p>
              <div className="flex justify-center gap-2 mt-4">
                <Heart className="h-6 w-6 animate-pulse-slow" style={{ color: '#be185d' }} />
                <Heart className="h-6 w-6 animate-pulse-slow" style={{ color: '#be185d', animationDelay: '0.5s' }} />
                <Heart className="h-6 w-6 animate-pulse-slow" style={{ color: '#be185d', animationDelay: '1s' }} />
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