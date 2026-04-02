import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Award, FileText, MessageSquare, Share2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user } = useAppContext();

  if (!user) {
    navigate("/onboarding");
    return null;
  }

  const handleShare = () => {
    const text = `I just completed my SkillProof assessment!\n\nSkill Score: ${user.quizScore ?? "—"}/100\nInterview Score: ${user.interviewScore ?? "—"}/10\nCV: ${user.cvGenerated ? "Generated" : "Pending"}\n\nCheck out SkillProof to assess your skills too!`;
    if (navigator.share) {
      navigator.share({ title: "My SkillProof Profile", text });
    } else {
      navigator.clipboard.writeText(text);
      toast.success("Profile summary copied to clipboard!");
    }
  };

  const cards = [
    { icon: Award, label: "Skill Score", value: `${user.quizScore ?? "—"}/100`, active: !!user.quizScore },
    { icon: FileText, label: "CV Status", value: user.cvGenerated ? "Generated" : "Not yet", active: !!user.cvGenerated },
    { icon: MessageSquare, label: "Interview Score", value: user.interviewScore ? `${user.interviewScore}/10` : "Not taken", active: !!user.interviewScore },
  ];

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="container max-w-2xl animate-fade-up">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-foreground mb-2">Welcome back, {user.fullName}!</h1>
          <p className="text-muted-foreground">Here's your SkillProof summary</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {cards.map((c) => (
            <div key={c.label} className="card-elevated text-center">
              <c.icon className={`h-8 w-8 mx-auto mb-3 ${c.active ? "text-primary" : "text-muted-foreground"}`} />
              <p className="text-xs text-muted-foreground mb-1 font-medium">{c.label}</p>
              <p className={`text-xl font-bold ${c.active ? "text-foreground" : "text-muted-foreground"}`}>{c.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {!user.cvGenerated && (
            <Button className="w-full gradient-primary text-primary-foreground" onClick={() => navigate("/cv")}>
              Generate Your CV <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          {!user.interviewScore && (
            <Button variant="outline" className="w-full" onClick={() => navigate("/interview")}>
              Take Mock Interview <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          <Button variant="outline" className="w-full" onClick={handleShare}>
            <Share2 className="mr-2 h-4 w-4" /> Share Your Profile
          </Button>
          <Button variant="outline" className="w-full" onClick={() => navigate("/results")}>
            View Full Report <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
