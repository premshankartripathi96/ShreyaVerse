import { Heart, Cake, Gift, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      {/* Hero background with romantic gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-romantic-lavender via-romantic-lightpink to-romantic-hotpink opacity-30"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Main Birthday Greeting */}
        <div className="animate-bounce-slow mb-8" data-testid="birthday-greeting">
          <h1 className="font-dancing text-6xl md:text-8xl lg:text-9xl font-bold gradient-text mb-4">
            Happy Birthday
          </h1>
          
          {/* Circular image frame for Shreya */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-romantic-hotpink shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b589?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="Shreya" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-white/30 shadow-inner"></div>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <Heart className="h-8 w-8 text-romantic-hotpink animate-pulse-slow" />
            <h2 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-romantic-magenta" data-testid="name-display">
              Shreya
            </h2>
            <Heart className="h-8 w-8 text-romantic-hotpink animate-pulse-slow" />
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="flex justify-center gap-8 mb-8" data-testid="decorative-icons">
          <div className="animate-float">
            <Cake className="text-romantic-gold text-4xl h-10 w-10" />
          </div>
          <div className="animate-float" style={{ animationDelay: '1s' }}>
            <Gift className="text-romantic-deeppink text-4xl h-10 w-10" />
          </div>
          <div className="animate-float" style={{ animationDelay: '2s' }}>
            <Star className="text-romantic-gold text-4xl h-10 w-10" />
          </div>
        </div>
        
        <p className="font-playfair text-xl md:text-2xl text-romantic-magenta font-medium" data-testid="celebration-message">
          Celebrating the most amazing person on her special day! 🎉
        </p>
      </div>
    </section>
  );
}
