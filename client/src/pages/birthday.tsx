import { useState } from "react";
import FloatingHearts from "@/components/floating-hearts";
import HeroSection from "@/components/hero-section";
import CountdownTimer from "@/components/countdown-timer";
import HeartfeltMessages from "@/components/heartfelt-messages";
import MemoryGallery from "@/components/memory-gallery";
import CelebrationQuotes from "@/components/celebration-quotes";
import BirthdayWishes from "@/components/birthday-wishes";
import ConfettiAnimation from "@/components/confetti-animation";
import GiftBoxOverlay from "@/components/gift-box-overlay";
import { Heart, Cake, Gift, Star } from "lucide-react";

export default function BirthdayPage() {
  const [showOverlay, setShowOverlay] = useState(true);

  return (
    <div className="overflow-x-hidden" data-testid="birthday-page">
      {/* Gift Box Overlay - Shows first before everything else */}
      {showOverlay && (
        <GiftBoxOverlay onComplete={() => setShowOverlay(false)} />
      )}
      {/* Confetti Animation - Only after overlay is dismissed */}
      {!showOverlay && <ConfettiAnimation />}
      
      {/* Floating Hearts Animation */}
      <FloatingHearts />

      {/* Hero Section */}
      <HeroSection />

      {/* Countdown Section */}
      <CountdownTimer />

      {/* Heartfelt Message Section */}
      <HeartfeltMessages />

      {/* Memory Gallery */}
      <MemoryGallery />

      {/* Celebration Quotes */}
      <CelebrationQuotes />

      {/* Birthday Wishes Collection */}
      <BirthdayWishes />

      {/* Footer */}
      <footer className="py-16 px-4 bg-gradient-to-r from-romantic-hotpink to-romantic-deeppink text-white" data-testid="birthday-footer">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h4 className="font-dancing text-3xl md:text-4xl font-bold mb-4">
              Have the Most Amazing Birthday, Shreya! 🎉
            </h4>
            <p className="font-lato text-lg opacity-90">
              You deserve all the happiness, love, and joy in the world. Here's to another year of being absolutely wonderful!
            </p>
          </div>
          
          <div className="flex justify-center gap-6 mb-8" data-testid="footer-icons">
            <div className="animate-float">
              <Heart className="text-3xl h-8 w-8" />
            </div>
            <div className="animate-float" style={{ animationDelay: '0.5s' }}>
              <Cake className="text-3xl h-8 w-8" />
            </div>
            <div className="animate-float" style={{ animationDelay: '1s' }}>
              <Gift className="text-3xl h-8 w-8" />
            </div>
            <div className="animate-float" style={{ animationDelay: '1.5s' }}>
              <Star className="text-3xl h-8 w-8" />
            </div>
          </div>
          
          <p className="font-lato text-sm opacity-75">
            Made with 💕 for the most amazing friend in the world
          </p>
        </div>
      </footer>
    </div>
  );
}
