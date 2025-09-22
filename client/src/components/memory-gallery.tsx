const memories = [
  {
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    title: "Best Friends Forever",
    description: "That amazing day when we laughed until our stomachs hurt! 💕",
    alt: "Friends celebrating at birthday party"
  },
  {
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
    title: "Adventure Together",
    description: "Our spontaneous road trip - best decision ever! 🚗",
    alt: "Friends taking selfie outdoors"
  },
  {
    image: "https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg?auto=compress&cs=tinysrgb&w=800&h=600",
    title: "Sweet Celebrations",
    description: "Making wishes come true, one candle at a time! 🎂",
    alt: "Birthday cake with candles"
  }
];

export default function MemoryGallery() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-romantic-lavender to-romantic-lightpink">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="font-dancing text-4xl md:text-5xl font-bold text-romantic-magenta mb-4">
            Beautiful Memories
          </h3>
          <p className="font-lato text-lg text-romantic-magenta">Celebrating all the wonderful moments together 📸</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {memories.map((memory, index) => (
            <div 
              key={index}
              className="romantic-card rounded-xl overflow-hidden transform hover:scale-105 transition-transform duration-300"
              data-testid={`memory-card-${index}`}
            >
              <img 
                src={memory.image}
                alt={memory.alt}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h4 className="font-playfair text-xl font-bold text-romantic-magenta mb-2">
                  {memory.title}
                </h4>
                <p className="font-lato text-romantic-magenta text-sm">
                  {memory.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
