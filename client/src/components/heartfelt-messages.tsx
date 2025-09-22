import { Heart, Star, Gift, Rainbow } from "lucide-react";

const messages = [
  {
    icon: Heart,
    title: "To My Dearest Friend",
    message: "On this special day, I want you to know how grateful I am to have you in my life. Your friendship brings so much joy, laughter, and love into every moment we share together."
  },
  {
    icon: Star,
    title: "You're Amazing",
    message: "Your kindness, strength, and beautiful spirit inspire everyone around you. May this new year of your life be filled with endless happiness, love, and all your heart desires."
  },
  {
    icon: Gift,
    title: "Birthday Wishes",
    message: "May your birthday be as wonderful and extraordinary as you are! Here's to another year of beautiful memories, amazing adventures, and dreams coming true."
  },
  {
    icon: Rainbow,
    title: "Forever Friends",
    message: "Through every season of life, you've been a constant source of light and love. Thank you for being the most incredible friend anyone could ask for. Happy Birthday, beautiful soul!"
  }
];

export default function HeartfeltMessages() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="font-dancing text-4xl md:text-5xl font-bold gradient-text mb-4">
            From the Heart
          </h3>
          <p className="font-lato text-lg text-muted-foreground">Special wishes just for you 💝</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {messages.map((message, index) => {
            const IconComponent = message.icon;
            return (
              <div 
                key={index}
                className="romantic-card rounded-xl p-8 text-center transform hover:scale-105 transition-transform duration-300"
                data-testid={`message-card-${index}`}
              >
                <div className="mb-6">
                  <IconComponent className="text-romantic-hotpink text-3xl h-8 w-8 mx-auto animate-pulse-slow" />
                </div>
                <h4 className="font-playfair text-2xl font-bold text-romantic-magenta mb-4">
                  {message.title}
                </h4>
                <p className="font-lato text-romantic-magenta leading-relaxed">
                  {message.message}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
