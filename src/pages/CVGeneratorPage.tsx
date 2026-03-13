import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Download, Copy, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import PageTransition from "@/components/PageTransition";

const CVGeneratorPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAppContext();
  const cvRef = useRef<HTMLDivElement>(null);
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [copied, setCopied] = useState(false);

  if (!user) {
    navigate("/onboarding");
    return null;
  }

  const personalStatement = `Motivated ${user.currentLevel.toLowerCase()} with a passion for ${user.fieldOfInterest.toLowerCase()}, equipped with skills in ${user.topSkills.join(", ")}. Eager to contribute to innovative teams and grow professionally. ${user.quizScore && user.quizScore >= 60 ? "Demonstrated strong foundational knowledge through practical assessments." : "Committed to continuous learning and professional development."} Ready to bring energy, fresh perspectives, and dedication to any organization.`;

  const handleCopy = () => {
    const text = cvRef.current?.innerText || "";
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("CV copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setUser((prev) => prev ? { ...prev, cvGenerated: true } : prev);
    const content = cvRef.current?.innerHTML || "";
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${user.fullName} - CV</title><style>body{font-family:Inter,Arial,sans-serif;max-width:700px;margin:40px auto;padding:20px;color:#1a1a1a;line-height:1.6}h1{color:#008751;margin-bottom:4px}h2{color:#008751;border-bottom:2px solid #008751;padding-bottom:4px;margin-top:24px}p,li{font-size:14px}.skills span{display:inline-block;background:#e8f5e9;color:#008751;padding:2px 10px;border-radius:12px;margin:2px 4px;font-size:13px}</style></head><body>${content}</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${user.fullName.replace(/\s+/g, "_")}_CV.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CV downloaded!");
  };

  return (
    <PageTransition>
      <div className="min-h-screen px-4 py-10">
        <div className="container max-w-2xl">
          <h1 className="text-2xl font-bold text-foreground text-center mb-2">Your Professional CV</h1>
          <p className="text-center text-muted-foreground mb-8">Review, edit, and download your CV</p>

          {/* Editable fields */}
          <div className="card-elevated mb-6 space-y-4">
            <div className="space-y-2">
              <Label>Education</Label>
              <Textarea placeholder="e.g. B.Sc Computer Science, University of Lagos, 2024" value={education} onChange={(e) => setEducation(e.target.value)} rows={3} />
            </div>
            <div className="space-y-2">
              <Label>Work / Project Experience</Label>
              <Textarea placeholder="e.g. Intern at Andela — Built REST APIs using Node.js (3 months)" value={experience} onChange={(e) => setExperience(e.target.value)} rows={3} />
            </div>
          </div>

          {/* CV Preview - updates in real time */}
          <div className="card-elevated mb-6 transition-all" ref={cvRef}>
            <h1 className="text-2xl font-bold text-primary mb-0">{user.fullName}</h1>
            <p className="text-sm text-muted-foreground mb-4">{user.currentLevel} • {user.fieldOfInterest}</p>

            <h2 className="text-base font-bold text-primary border-b-2 border-primary pb-1 mb-2 mt-4">Personal Statement</h2>
            <p className="text-sm text-foreground">{personalStatement}</p>

            <h2 className="text-base font-bold text-primary border-b-2 border-primary pb-1 mb-2 mt-4">Skills</h2>
            <div className="skills flex flex-wrap gap-1">
              {user.topSkills.map((s) => (
                <span key={s} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{s}</span>
              ))}
            </div>

            <div className={`overflow-hidden transition-all duration-300 ${education ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
              <h2 className="text-base font-bold text-primary border-b-2 border-primary pb-1 mb-2">Education</h2>
              <p className="text-sm text-foreground whitespace-pre-line">{education}</p>
            </div>

            <div className={`overflow-hidden transition-all duration-300 ${experience ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
              <h2 className="text-base font-bold text-primary border-b-2 border-primary pb-1 mb-2">Work / Project Experience</h2>
              <p className="text-sm text-foreground whitespace-pre-line">{experience}</p>
            </div>
          </div>

          <div className="flex gap-3 mb-4">
            <Button className="flex-1 gradient-primary text-primary-foreground" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" /> Download CV
            </Button>
            <Button variant="outline" className="flex-1" onClick={handleCopy}>
              {copied ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copied ? "Copied!" : "Copy to Clipboard"}
            </Button>
          </div>

          <Button variant="outline" className="w-full" onClick={() => navigate("/interview")}>
            Continue to Mock Interview <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </PageTransition>
  );
};

export default CVGeneratorPage;
