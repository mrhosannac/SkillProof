import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import type { CVData, AwardEntry } from "@/types/cv";
import type { FieldOfInterest } from "@/context/AppContext";
import { getFieldLabels } from "@/types/cv";

interface CVFormProps {
  data: CVData;
  field: FieldOfInterest;
  onChange: (data: CVData) => void;
}

const Section = ({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 bg-muted/50 hover:bg-muted transition-colors text-left"
      >
        <span className="font-semibold text-sm text-foreground">{title}</span>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      {open && <div className="p-4 space-y-4">{children}</div>}
    </div>
  );
};

const CVForm = ({ data, field, onChange }: CVFormProps) => {
  const labels = getFieldLabels(field);

  const updateHeader = (key: keyof CVData["header"], value: string) => {
    onChange({ ...data, header: { ...data.header, [key]: value } });
  };

  const updateSkillCategory = (index: number, key: "name" | "skills", value: string) => {
    const cats = [...data.skillCategories];
    cats[index] = { ...cats[index], [key]: value };
    onChange({ ...data, skillCategories: cats });
  };

  const addSkillCategory = () => {
    if (data.skillCategories.length >= 6) return;
    onChange({ ...data, skillCategories: [...data.skillCategories, { name: "", skills: "" }] });
  };

  const removeSkillCategory = (i: number) => {
    onChange({ ...data, skillCategories: data.skillCategories.filter((_, idx) => idx !== i) });
  };

  const updateExperience = (index: number, key: string, value: string) => {
    const exps = [...data.workExperience];
    exps[index] = { ...exps[index], [key]: value };
    onChange({ ...data, workExperience: exps });
  };

  const updateAchievement = (expIdx: number, achIdx: number, value: string) => {
    const exps = [...data.workExperience];
    const achievements = [...exps[expIdx].achievements];
    achievements[achIdx] = value;
    exps[expIdx] = { ...exps[expIdx], achievements };
    onChange({ ...data, workExperience: exps });
  };

  const addExperience = () => {
    if (data.workExperience.length >= 3) return;
    onChange({ ...data, workExperience: [...data.workExperience, { jobTitle: "", company: "", location: "", startDate: "", endDate: "", achievements: ["", "", "", ""] }] });
  };

  const removeExperience = (i: number) => {
    onChange({ ...data, workExperience: data.workExperience.filter((_, idx) => idx !== i) });
  };

  const updateProject = (index: number, key: string, value: string) => {
    const projs = [...data.projects];
    projs[index] = { ...projs[index], [key]: value };
    onChange({ ...data, projects: projs });
  };

  const addProject = () => {
    if (data.projects.length >= 3) return;
    onChange({ ...data, projects: [...data.projects, { title: "", tools: "", description: "", keyResult: "" }] });
  };

  const removeProject = (i: number) => {
    onChange({ ...data, projects: data.projects.filter((_, idx) => idx !== i) });
  };

  const updateEducation = (key: string, value: string) => {
    onChange({ ...data, education: { ...data.education, [key]: value } });
  };

  const updateCertification = (index: number, key: string, value: string) => {
    const certs = [...data.certifications];
    certs[index] = { ...certs[index], [key]: value };
    onChange({ ...data, certifications: certs });
  };

  const addCertification = () => {
    if (data.certifications.length >= 5) return;
    onChange({ ...data, certifications: [...data.certifications, { name: "", issuingBody: "", year: "" }] });
  };

  const removeCertification = (i: number) => {
    onChange({ ...data, certifications: data.certifications.filter((_, idx) => idx !== i) });
  };

  const addAward = () => {
    if (data.awards.length >= 4) return;
    onChange({ ...data, awards: [...data.awards, { type: "Award", description: "" }] });
  };

  const updateAward = (index: number, key: keyof AwardEntry, value: string) => {
    const awards = [...data.awards];
    awards[index] = { ...awards[index], [key]: value } as AwardEntry;
    onChange({ ...data, awards: awards });
  };

  const removeAward = (i: number) => {
    onChange({ ...data, awards: data.awards.filter((_, idx) => idx !== i) });
  };

  return (
    <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-12rem)] pr-2 pb-4 scrollbar-thin">
      {/* Header */}
      <Section title="Header & Contact">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="sm:col-span-2 space-y-1">
            <Label className="text-xs">Full Name</Label>
            <Input value={data.header.fullName} onChange={(e) => updateHeader("fullName", e.target.value)} />
          </div>
          <div className="sm:col-span-2 space-y-1">
            <Label className="text-xs">Target Role / Job Title</Label>
            <Input placeholder={labels.rolePlaceholder} value={data.header.roleTitle} onChange={(e) => updateHeader("roleTitle", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Phone</Label>
            <Input placeholder="+234 800 000 0000" value={data.header.phone} onChange={(e) => updateHeader("phone", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Email</Label>
            <Input type="email" placeholder="you@email.com" value={data.header.email} onChange={(e) => updateHeader("email", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">LinkedIn URL</Label>
            <Input placeholder="linkedin.com/in/yourname" value={data.header.linkedin} onChange={(e) => updateHeader("linkedin", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">GitHub / Portfolio URL</Label>
            <Input placeholder="github.com/yourname" value={data.header.githubOrPortfolio} onChange={(e) => updateHeader("githubOrPortfolio", e.target.value)} />
          </div>
          <div className="sm:col-span-2 space-y-1">
            <Label className="text-xs">City, Country</Label>
            <Input placeholder="Lagos, Nigeria" value={data.header.cityCountry} onChange={(e) => updateHeader("cityCountry", e.target.value)} />
          </div>
        </div>
      </Section>

      {/* Summary */}
      <Section title="Professional Summary">
        <p className="text-xs text-muted-foreground mb-2">{labels.summaryHint}</p>
        <Textarea
          placeholder="Write 3–4 sentences about yourself..."
          rows={4}
          value={data.summary}
          onChange={(e) => onChange({ ...data, summary: e.target.value })}
        />
      </Section>

      {/* Skills */}
      <Section title={labels.skillsHeading}>
        {data.skillCategories.map((cat, i) => (
          <div key={i} className="flex gap-2 items-start">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Input
                placeholder={labels.skillCategoryPlaceholders[i] || "Category name"}
                value={cat.name}
                onChange={(e) => updateSkillCategory(i, "name", e.target.value)}
              />
              <Input
                placeholder="Skill1, Skill2, Skill3"
                value={cat.skills}
                onChange={(e) => updateSkillCategory(i, "skills", e.target.value)}
              />
            </div>
            {data.skillCategories.length > 1 && (
              <Button variant="ghost" size="icon" className="shrink-0 mt-0.5 text-muted-foreground hover:text-destructive" onClick={() => removeSkillCategory(i)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
        {data.skillCategories.length < 6 && (
          <Button variant="outline" size="sm" onClick={addSkillCategory} className="w-full">
            <Plus className="h-3 w-3 mr-1" /> Add Category
          </Button>
        )}
      </Section>

      {/* Work Experience */}
      <Section title={labels.experienceHeading}>
        {data.workExperience.map((exp, i) => (
          <div key={i} className="space-y-3 p-3 bg-muted/30 rounded-lg relative">
            {data.workExperience.length > 1 && (
              <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-muted-foreground hover:text-destructive h-6 w-6" onClick={() => removeExperience(i)}>
                <Trash2 className="h-3 w-3" />
              </Button>
            )}
            <p className="text-xs font-medium text-muted-foreground">Experience {i + 1}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Input placeholder="Job Title" value={exp.jobTitle} onChange={(e) => updateExperience(i, "jobTitle", e.target.value)} />
              <Input placeholder="Company Name" value={exp.company} onChange={(e) => updateExperience(i, "company", e.target.value)} />
              <Input placeholder="Location" value={exp.location} onChange={(e) => updateExperience(i, "location", e.target.value)} />
              <div className="flex gap-2">
                <Input placeholder="Start" value={exp.startDate} onChange={(e) => updateExperience(i, "startDate", e.target.value)} />
                <Input placeholder="End / Present" value={exp.endDate} onChange={(e) => updateExperience(i, "endDate", e.target.value)} />
              </div>
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Achievements</Label>
              {exp.achievements.map((ach, j) => (
                <Input key={j} placeholder={`Achievement ${j + 1}`} value={ach} onChange={(e) => updateAchievement(i, j, e.target.value)} />
              ))}
            </div>
          </div>
        ))}
        {data.workExperience.length < 3 && (
          <Button variant="outline" size="sm" onClick={addExperience} className="w-full">
            <Plus className="h-3 w-3 mr-1" /> Add Experience
          </Button>
        )}
      </Section>

      {/* Projects */}
      <Section title={labels.projectsHeading} defaultOpen={false}>
        {data.projects.map((proj, i) => (
          <div key={i} className="space-y-2 p-3 bg-muted/30 rounded-lg relative">
            {data.projects.length > 1 && (
              <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-muted-foreground hover:text-destructive h-6 w-6" onClick={() => removeProject(i)}>
                <Trash2 className="h-3 w-3" />
              </Button>
            )}
            <p className="text-xs font-medium text-muted-foreground">Project {i + 1}</p>
            <Input placeholder="Project Title" value={proj.title} onChange={(e) => updateProject(i, "title", e.target.value)} />
            <Input placeholder="Tools Used (e.g. React, Figma)" value={proj.tools} onChange={(e) => updateProject(i, "tools", e.target.value)} />
            <Textarea placeholder="Brief description" rows={2} value={proj.description} onChange={(e) => updateProject(i, "description", e.target.value)} />
            <Input placeholder="Key result or impact" value={proj.keyResult} onChange={(e) => updateProject(i, "keyResult", e.target.value)} />
          </div>
        ))}
        {data.projects.length < 3 && (
          <Button variant="outline" size="sm" onClick={addProject} className="w-full">
            <Plus className="h-3 w-3 mr-1" /> Add Project
          </Button>
        )}
      </Section>

      {/* Education */}
      <Section title="Education" defaultOpen={false}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Input placeholder="Degree Title" value={data.education.degree} onChange={(e) => updateEducation("degree", e.target.value)} />
          <Input placeholder="Institution Name" value={data.education.institution} onChange={(e) => updateEducation("institution", e.target.value)} />
          <Input placeholder="Location" value={data.education.location} onChange={(e) => updateEducation("location", e.target.value)} />
          <Input placeholder="Graduation Year" value={data.education.graduationYear} onChange={(e) => updateEducation("graduationYear", e.target.value)} />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Relevant Coursework</Label>
          <Input placeholder="e.g. Data Structures, Marketing 101" value={data.education.coursework} onChange={(e) => updateEducation("coursework", e.target.value)} />
        </div>
      </Section>

      {/* Certifications */}
      <Section title="Certifications" defaultOpen={false}>
        {data.certifications.map((cert, i) => (
          <div key={i} className="flex gap-2 items-start">
            <div className="flex-1 grid grid-cols-3 gap-2">
              <Input placeholder="Certification Name" value={cert.name} onChange={(e) => updateCertification(i, "name", e.target.value)} />
              <Input placeholder="Issuing Body" value={cert.issuingBody} onChange={(e) => updateCertification(i, "issuingBody", e.target.value)} />
              <Input placeholder="Year" value={cert.year} onChange={(e) => updateCertification(i, "year", e.target.value)} />
            </div>
            {data.certifications.length > 1 && (
              <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-destructive" onClick={() => removeCertification(i)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
        {data.certifications.length < 5 && (
          <Button variant="outline" size="sm" onClick={addCertification} className="w-full">
            <Plus className="h-3 w-3 mr-1" /> Add Certification
          </Button>
        )}
      </Section>

      {/* Tools & Technologies */}
      <Section title="Tools & Technologies" defaultOpen={false}>
        <Textarea
          placeholder="List all tools and technologies you're comfortable with, separated by commas"
          rows={2}
          value={data.toolsTechnologies}
          onChange={(e) => onChange({ ...data, toolsTechnologies: e.target.value })}
        />
      </Section>

      {/* Awards */}
      <Section title="Awards, Leadership & Memberships (Optional)" defaultOpen={false}>
        {data.awards.map((award, i) => (
          <div key={i} className="flex gap-2 items-start">
            <div className="w-36 shrink-0">
              <Select value={award.type} onValueChange={(v) => updateAward(i, "type", v)}>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Award", "Community Role", "Speaker", "Volunteer"].map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Input className="flex-1" placeholder="Description" value={award.description} onChange={(e) => updateAward(i, "description", e.target.value)} />
            <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground hover:text-destructive" onClick={() => removeAward(i)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
        {data.awards.length < 4 && (
          <Button variant="outline" size="sm" onClick={addAward} className="w-full">
            <Plus className="h-3 w-3 mr-1" /> Add Entry
          </Button>
        )}
      </Section>
    </div>
  );
};

export default CVForm;
