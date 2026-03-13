import { useNavigate } from "react-router-dom";
import { ArrowRight, Target, FileText, MessageSquare, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import TypewriterText from "@/components/TypewriterText";

const features = [
  { icon: Target, title: "Skills Assessment", desc: "Take a quick quiz to evaluate your current skill level" },
  { icon: TrendingUp, title: "Gap Analysis", desc: "Discover what employers want and where you stand" },
  { icon: FileText, title: "CV Generator", desc: "Auto-generate a professional CV ready for applications" },
  { icon: MessageSquare, title: "Mock Interviews", desc: "Practice with an AI recruiter and get instant feedback" },
];

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-16 md:py-24">
        <div className="container max-w-4xl text-center animate-fade-up">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            🇳🇬 Built for Nigerian Students & Graduates
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-foreground leading-tight">
            Turn your skills into{" "}
            <TypewriterText
              words={["opportunities", "careers", "success", "impact"]}
              className="text-gradient"
            />
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            SkillProof helps Nigerian students and graduates assess their skills, close their gaps, and land jobs — powered by AI.
          </p>
          <Button
            size="lg"
            className="gradient-primary text-primary-foreground text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
            onClick={() => navigate("/onboarding")}
          >
            Get Started — It's Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16 bg-card">
        <div className="container max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-foreground">
            Everything you need to launch your career
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="card-elevated flex gap-4 items-start animate-scale-in hover:scale-[1.02] transition-transform"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
              >
                <div className="p-3 rounded-lg bg-primary/10 shrink-0">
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

      {/* Footer */}
      <footer className="px-4 py-6 text-center border-t border-border">
        <p className="text-sm text-muted-foreground">Built by Obinna Hosanna Chinaecherem</p>
      </footer>
    </div>
  );
};

export default LandingPage;
