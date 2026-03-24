import { useState, useEffect } from "react";

interface AILoadingScreenProps {
  messages: string[];
  interval?: number;
}

const AILoadingScreen = ({ messages, interval = 2000 }: AILoadingScreenProps) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, interval);
    return () => clearInterval(timer);
  }, [messages.length, interval]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        {/* Animated pulse rings */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: "2s" }} />
          <div className="absolute inset-2 rounded-full bg-primary/15 animate-ping" style={{ animationDuration: "2s", animationDelay: "0.3s" }} />
          <div className="absolute inset-4 rounded-full bg-primary/20 animate-ping" style={{ animationDuration: "2s", animationDelay: "0.6s" }} />
          <div className="absolute inset-0 rounded-full bg-primary/10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-foreground animate-spin" style={{ animationDuration: "3s" }} fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Cycling message */}
        <p
          key={index}
          className="text-lg font-semibold text-foreground animate-fade-up"
        >
          {messages[index]}
        </p>
        <div className="flex justify-center gap-1.5 mt-4">
          {messages.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? "bg-primary scale-125" : "bg-muted-foreground/20"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AILoadingScreen;
