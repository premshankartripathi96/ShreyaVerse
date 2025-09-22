import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Heart, Send, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { BirthdayWish, InsertBirthdayWish } from "@shared/schema";

export default function BirthdayWishes() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  // Fetch all birthday wishes
  const { data: wishes = [], isLoading, isError, refetch } = useQuery<BirthdayWish[]>({
    queryKey: ["/api/birthday-wishes"],
  });

  // Mutation to create a new birthday wish
  const createWishMutation = useMutation({
    mutationFn: async (wish: InsertBirthdayWish) => {
      const response = await apiRequest("POST", "/api/birthday-wishes", wish);
      return await response.json();
    },
    onSuccess: () => {
      // Reset form
      setName("");
      setMessage("");
      // Invalidate and refetch wishes
      queryClient.invalidateQueries({ queryKey: ["/api/birthday-wishes"] });
      toast({
        title: "Wish sent! 💕",
        description: "Your heartfelt message has been added to Shreya's birthday wishes!",
      });
    },
    onError: (error: any) => {
      console.error("Error creating wish:", error);
      toast({
        title: "Oops! Something went wrong",
        description: error.message || "Failed to send your wish. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      toast({
        title: "Please fill in all fields",
        description: "Both name and message are required to send your wish.",
        variant: "destructive",
      });
      return;
    }
    createWishMutation.mutate({ name: name.trim(), message: message.trim() });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-romantic-lavender to-romantic-lightpink">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="font-dancing text-4xl md:text-5xl font-bold text-romantic-magenta mb-4">
            Send Your Birthday Wishes
          </h3>
          <p className="font-lato text-lg text-romantic-magenta">
            Share a heartfelt message for Shreya's special day! 💝
          </p>
        </div>

        {/* Wish Submission Form */}
        <div className="romantic-card rounded-xl p-8 mb-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block font-playfair text-lg font-semibold text-romantic-magenta mb-2">
                Your Name
              </label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="text-romantic-magenta placeholder:text-romantic-magenta/60"
                maxLength={60}
                data-testid="input-name"
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-playfair text-lg font-semibold text-romantic-magenta mb-2">
                Your Birthday Wish
              </label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a heartfelt birthday message for Shreya..."
                className="text-romantic-magenta placeholder:text-romantic-magenta/60 min-h-[120px]"
                maxLength={500}
                data-testid="input-message"
              />
              <p className="text-sm text-romantic-magenta/60 mt-1">
                {message.length}/500 characters
              </p>
            </div>

            <Button
              type="submit"
              disabled={createWishMutation.isPending}
              className="w-full bg-gradient-to-r from-romantic-hotpink to-romantic-deeppink hover:from-romantic-deeppink hover:to-romantic-hotpink text-white font-semibold py-3 text-lg"
              data-testid="button-submit-wish"
            >
              {createWishMutation.isPending ? (
                "Sending your wish..."
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Send Birthday Wish
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Display Birthday Wishes */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-8">
            <MessageCircle className="text-romantic-hotpink h-6 w-6" />
            <h4 className="font-dancing text-3xl font-bold text-romantic-magenta">
              Birthday Wishes for Shreya
            </h4>
            <Heart className="text-romantic-hotpink h-6 w-6" />
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-romantic-hotpink"></div>
              <p className="font-lato text-romantic-magenta mt-4">Loading wishes...</p>
            </div>
          ) : isError ? (
            <div className="romantic-card rounded-xl p-8 text-center">
              <MessageCircle className="text-romantic-deeppink h-12 w-12 mx-auto mb-4" />
              <p className="font-playfair text-xl text-romantic-magenta mb-4">
                Oops! We couldn't load the birthday wishes.
              </p>
              <Button
                onClick={() => refetch()}
                className="bg-gradient-to-r from-romantic-hotpink to-romantic-deeppink hover:from-romantic-deeppink hover:to-romantic-hotpink text-white"
                data-testid="button-retry-wishes"
              >
                Try Again
              </Button>
            </div>
          ) : wishes.length === 0 ? (
            <div className="romantic-card rounded-xl p-8 text-center">
              <Heart className="text-romantic-hotpink h-12 w-12 mx-auto mb-4 animate-pulse-slow" />
              <p className="font-playfair text-xl text-romantic-magenta">
                Be the first to send a birthday wish! 💕
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {wishes.map((wish) => (
                <Card
                  key={wish.id}
                  className="romantic-card border-none shadow-lg hover:shadow-xl transition-shadow duration-300"
                  data-testid={`wish-card-${wish.id}`}
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="font-playfair text-lg text-romantic-magenta flex items-center gap-2">
                      <Heart className="text-romantic-hotpink h-4 w-4" />
                      {wish.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-lato text-romantic-magenta leading-relaxed mb-3">
                      {wish.message}
                    </p>
                    <p className="font-lato text-sm text-romantic-magenta/60">
                      {new Date(wish.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}