import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import quizData from "@/data/quizData";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Confetti from "@/components/Confetti";
import PageTransition from "@/components/PageTransition";

const QuizPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAppContext();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  if (!user) {
    navigate("/onboarding");
    return null;
  }

  const questions = quizData[user.fieldOfInterest];
  const progress = ((current + 1) / questions.length) * 100;

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = [...answers, selected];

    if (current + 1 >= questions.length) {
      const score = newAnswers.reduce((acc, ans, i) => acc + (ans === questions[i].correctIndex ? 10 : 0), 0);
      setUser((prev) => prev ? { ...prev, quizScore: score, quizAnswers: newAnswers } : prev);
      setShowCelebration(true);
      setTimeout(() => navigate("/results"), 3000);
    } else {
      setAnswers(newAnswers);
      setSelected(null);
      setCurrent(current + 1);
    }
  };

  const q = questions[current];

  if (showCelebration) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4">
          <Confetti />
          <div className="text-center animate-scale-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-extrabold text-foreground mb-2">Quiz Complete!</h2>
            <p className="text-lg text-muted-foreground mb-2">Great job, {user.fullName}!</p>
            <p className="text-sm text-muted-foreground animate-pulse">Preparing your results...</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">Question {current + 1} of {questions.length}</span>
              <span className="text-sm font-semibold text-primary">{user.fieldOfInterest}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="card-elevated animate-scale-in" key={current}>
            <h2 className="text-lg font-semibold text-foreground mb-5">{q.question}</h2>
            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(i)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all text-sm font-medium ${
                    selected === i
                      ? "border-primary bg-primary/5 text-foreground scale-[1.02]"
                      : "border-border hover:border-primary/30 text-foreground"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                      selected === i ? "border-primary bg-primary" : "border-muted-foreground/30"
                    }`}>
                      {selected === i && <CheckCircle2 className="h-3 w-3 text-primary-foreground" />}
                    </div>
                    {opt}
                  </div>
                </button>
              ))}
            </div>

            <Button
              className="w-full mt-6 gradient-primary text-primary-foreground"
              disabled={selected === null}
              onClick={handleNext}
            >
              {current + 1 >= questions.length ? "See Results" : "Next Question"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default QuizPage;
