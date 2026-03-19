import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext, FieldOfInterest, CurrentLevel } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, User, Briefcase, GraduationCap, Sparkles, Star } from "lucide-react";

const fields: FieldOfInterest[] = ["Tech", "Business", "Creative", "Healthcare", "Education"];
const levels: CurrentLevel[] = ["Beginner", "Intermediate", "Expert / Senior"];

const OnboardingPage = () => {
  const navigate = useNavigate();
  const { setUser } = useAppContext();
  const [fullName, setFullName] = useState("");
  const [field, setField] = useState<FieldOfInterest | "">("");
  const [specialty, setSpecialty] = useState("");
  const [level, setLevel] = useState<CurrentLevel | "">("");
  const [skills, setSkills] = useState("");

  const canSubmit = fullName.trim() && field && specialty.trim() && level && skills.trim();

  const handleSubmit = () => {
    if (!canSubmit) return;
    setUser({
      fullName: fullName.trim(),
      fieldOfInterest: field as FieldOfInterest,
      specialty: specialty.trim(),
      currentLevel: level as CurrentLevel,
      topSkills: skills.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 3),
    });
    navigate("/quiz");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md animate-fade-up">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">Let's get to know you</h1>
          <p className="text-muted-foreground">Tell us about yourself so we can personalize your experience</p>
        </div>

        <div className="card-elevated space-y-5">
          <div className="space-y-2">
            <Label className="flex items-center gap-2"><User className="h-4 w-4 text-primary" />Full Name</Label>
            <Input placeholder="e.g. Adaeze Nwosu" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2"><Briefcase className="h-4 w-4 text-primary" />Field of Interest</Label>
            <Select value={field} onValueChange={(v) => setField(v as FieldOfInterest)}>
              <SelectTrigger><SelectValue placeholder="Choose your field" /></SelectTrigger>
              <SelectContent>
                {fields.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2"><Star className="h-4 w-4 text-primary" />Specialty</Label>
            <Input placeholder="e.g. Data Analysis, UI/UX Design, Digital Marketing, Nursing" value={specialty} onChange={(e) => setSpecialty(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-primary" />Current Level</Label>
            <Select value={level} onValueChange={(v) => setLevel(v as CurrentLevel)}>
              <SelectTrigger><SelectValue placeholder="Select your level" /></SelectTrigger>
              <SelectContent>
                {levels.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />Top 3 Skills (comma separated)</Label>
            <Input placeholder="e.g. Python, Communication, Excel" value={skills} onChange={(e) => setSkills(e.target.value)} />
          </div>

          <Button
            className="w-full gradient-primary text-primary-foreground"
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            Continue to Skills Quiz
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
