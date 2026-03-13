import { useLocation } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { CheckCircle2 } from "lucide-react";

const steps = [
  { path: "/onboarding", label: "Onboarding" },
  { path: "/quiz", label: "Quiz" },
  { path: "/results", label: "Results" },
  { path: "/cv", label: "CV" },
  { path: "/interview", label: "Interview" },
  { path: "/dashboard", label: "Dashboard" },
];

const JourneyTracker = () => {
  const location = useLocation();
  const { user } = useAppContext();

  const currentIndex = steps.findIndex((s) => s.path === location.pathname);
  if (currentIndex === -1) return null;

  // Determine completed steps based on user state
  const getCompletedIndex = () => {
    if (!user) return -1;
    if (user.interviewScore !== undefined) return 4;
    if (user.cvGenerated) return 3;
    if (user.quizScore !== undefined) return 2;
    if (user.quizAnswers && user.quizAnswers.length > 0) return 1;
    if (user.fullName) return 0;
    return -1;
  };

  const completedIndex = getCompletedIndex();

  return (
    <div className="w-full bg-card border-b border-border px-4 py-2">
      <div className="container max-w-3xl">
        <div className="flex items-center justify-between gap-1">
          {steps.map((step, i) => {
            const isActive = i === currentIndex;
            const isDone = i <= completedIndex;

            return (
              <div key={step.path} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-0.5">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isActive
                        ? "bg-primary text-primary-foreground scale-110 ring-2 ring-primary/30"
                        : isDone
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isDone && !isActive ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-medium hidden sm:block ${
                      isActive ? "text-primary" : isDone ? "text-primary/60" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-1 rounded-full transition-all ${
                      i < currentIndex || isDone ? "bg-primary/30" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default JourneyTracker;
