import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Bot, User, ArrowRight } from "lucide-react";
import TypingIndicator from "@/components/TypingIndicator";
import PageTransition from "@/components/PageTransition";

interface Message {
  role: "interviewer" | "user";
  text: string;
}

const interviewQuestions: Record<string, string[]> = {
  Tech: [
    "Tell me about yourself and why you chose a career in tech.",
    "Describe a project you've worked on. What was your role and what did you learn?",
    "How do you approach debugging a problem in your code?",
    "What technologies are you most comfortable with, and how do you stay updated?",
    "Where do you see yourself in 3 years in the Nigerian tech ecosystem?",
  ],
  Business: [
    "Tell me about yourself and your interest in business.",
    "Describe a time you identified a market opportunity. What did you do?",
    "How would you approach creating a business plan for a Nigerian startup?",
    "What business tools are you familiar with, and how have you applied them?",
    "Where do you see yourself in 3 years in the Nigerian business landscape?",
  ],
  Creative: [
    "Tell me about yourself and your creative journey.",
    "Walk me through your favorite design or creative project.",
    "How do you handle feedback and criticism of your work?",
    "What design tools do you use and how do you stay inspired?",
    "Where do you see yourself in 3 years as a creative professional in Nigeria?",
  ],
  Healthcare: [
    "Tell me about yourself and why you're passionate about healthcare.",
    "Describe a challenging situation you faced during your training or NYSC.",
    "How do you stay updated on healthcare developments in Nigeria?",
    "What do you think is the biggest health challenge facing Nigerians today?",
    "Where do you see yourself in 3 years in the Nigerian healthcare sector?",
  ],
  Education: [
    "Tell me about yourself and why you chose education.",
    "Describe your teaching philosophy or approach to learning.",
    "How would you handle a diverse classroom with different learning needs?",
    "What EdTech tools have you used or would you like to learn?",
    "Where do you see yourself in 3 years in the Nigerian education sector?",
  ],
};

const feedbackResponses = [
  "Good start! You introduced yourself well. Try to be more specific about your achievements — Nigerian employers love concrete examples.",
  "Nice effort! You showed some good thinking. Next time, try using the STAR method (Situation, Task, Action, Result) to structure your answer better.",
  "Solid answer! Your technical awareness shows. Consider mentioning how your skills connect to solving real problems in Nigeria.",
  "Good response! You demonstrated self-awareness. Try to back up your points with specific numbers or outcomes where possible.",
  "Great closing! You showed ambition and direction. Nigerian employers value candidates who understand the local market — keep referencing that.",
];

const MockInterviewPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAppContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (!user) {
    navigate("/onboarding");
    return null;
  }

  const questions = interviewQuestions[user.fieldOfInterest] || interviewQuestions.Tech;

  const startInterview = () => {
    setStarted(true);
    setMessages([
      { role: "interviewer", text: `Welcome, ${user.fullName}! I'm your interviewer today. Let's see how prepared you are for a ${user.fieldOfInterest} role in Nigeria. Let's begin!` },
      { role: "interviewer", text: questions[0] },
    ]);
  };

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const userMsg: Message = { role: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const nextIndex = questionIndex + 1;
    const delay = 1200 + Math.random() * 800;

    setTimeout(() => {
      const feedback: Message = { role: "interviewer", text: feedbackResponses[questionIndex] || "Good answer! Keep it up." };

      if (nextIndex >= questions.length) {
        const score = Math.min(10, Math.max(5, Math.round((user.quizScore || 50) / 12 + Math.random() * 2)));
        setUser((prev) => prev ? { ...prev, interviewScore: score } : prev);
        setMessages((prev) => [
          ...prev,
          feedback,
          { role: "interviewer", text: `Great job completing the interview, ${user.fullName}!\n\nYour Interview Readiness Score: ${score}/10\n\n${score >= 7 ? "You're well-prepared! Keep practicing and you'll ace real interviews." : "You have potential! Focus on structuring your answers better and practicing more. You've got this!"}\n\nRemember: Every interview is a learning opportunity. Nigerian employers value authenticity and passion — show them yours!` },
        ]);
        setFinished(true);
      } else {
        setMessages((prev) => [...prev, feedback, { role: "interviewer", text: questions[nextIndex] }]);
        setQuestionIndex(nextIndex);
      }
      setIsTyping(false);
    }, delay);
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col px-4 py-10">
        <div className="container max-w-2xl flex-1 flex flex-col">
          <h1 className="text-2xl font-bold text-foreground text-center mb-2">Mock Interview</h1>
          <p className="text-center text-muted-foreground mb-8">Practice with an AI Nigerian recruiter</p>

          {!started ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="card-elevated text-center max-w-sm animate-scale-in">
                <div className="w-16 h-16 rounded-2xl bg-primary/8 flex items-center justify-center mx-auto mb-5">
                  <Bot className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground mb-2">Ready for your interview?</h2>
                <p className="text-sm text-muted-foreground mb-6">I'll ask you 5 questions relevant to {user.fieldOfInterest} roles in Nigeria. Answer naturally!</p>
                <Button className="gradient-primary text-primary-foreground" onClick={startInterview}>
                  Start Interview
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-3 mb-4 max-h-[60vh]">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-up`} style={{ animationDelay: "0ms" }}>
                    {msg.role === "interviewer" && (
                      <div className="w-9 h-9 rounded-xl bg-primary/8 flex items-center justify-center shrink-0">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-md"
                        : "bg-secondary text-secondary-foreground rounded-bl-md"
                    }`}>
                      {msg.text}
                    </div>
                    {msg.role === "user" && (
                      <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0">
                        <User className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && <TypingIndicator />}
                <div ref={chatEndRef} />
              </div>

              {finished ? (
                <Button className="gradient-primary text-primary-foreground" onClick={() => navigate("/dashboard")}>
                  Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your answer..."
                    rows={2}
                    className="flex-1 rounded-xl"
                    disabled={isTyping}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                  />
                  <Button className="gradient-primary text-primary-foreground px-4" onClick={handleSend} disabled={!input.trim() || isTyping}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default MockInterviewPage;
