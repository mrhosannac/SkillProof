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

const validateFullName = (name: string): string | null => {
  const trimmed = name.trim();
  if (!trimmed) return "Full name is required";
  if (trimmed.length < 3) return "Name must be at least 3 characters";
  const words = trimmed.split(/\s+/).filter(w => w.length >= 2);
  if (words.length < 2) return "Please enter at least two words (first and last name)";
  if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(trimmed)) return "Name can only contain letters, spaces, hyphens and apostrophes";
  return null;
};

const OnboardingPage = () => {
  const navigate = useNavigate();
  const { setUser } = useAppContext();
  const [fullName, setFullName] = useState("");
  const [field, setField] = useState<FieldOfInterest | "">("");
  const [specialty, setSpecialty] = useState("");
  const [level, setLevel] = useState<CurrentLevel | "">("");
  const [skills, setSkills] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState(false);

  const validate = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    const nameErr = validateFullName(fullName);
    if (nameErr) errs.fullName = nameErr;
    if (!field) errs.field = "Please select a field of interest";
    if (!specialty.trim()) errs.specialty = "Specialty is required";
    if (!level) errs.level = "Please select your current level";
    const skillList = skills.split(",").map(s => s.trim()).filter(Boolean);
    if (skillList.length === 0) errs.skills = "Please enter at least one skill";
    return errs;
  };

  const handleSubmit = () => {
    setTouched(true);
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setUser({
      fullName: fullName.trim(),
      fieldOfInterest: field as FieldOfInterest,
      specialty: specialty.trim(),
      currentLevel: level as CurrentLevel,
      topSkills: skills.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 5),
    });
    navigate("/quiz");
  };

  const FieldError = ({ field: f }: { field: string }) => {
    if (!touched || !errors[f]) return null;
    return <p className="text-xs text-destructive mt-1.5 font-medium">{errors[f]}</p>;
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md animate-fade-up">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-foreground mb-2">Let's get to know you</h1>
          <p className="text-muted-foreground">Tell us about yourself so we can personalize your experience</p>
        </div>

        <div className="card-elevated space-y-6">
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium"><User className="h-4 w-4 text-primary" />Full Name</Label>
            <Input placeholder="e.g. Adaeze Nwosu" value={fullName} onChange={(e) => setFullName(e.target.value)} className={touched && errors.fullName ? "border-destructive" : ""} />
            <FieldError field="fullName" />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium"><Briefcase className="h-4 w-4 text-primary" />Field of Interest</Label>
            <Select value={field} onValueChange={(v) => setField(v as FieldOfInterest)}>
              <SelectTrigger className={touched && errors.field ? "border-destructive" : ""}><SelectValue placeholder="Choose your field" /></SelectTrigger>
              <SelectContent>
                {fields.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
              </SelectContent>
            </Select>
            <FieldError field="field" />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium"><Star className="h-4 w-4 text-primary" />Specialty</Label>
            <Input placeholder="e.g. Data Analysis, UI/UX Design, Digital Marketing, Nursing" value={specialty} onChange={(e) => setSpecialty(e.target.value)} className={touched && errors.specialty ? "border-destructive" : ""} />
            <FieldError field="specialty" />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium"><GraduationCap className="h-4 w-4 text-primary" />Current Level</Label>
            <Select value={level} onValueChange={(v) => setLevel(v as CurrentLevel)}>
              <SelectTrigger className={touched && errors.level ? "border-destructive" : ""}><SelectValue placeholder="Select your level" /></SelectTrigger>
              <SelectContent>
                {levels.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
            <FieldError field="level" />
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-sm font-medium"><Sparkles className="h-4 w-4 text-primary" />Top Skills (comma separated)</Label>
            <Input placeholder="e.g. Python, Communication, Excel" value={skills} onChange={(e) => setSkills(e.target.value)} className={touched && errors.skills ? "border-destructive" : ""} />
            <FieldError field="skills" />
          </div>

          <Button
            className="w-full gradient-primary text-primary-foreground"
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
