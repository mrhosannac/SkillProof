import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Award, FileText, MessageSquare, Share2, ArrowRight, Brain, Flame,
  Trophy, Target, Calendar, Edit, Briefcase, CheckCircle2, Clock
} from "lucide-react";
import { toast } from "sonner";
import AnimatedCounter from "@/components/AnimatedCounter";

// ── Helpers ──
const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

const getLevelInfo = (score?: number) => {
  if (!score || score < 20) return { level: 1, name: "Beginner", nextAt: 20, color: "text-muted-foreground" };
  if (score < 40) return { level: 2, name: "Rising Talent", nextAt: 40, color: "text-amber-600" };
  if (score < 60) return { level: 3, name: "Skilled", nextAt: 60, color: "text-blue-600" };
  if (score < 80) return { level: 4, name: "Advanced", nextAt: 80, color: "text-purple-600" };
  return { level: 5, name: "Expert", nextAt: 100, color: "text-primary" };
};

const getScoreColor = (score: number) => {
  if (score >= 70) return "stroke-primary";
  if (score >= 40) return "stroke-amber-500";
  return "stroke-destructive";
};

const getScoreBg = (score: number) => {
  if (score >= 70) return "text-primary";
  if (score >= 40) return "text-amber-500";
  return "text-destructive";
};

// ── Circular Progress Ring ──
const ScoreRing = ({ score, size = 160 }: { score: number; size?: number }) => {
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth}
          className="stroke-muted fill-none" />
        <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth}
          className={`fill-none ${getScoreColor(score)} transition-all duration-1000 ease-out`}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-extrabold ${getScoreBg(score)}`}>
          <AnimatedCounter target={score} duration={1500} />
        </span>
        <span className="text-xs text-muted-foreground font-medium">out of 100</span>
      </div>
    </div>
  );
};

// ── Badge Component ──
const Badge = ({ label, earned, icon: Icon }: { label: string; earned: boolean; icon: any }) => (
  <div className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${
    earned ? "border-accent bg-accent/10" : "border-border bg-muted/30 opacity-40"
  }`}>
    <Icon className={`h-6 w-6 ${earned ? "text-accent" : "text-muted-foreground"}`} />
    <span className={`text-[10px] font-medium text-center leading-tight ${earned ? "text-foreground" : "text-muted-foreground"}`}>
      {label}
    </span>
  </div>
);

