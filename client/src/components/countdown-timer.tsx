import { useState, useEffect } from "react";

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateCountdown = () => {
      const targetDate = new Date(new Date().getFullYear(), 9, 2); // October 2nd (month is 0-indexed)
      const now = new Date().getTime();
      
      // If October 2nd has passed this year, set target to next year
      if (now > targetDate.getTime()) {
        targetDate.setFullYear(targetDate.getFullYear() + 1);
      }
      
      const distance = targetDate.getTime() - now;
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      setTimeLeft({
        days: Math.max(0, days),
        hours: Math.max(0, hours),
        minutes: Math.max(0, minutes),
        seconds: Math.max(0, seconds)
      });
    };
    
    // Update countdown immediately and then every second
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-romantic-lightpink to-romantic-lavender">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="font-dancing text-4xl md:text-5xl font-bold text-romantic-magenta mb-4">
          Countdown to Your Special Day
        </h3>
        <p className="font-lato text-lg text-romantic-magenta mb-12">October 2nd can't come soon enough! 💕</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          <div className="romantic-card rounded-xl p-6 text-center" data-testid="countdown-days">
            <div className="countdown-digit rounded-lg p-4 mb-3">
              <span className="font-playfair text-3xl md:text-4xl font-bold">
                {timeLeft.days.toString().padStart(2, '0')}
              </span>
            </div>
            <p className="font-lato text-romantic-magenta font-semibold">Days</p>
          </div>
          
          <div className="romantic-card rounded-xl p-6 text-center" data-testid="countdown-hours">
            <div className="countdown-digit rounded-lg p-4 mb-3">
              <span className="font-playfair text-3xl md:text-4xl font-bold">
                {timeLeft.hours.toString().padStart(2, '0')}
              </span>
            </div>
            <p className="font-lato text-romantic-magenta font-semibold">Hours</p>
          </div>
          
          <div className="romantic-card rounded-xl p-6 text-center" data-testid="countdown-minutes">
            <div className="countdown-digit rounded-lg p-4 mb-3">
              <span className="font-playfair text-3xl md:text-4xl font-bold">
                {timeLeft.minutes.toString().padStart(2, '0')}
              </span>
            </div>
            <p className="font-lato text-romantic-magenta font-semibold">Minutes</p>
          </div>
          
          <div className="romantic-card rounded-xl p-6 text-center" data-testid="countdown-seconds">
            <div className="countdown-digit rounded-lg p-4 mb-3">
              <span className="font-playfair text-3xl md:text-4xl font-bold">
                {timeLeft.seconds.toString().padStart(2, '0')}
              </span>
            </div>
            <p className="font-lato text-romantic-magenta font-semibold">Seconds</p>
          </div>
        </div>
      </div>
    </section>
  );
}
