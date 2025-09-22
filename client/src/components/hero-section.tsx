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
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-romantic-hotpink shadow-lg bg-gradient-to-br from-romantic-lightpink to-romantic-hotpink">
                <img 
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='80' fill='%23f8f9fa' stroke='%23ec407a' stroke-width='2'/%3E%3Ctext x='100' y='110' text-anchor='middle' fill='%23ec407a' font-size='16' font-family='Arial'%3EAdd Shreya's%3C/text%3E%3Ctext x='100' y='130' text-anchor='middle' fill='%23ec407a' font-size='16' font-family='Arial'%3EPhoto Here%3C/text%3E%3C/svg%3E" 
                  alt="Shreya's Photo - Replace this dummy image" 
                  className="w-full h-full object-cover"
                  data-testid="img-shreya-placeholder"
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
