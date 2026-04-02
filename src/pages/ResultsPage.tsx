import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { getSpecialtySkillGap } from "@/data/skillGapData";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Award, AlertTriangle, BookOpen, ExternalLink } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import PageTransition from "@/components/PageTransition";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ResultsPage = () => {
  const navigate = useNavigate();
  const { user } = useAppContext();

  if (!user || user.quizScore === undefined) {
    navigate("/onboarding");
    return null;
  }

  const score = user.quizScore;
  const data = getSpecialtySkillGap(user.specialty, user.topSkills);
  const userSkillsLower = user.topSkills.map((s) => s.toLowerCase());
  const gaps = data.employerSkills.filter(
    (s) => !userSkillsLower.some((us) => s.toLowerCase().includes(us) || us.includes(s.toLowerCase()))
  ).slice(0, 5);

  const scoreLabel = score >= 80 ? "Excellent!" : score >= 60 ? "Good foundation" : score >= 40 ? "Room to grow" : "Let's build you up";
  const scoreColor = score >= 80 ? "text-primary" : score >= 60 ? "text-success" : score >= 40 ? "text-warning" : "text-destructive";

  return (
    <PageTransition>
      <div className="min-h-screen px-4 py-10">
        <div className="container max-w-2xl">
          <h1 className="text-2xl font-bold text-foreground text-center mb-8">Your SkillProof Report</h1>

          {/* Score Card */}
          <div className="card-elevated text-center mb-6">
            <Award className="h-12 w-12 text-primary mx-auto mb-3 animate-bounce" />
            <h2 className="text-lg font-semibold text-foreground mb-2">Your Skill Score</h2>
            <div className={`text-5xl font-extrabold mb-1 ${scoreColor}`}>
              <AnimatedCounter target={score} duration={2000} suffix="/100" />
            </div>
            <p className="text-muted-foreground">{scoreLabel}</p>
            <Progress value={score} className="mt-4 h-3" />
          </div>

          {/* Skill Gaps */}
          <div className="card-elevated mb-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <h2 className="text-lg font-semibold text-foreground">Skill Gap Analysis</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Employers hiring <strong>{user.specialty}</strong> specialists expect these skills:
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {data.employerSkills.slice(0, 8).map((s) => {
                const hasIt = userSkillsLower.some((us) => s.toLowerCase().includes(us) || us.includes(s.toLowerCase()));
                return (
                  <Tooltip key={s}>
                    <TooltipTrigger asChild>
                      <button
                        className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-all hover:scale-105 active:scale-95 ${
                          hasIt ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {hasIt ? "✓" : "✗"} {s}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-xs text-xs">
                      <p className="font-semibold mb-1">{hasIt ? "✅ You have this!" : "⚠️ Skill gap detected"}</p>
                      <p>{hasIt ? `Great — ${s} is valued by employers.` : `${s} is actively sought by employers hiring ${user.specialty} specialists.`}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
            {gaps.length > 0 && (
              <p className="text-sm text-muted-foreground">
                Focus on closing gaps in: <strong>{gaps.slice(0, 3).join(", ")}</strong>
              </p>
            )}
          </div>

          {/* Learning Roadmap */}
          <div className="card-elevated mb-6">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Learning Roadmap</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Free resources to close your skill gaps:</p>
            {Object.entries(data.resources).slice(0, 3).map(([skill, resources]) => (
              <div key={skill} className="mb-4 last:mb-0">
                <h3 className="font-medium text-foreground text-sm mb-2">{skill}</h3>
                <div className="space-y-2">
                  {resources.map((r) => (
                    <a
                      key={r.name}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-sm"
                    >
                      <span className="text-foreground font-medium">{r.name}</span>
                      <span className="flex items-center gap-1 text-primary text-xs">
                        {r.platform} <ExternalLink className="h-3 w-3" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button className="flex-1 gradient-primary text-primary-foreground" onClick={() => navigate("/cv")}>
              Generate CV <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => navigate("/interview")}>
              Mock Interview <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ResultsPage;