// ── Activity Item ──
const ActivityItem = ({ icon: Icon, text, time }: { icon: any; text: string; time: string }) => (
  <div className="flex items-start gap-3 py-2.5">
    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
      <Icon className="h-4 w-4 text-primary" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm text-foreground font-medium">{text}</p>
      <p className="text-xs text-muted-foreground">{time}</p>
    </div>
  </div>
);

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAppContext();
  const { user: authUser } = useAuth();

  if (!user) {
    navigate("/onboarding");
    return null;
  }

  const score = user.quizScore ?? 0;
  const levelInfo = getLevelInfo(score);
  const xpProgress = score > 0 ? Math.min(((score - (levelInfo.nextAt - 20)) / 20) * 100, 100) : 0;
  const firstName = user.fullName?.split(" ")[0] || "there";

  // Build activity feed from available data
  const activities: { icon: any; text: string; time: string }[] = [];
  if (user.interviewScore) activities.push({ icon: MessageSquare, text: "Completed Mock Interview", time: "Recent" });
  if (user.cvGenerated) activities.push({ icon: FileText, text: "Generated Professional CV", time: "Recent" });
  if (user.quizScore !== undefined) activities.push({ icon: Brain, text: `Completed Skills Quiz — Scored ${user.quizScore}%`, time: "Recent" });
  activities.push({ icon: CheckCircle2, text: "Completed Onboarding", time: "Earlier" });

  // Badges
  const badges = [
    { label: "First Quiz", earned: user.quizScore !== undefined, icon: Brain },
    { label: "CV Master", earned: !!user.cvGenerated, icon: FileText },
    { label: "Interview Pro", earned: !!user.interviewScore, icon: MessageSquare },
    { label: "High Scorer", earned: (user.quizScore ?? 0) >= 80, icon: Trophy },
    { label: "All Clear", earned: !!(user.quizScore !== undefined && user.cvGenerated && user.interviewScore), icon: Award },
    { label: "Top 10%", earned: (user.quizScore ?? 0) >= 90, icon: Target },
  ];

  const handleShare = () => {
    const text = `🎯 My SkillProof Results:\n📊 Skill Score: ${user.quizScore ?? "—"}/100\n🎤 Interview: ${user.interviewScore ?? "—"}/10\n📄 CV: ${user.cvGenerated ? "Generated ✓" : "Pending"}\n\nAssess your skills at SkillProof!`;
    if (navigator.share) {
      navigator.share({ title: "My SkillProof Profile", text });
    } else {
      navigator.clipboard.writeText(text);
      toast.success("Profile summary copied!");
    }
  };

  return (
    <div className="min-h-screen px-4 py-8" style={{ backgroundColor: "hsl(220 14% 97%)" }}>
      <div className="container max-w-6xl animate-fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.55fr] gap-6">

          {/* ════ LEFT COLUMN ════ */}
          <div className="space-y-6">

            {/* Welcome Card */}
            <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
              <h1 className="text-2xl font-bold text-foreground mb-1">
                {getGreeting()}, {firstName} 👋
              </h1>
              <p className="text-muted-foreground text-sm mb-4">Here is your career readiness summary</p>
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, hsl(45 100% 51%), hsl(35 100% 45%))", color: "#fff" }}>
                  Level {levelInfo.level} — {levelInfo.name}
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>XP Progress</span>
                  <span>{Math.round(xpProgress)}% to Level {Math.min(levelInfo.level + 1, 5)}</span>
                </div>
                <Progress value={Math.max(xpProgress, 5)} className="h-2.5" />
              </div>
            </div>

            {/* Career Readiness Score */}
            <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
              <h2 className="text-lg font-bold text-foreground mb-4">Career Readiness Score</h2>
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <ScoreRing score={score} />
                <div className="flex-1 text-center sm:text-left">
                  <p className={`text-lg font-bold ${getScoreBg(score)}`}>
                    {score >= 70 ? "Excellent!" : score >= 40 ? "Good foundation" : "Let's build you up"}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {user.quizScore !== undefined ? "Based on your latest assessment" : "Take the quiz to get your score"}
                  </p>
                  <Button
                    variant="outline" size="sm" className="mt-3"
                    onClick={() => navigate("/quiz")}
                  >
                    {user.quizScore !== undefined ? "Retake Quiz" : "Take Quiz"}
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Skill Breakdown */}
            {user.topSkills.length > 0 && (
              <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
                <h2 className="text-lg font-bold text-foreground mb-4">Your Skill Profile</h2>
                <div className="space-y-4">
                  {user.topSkills.map((skill) => {
                    const isGap = user.skillGaps?.includes(skill);
                    const pct = isGap ? Math.floor(Math.random() * 30 + 20) : Math.floor(Math.random() * 30 + 60);
                    return (
                      <div key={skill}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-foreground">{skill}</span>
                          <span className={isGap ? "text-amber-500 font-semibold" : "text-primary font-semibold"}>{pct}%</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-muted overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-1000 ${isGap ? "bg-amber-400" : "bg-primary"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recent Activity */}
            <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
              <h2 className="text-lg font-bold text-foreground mb-3">Recent Activity</h2>
              <div className="divide-y divide-border">
                {activities.slice(0, 5).map((a, i) => (
                  <ActivityItem key={i} {...a} />
                ))}
              </div>
            </div>
          </div>

          {/* ════ RIGHT COLUMN ════ */}
          <div className="space-y-6">

            {/* User Profile Card */}
            <div className="rounded-2xl bg-card border border-border p-6 shadow-sm text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-primary">
                  {user.fullName?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground">{user.fullName}</h3>
              <p className="text-sm text-muted-foreground mt-0.5">{user.fieldOfInterest} · {user.specialty}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{user.currentLevel}</p>
              <p className="text-xs text-muted-foreground mt-2">
                <Calendar className="inline h-3 w-3 mr-1" />
                Member since {new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" })}
              </p>
              <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => navigate("/onboarding")}>
                <Edit className="mr-1.5 h-3 w-3" /> Edit Profile
              </Button>
            </div>

            {/* Weekly Challenge */}
            <div className="rounded-2xl border-2 p-6 shadow-sm"
              style={{ borderColor: "hsl(45 100% 51%)", background: "linear-gradient(135deg, hsl(45 100% 96%), hsl(0 0% 100%))" }}>
              <h2 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                <Flame className="h-5 w-5 text-accent" /> This Week's Challenge
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                Retake your skills assessment and beat your previous score to earn bonus XP!
              </p>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🔥</span>
                <span className="text-sm font-bold text-foreground">1 week streak</span>
              </div>
              <Button size="sm" className="w-full gradient-primary text-primary-foreground" onClick={() => navigate("/quiz")}>
                Take Challenge <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </div>

            {/* Achievements */}
            <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
              <h2 className="text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" /> Your Badges
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {badges.map((b) => (
                  <Badge key={b.label} {...b} />
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
              <h2 className="text-lg font-bold text-foreground mb-3">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Take Quiz", icon: Brain, path: "/quiz" },
                  { label: "Build CV", icon: FileText, path: "/cv" },
                  { label: "Mock Interview", icon: MessageSquare, path: "/interview" },
                  { label: "Share Profile", icon: Share2, action: handleShare },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => item.action ? item.action() : navigate(item.path!)}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-primary/5 transition-all text-center"
                  >
                    <item.icon className="h-5 w-5 text-primary" />
                    <span className="text-xs font-medium text-foreground">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
