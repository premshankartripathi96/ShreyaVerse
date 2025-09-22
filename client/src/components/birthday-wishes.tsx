import { useState } from "react";
import { Gift, Heart, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const friendshipMessages = [
  {
    title: "New Beginnings 🌸",
    message: "Hey Shreya! 🐰 Even though we just became friends, I already know you're someone special! Here's to all the fun adventures ahead of us! 💕",
    icon: "🐰"
  },
  {
    title: "Dudu & Bubu Say Hi! 🐻",
    message: "Dudu and Bubu wanted me to tell you: 'New friends are like stars - you may not always see them, but you know they're always there!' Happy Birthday! ✨",
    icon: "🐻"
  },
  {
    title: "Friendship Goals 🌟",
    message: "I love how easy it is to talk to you! 🐨 It feels like we've been friends forever. Can't wait to make more memories together! 🎈",
    icon: "🐨"
  },
  {
    title: "Sweet Like You 🍰",
    message: "Just like Bubu loves honey, I'm already loving our friendship! 🐝 You have such a warm heart, Shreya. Hope your birthday is as sweet as you! 🍯",
    icon: "🐝"
  },
  {
    title: "Adventure Buddies 🚀",
    message: "Dudu says the best journeys start with new friends! 🐸 I'm so excited to see where our friendship takes us. Happy Birthday, adventure buddy! 🗺️",
    icon: "🐸"
  },
  {
    title: "Kindred Spirits 💫",
    message: "You know that feeling when you meet someone and just click? 🦋 That's exactly how I felt when we became friends! Here's to many more laughs together! 😊",
    icon: "🦋"
  }
];

export default function BirthdayWishes() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-romantic-lavender to-romantic-lightpink">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="font-dancing text-4xl md:text-5xl font-bold text-romantic-magenta mb-4">
            A Special Gift for You
          </h3>
          <p className="font-lato text-lg text-romantic-magenta">
            Something sweet from your new friend! 💝
          </p>
        </div>

        {/* Gift Box Section */}
        <div className="text-center">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <div className="inline-block cursor-pointer transform hover:scale-105 transition-transform duration-300">
                <div className="relative">
                  {/* Gift Box */}
                  <div className="w-48 h-48 mx-auto mb-8 bg-gradient-to-br from-romantic-hotpink to-romantic-deeppink rounded-lg shadow-2xl relative overflow-hidden">
                    {/* Gift Box Lid */}
                    <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-r from-romantic-gold to-yellow-400 shadow-lg"></div>
                    {/* Ribbon Vertical */}
                    <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-8 bg-gradient-to-b from-romantic-gold to-yellow-400"></div>
                    {/* Ribbon Horizontal */}
                    <div className="absolute top-12 left-0 right-0 h-8 bg-gradient-to-r from-romantic-gold to-yellow-400"></div>
                    {/* Bow */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <div className="w-16 h-8 bg-gradient-to-r from-romantic-gold to-yellow-400 rounded-full transform rotate-12"></div>
                      <div className="w-16 h-8 bg-gradient-to-r from-romantic-gold to-yellow-400 rounded-full transform -rotate-12 -mt-6"></div>
                      <div className="w-4 h-4 bg-romantic-deeppink rounded-full mx-auto -mt-2 relative z-10"></div>
                    </div>
                    {/* Gift Icon */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white">
                      <Gift className="w-12 h-12 animate-bounce" />
                    </div>
                  </div>
                  
                  <Button 
                    className="bg-gradient-to-r from-romantic-hotpink to-romantic-deeppink hover:from-romantic-deeppink hover:to-romantic-hotpink text-white font-semibold text-lg px-8 py-3 rounded-full shadow-lg"
                    data-testid="button-open-gift"
                  >
                    🎁 Open Your Gift! 🎁
                  </Button>
                </div>
              </div>
            </DialogTrigger>
            
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-gradient-to-br from-romantic-lightpink to-white border-romantic-hotpink border-2">
              <DialogHeader>
                <DialogTitle className="font-dancing text-3xl text-romantic-magenta text-center mb-4">
                  💕 Sweet Messages from Your New Friend 💕
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4 p-4">
                {friendshipMessages.map((msg, index) => (
                  <Card key={index} className="romantic-card border-romantic-hotpink/20 hover:shadow-lg transition-shadow duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="font-playfair text-lg text-romantic-magenta flex items-center gap-3">
                        <span className="text-2xl">{msg.icon}</span>
                        {msg.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-lato text-romantic-magenta leading-relaxed">
                        {msg.message}
                      </p>
                    </CardContent>
                  </Card>
                ))}
                
                <div className="text-center mt-6 p-6 bg-gradient-to-r from-romantic-lightpink to-romantic-hotpink/20 rounded-xl">
                  <div className="flex justify-center gap-2 mb-4">
                    <span className="text-2xl">🐰</span>
                    <Heart className="text-romantic-hotpink h-6 w-6 animate-pulse-slow" />
                    <span className="text-2xl">🐻</span>
                  </div>
                  <p className="font-dancing text-xl text-romantic-magenta">
                    "From your new friend who's so grateful to have met you! 🌸 Here's to building an amazing friendship together, Shreya! 💝"
                  </p>
                  <p className="font-lato text-sm text-romantic-magenta/80 mt-2">
                    - With love and birthday wishes 🎂✨
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}