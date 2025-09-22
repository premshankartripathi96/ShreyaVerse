import { Quote } from "lucide-react";

const quotes = [
  {
    text: "A friend is someone who knows all about you and still loves you.",
    author: "Elbert Hubbard",
    color: "text-romantic-hotpink"
  },
  {
    text: "Count your life by smiles, not tears. Count your age by friends, not years.",
    author: "John Lennon",
    color: "text-romantic-deeppink"
  }
];

export default function CelebrationQuotes() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="font-dancing text-4xl md:text-5xl font-bold gradient-text mb-16">
          Words of Love & Inspiration
        </h3>
        
        <div className="space-y-12">
          {quotes.map((quote, index) => (
            <div 
              key={index}
              className="romantic-card rounded-xl p-8 md:p-12"
              data-testid={`quote-card-${index}`}
            >
              <div className="mb-6">
                <Quote className={`${quote.color} text-3xl h-8 w-8 mx-auto`} />
              </div>
              <blockquote className="font-playfair text-2xl md:text-3xl font-medium text-romantic-magenta mb-6 italic">
                "{quote.text}"
              </blockquote>
              <cite className="font-lato text-romantic-magenta opacity-75">- {quote.author}</cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
