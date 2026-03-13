import { Bot } from "lucide-react";

const TypingIndicator = () => (
  <div className="flex gap-2 justify-start">
    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
      <Bot className="h-4 w-4 text-primary" />
    </div>
    <div className="bg-secondary text-secondary-foreground rounded-xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
      <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0ms" }} />
      <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "150ms" }} />
      <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "300ms" }} />
    </div>
  </div>
);

export default TypingIndicator;
