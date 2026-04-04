import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import Confetti from "@/components/Confetti";
import PageTransition from "@/components/PageTransition";
import AILoadingScreen from "@/components/AILoadingScreen";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  skill: string;
}

const QuizPage = () => {
  const navigate = useNavigate();
  const { user, setUser, saveProgress } = useAppContext();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [showCorrect, setShowCorrect] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showAnalysing, setShowAnalysing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const fetchQuiz = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data, error: fnError } = await supabase.functions.invoke("generate-quiz", {
          body: { skills: user.topSkills, specialty: user.specialty, level: user.currentLevel },
        });
        if (fnError) throw fnError;
        if (data?.questions?.length) {
          setQuestions(data.questions);
        } else {
          throw new Error("No questions returned");
        }
      } catch (err: any) {
        console.error("Quiz generation error:", err);
        setError("Failed to generate your quiz. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [user?.topSkills, user?.specialty, user?.currentLevel]);

  if (!user) {
    navigate("/onboarding");
    return null;
  }

  if (loading) {
    return (
      <PageTransition>
        <AILoadingScreen
          messages={[
            `Building your personalised ${user.currentLevel} quiz...`,
            `Generating questions for ${user.topSkills.slice(0, 3).join(", ")}...`,
            "Calibrating difficulty level...",
            "Almost ready...",
          ]}
          interval={2000}
        />
      </PageTransition>
    );
  }

  if (error) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-foreground mb-2">Quiz Generation Failed</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button className="gradient-primary text-primary-foreground" onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!questions.length) return null;

  const progress = ((current + 1) / questions.length) * 100;
  const q = questions[current];

  const handleSelect = (i: number) => {
    if (showCorrect) return;
    setSelected(i);
  };

  const handleNext = () => {
    if (selected === null) return;

    if (!showCorrect) {
      // Show correct answer highlight
      setShowCorrect(true);
      setTimeout(() => {
        const newAnswers = [...answers, selected];

        if (current + 1 >= questions.length) {
          // Quiz complete
          const score = Math.round(
            (newAnswers.reduce((acc, ans, i) => acc + (ans === questions[i].correctIndex ? 1 : 0), 0) / questions.length) * 100
          );

          // Calculate per-skill scores
          const skillScores: Record<string, { correct: number; total: number }> = {};
          questions.forEach((q, i) => {
            const skill = q.skill || "General";
            if (!skillScores[skill]) skillScores[skill] = { correct: 0, total: 0 };
            skillScores[skill].total++;
            if (newAnswers[i] === q.correctIndex) skillScores[skill].correct++;
          });

          // Find skill gaps (skills scoring below 60%)
          const gaps = Object.entries(skillScores)
            .filter(([, v]) => (v.correct / v.total) * 100 < 60)
            .map(([skill]) => skill);

          setUser((prev) => prev ? { ...prev, quizScore: score, quizAnswers: newAnswers, skillGaps: gaps } : prev);
          saveProgress({ quizScore: score, quizAnswers: newAnswers, skillGaps: gaps });
          setShowCelebration(true);
          setTimeout(() => {
            setShowCelebration(false);
            setShowAnalysing(true);
            setTimeout(() => navigate("/results"), 5000);
          }, 3000);
        } else {
          setAnswers(newAnswers);
          setSelected(null);
          setShowCorrect(false);
          setCurrent(current + 1);
        }
      }, 1200);
      return;
    }
  };

  if (showAnalysing) {
    return (
      <PageTransition>
        <AILoadingScreen
          messages={[
            "Analysing your skills...",
            "Comparing with employer demands...",
            "Identifying skill gaps...",
            "Building your SkillProof report...",
          ]}
          interval={1200}
        />
      </PageTransition>
    );
  }

  if (showCelebration) {
    return (
      <PageTransition>
        <div className="min-h-screen flex items-center justify-center px-4">
          <Confetti />
          <div className="text-center animate-scale-in">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-extrabold text-foreground mb-2">Quiz Complete!</h2>
            <p className="text-lg text-muted-foreground">Great job, {user.fullName}!</p>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg">
          {/* Progress header */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                Question {current + 1} of {questions.length}
              </span>
              {q.skill && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                  {q.skill}
                </span>
              )}
            </div>
            <Progress value={progress} className="h-2.5" />
          </div>

          {/* Question card */}
          <div className="card-elevated animate-scale-in" key={current}>
            <h2 className="text-lg font-semibold text-foreground mb-5 leading-relaxed">{q.question}</h2>
            <div className="space-y-3">
              {q.options.map((opt, i) => {
                const isCorrect = i === q.correctIndex;
                const isSelected = selected === i;
                let borderClass = "border-border hover:border-primary/30";
                let bgClass = "";

                if (showCorrect) {
                  if (isCorrect) {
                    borderClass = "border-green-500";
                    bgClass = "bg-green-50 dark:bg-green-950/30";
                  } else if (isSelected && !isCorrect) {
                    borderClass = "border-destructive";
                    bgClass = "bg-destructive/5";
                  } else {
                    borderClass = "border-border opacity-50";
                  }
                } else if (isSelected) {
                  borderClass = "border-primary bg-primary/5 scale-[1.02]";
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={showCorrect}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all text-sm font-medium ${borderClass} ${bgClass}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        showCorrect && isCorrect
                          ? "border-green-500 bg-green-500"
                          : isSelected
                          ? "border-primary bg-primary"
                          : "border-muted-foreground/30"
                      }`}>
                        {((showCorrect && isCorrect) || (!showCorrect && isSelected)) && (
                          <CheckCircle2 className="h-3 w-3 text-primary-foreground" />
                        )}
                      </div>
                      <span className="text-foreground">{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <Button
              className="w-full mt-6 gradient-primary text-primary-foreground"
              disabled={selected === null || showCorrect}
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
