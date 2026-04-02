import { useNavigate } from "react-router-dom";
import { ArrowRight, Target, FileText, MessageSquare, TrendingUp, UserCheck, Brain, Rocket, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TypewriterText from "@/components/TypewriterText";

const features = [
  { icon: Target, title: "Skills Assessment", desc: "Take a quick quiz to evaluate your current skill level" },
  { icon: TrendingUp, title: "Gap Analysis", desc: "Discover what employers want and where you stand" },
  { icon: FileText, title: "CV Generator", desc: "Auto-generate a professional CV ready for applications" },
  { icon: MessageSquare, title: "Mock Interviews", desc: "Practice with an AI recruiter and get instant feedback" },
];

const steps = [
  { icon: UserCheck, title: "Tell Us About Yourself", desc: "Complete a quick onboarding form with your skills and specialty" },
  { icon: Brain, title: "Get Your AI Assessment", desc: "Take a personalized quiz and receive your skill score, gap analysis, and upskilling recommendations" },
  { icon: Rocket, title: "Get Job Ready", desc: "Generate your professional CV and practice with an AI mock interviewer" },
];

const stats = [
  { value: "28.8%", label: "Graduate Unemployment Rate in Nigeria" },
  { value: "85%", label: "of Graduates Lack Practical Digital Skills" },
  { value: "1 in 3", label: "Job Seekers Fail Interviews Due to Poor Preparation" },
];

const roadmap = [
  {
    phase: "Phase 1 — MVP",
    badge: "Live Now",
    badgeClass: "bg-primary/10 text-primary border-primary/30",
    cardClass: "border-primary/40 ring-2 ring-primary/10",
    items: [
      "AI-powered skills assessment quiz",
      "Personalized skill gap analysis",
      "Upskilling resource recommendations",
      "Professional ATS-friendly CV generator",
      "AI mock interview with real-time feedback",
      "Job recommendations based on skill level",
      "User authentication and saved profiles",
    ],
  },
  {
    phase: "Phase 2 — Growth",
    badge: "Coming Soon",
    badgeClass: "bg-blue-500/10 text-blue-600 border-blue-500/30",
    cardClass: "border-border",
    items: [
      "SkillProof Badge — shareable digital certificate for LinkedIn",
      "Employer Dashboard — companies discover verified SkillProof users",
      "Weekly Skill Challenges to keep users improving",
      "Progress Tracking — retake quizzes and see growth over time",
      "Native Android app optimised for low-end devices",
    ],
  },
  {
    phase: "Phase 3 — Scale",
    badge: "In Vision",
    badgeClass: "bg-purple-500/10 text-purple-600 border-purple-500/30",
    cardClass: "border-border",
    items: [
      "Mentorship Matching with senior professionals",
      "Company Partnerships for exclusive job listings",
      "University Integration as a career readiness tool",
      "Multilingual Support — Pidgin, Yoruba, Hausa, Igbo",
    ],
  },
  {
    phase: "Phase 4 — Global",
    badge: "The Big Picture",
    badgeClass: "bg-accent/10 text-accent border-accent/30",
    cardClass: "border-border",
    items: [
      "Expansion to Ghana, Kenya, South Africa and beyond",
      "SkillProof API for third-party job boards and HR platforms",
      "Enterprise Version for companies to upskill their own employees",
    ],
  },
];

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-20 md:py-28">
        <div className="container max-w-3xl text-center animate-fade-up">
          <div className="inline-block px-5 py-2 rounded-full bg-primary/8 text-primary text-sm font-semibold mb-8 border border-primary/15">
            Built for Nigerian Students & Graduates
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 text-foreground leading-tight">
            Turn your skills into{" "}
            <TypewriterText
              words={["opportunities", "careers", "success", "impact"]}
              className="text-gradient"
            />
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            SkillProof helps Nigerian students and graduates assess their skills, close their gaps, and land jobs — powered by AI.
          </p>
          <Button
            size="lg"
            className="gradient-primary text-primary-foreground text-base px-10 py-6 rounded-xl"
            onClick={() => navigate("/onboarding")}
          >
            Get Started — It's Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-foreground">
            Everything you need to launch your career
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="card-elevated flex gap-4 items-start animate-scale-in hover:scale-[1.01] transition-transform duration-200"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
              >
                <div className="p-3 rounded-xl bg-primary/8 shrink-0">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-20 bg-card">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">How It Works</h2>
          <p className="text-center text-muted-foreground mb-12">Three simple steps to career readiness</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((s, i) => (
              <div key={s.title} className="text-center animate-fade-up" style={{ animationDelay: `${i * 150}ms`, animationFillMode: "both" }}>
                <div className="w-16 h-16 rounded-2xl bg-primary/8 flex items-center justify-center mx-auto mb-5">
                  <s.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="text-xs font-bold text-primary mb-2 tracking-wider">STEP {i + 1}</div>
                <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-4 py-16 bg-foreground">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-3">{s.value}</div>
                <p className="text-sm text-background/60 font-medium leading-relaxed">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Roadmap */}
      <section className="px-4 py-20">
        <div className="container max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Where SkillProof Is Headed</h2>
          <p className="text-center text-muted-foreground mb-14">We're just getting started — here's what's coming next.</p>

          {/* Timeline connector (desktop) */}
          <div className="hidden md:block relative mb-10">
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-border" />
            <div className="flex justify-between relative">
              {roadmap.map((_, i) => (
                <div key={i} className="flex-1 flex justify-center">
                  <div className={`w-3.5 h-3.5 rounded-full relative z-10 ${i === 0 ? "bg-primary ring-4 ring-primary/15" : "bg-muted-foreground/20"}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {roadmap.map((r, i) => (
              <div
                key={r.phase}
                className={`card-elevated transition-all duration-200 ${r.cardClass} ${i === 0 ? "md:scale-[1.03]" : ""}`}
              >
                <Badge variant="outline" className={`mb-4 text-[10px] font-bold uppercase tracking-wider rounded-full px-3 py-1 ${r.badgeClass}`}>
                  {r.badge}
                </Badge>
                <h3 className="font-bold text-foreground text-sm mb-3">{r.phase}</h3>
                <ul className="space-y-2">
                  {r.items.map((item) => (
                    <li key={item} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                      <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${i === 0 ? "text-primary" : "text-muted-foreground/30"}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 text-center border-t border-border">
        <p className="text-sm text-muted-foreground">Built by Obinna Hosanna Chinaecherem</p>
      </footer>
    </div>
  );
};

export default LandingPage;
