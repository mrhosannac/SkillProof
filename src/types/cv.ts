import { FieldOfInterest } from "@/context/AppContext";

export interface CVHeader {
  fullName: string;
  roleTitle: string;
  phone: string;
  email: string;
  linkedin: string;
  githubOrPortfolio: string;
  cityCountry: string;
}

export interface SkillCategory {
  name: string;
  skills: string;
}

export interface WorkExperience {
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  achievements: string[];
}

export interface Project {
  title: string;
  tools: string;
  description: string;
  keyResult: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  coursework: string;
}

export interface Certification {
  name: string;
  issuingBody: string;
  year: string;
}

export interface AwardEntry {
  type: "Award" | "Community Role" | "Speaker" | "Volunteer";
  description: string;
}

export interface CVData {
  header: CVHeader;
  summary: string;
  skillCategories: SkillCategory[];
  workExperience: WorkExperience[];
  projects: Project[];
  education: Education;
  certifications: Certification[];
  toolsTechnologies: string;
  awards: AwardEntry[];
}

export const getFieldLabels = (field: FieldOfInterest) => {
  const map: Record<FieldOfInterest, {
    skillsHeading: string;
    projectsHeading: string;
    experienceHeading: string;
    rolePlaceholder: string;
    summaryHint: string;
    skillCategoryPlaceholders: string[];
  }> = {
    Tech: {
      skillsHeading: "Technical Skills",
      projectsHeading: "Projects",
      experienceHeading: "Work Experience",
      rolePlaceholder: "e.g. Frontend Developer, Data Analyst",
      summaryHint: "Describe your technical expertise, passion for problem-solving, and career goals.",
      skillCategoryPlaceholders: ["Programming Languages", "Frameworks & Libraries", "Databases", "DevOps & Cloud", "Tools", "Methodologies"],
    },
    Business: {
      skillsHeading: "Core Competencies",
      projectsHeading: "Business Projects & Case Studies",
      experienceHeading: "Professional Experience",
      rolePlaceholder: "e.g. Business Analyst, Marketing Strategist",
      summaryHint: "Highlight your business acumen, leadership skills, and strategic thinking.",
      skillCategoryPlaceholders: ["Strategy & Analysis", "Financial Skills", "Marketing", "Management", "Communication", "Tools & Software"],
    },
    Creative: {
      skillsHeading: "Creative Skills",
      projectsHeading: "Portfolio Projects",
      experienceHeading: "Creative Experience",
      rolePlaceholder: "e.g. Graphic Designer, Content Creator",
      summaryHint: "Showcase your creative vision, design philosophy, and artistic strengths.",
      skillCategoryPlaceholders: ["Design Tools", "Visual Design", "Motion & Video", "Writing & Content", "Branding", "Digital Media"],
    },
    Healthcare: {
      skillsHeading: "Clinical & Professional Skills",
      projectsHeading: "Research & Clinical Projects",
      experienceHeading: "Clinical Experience",
      rolePlaceholder: "e.g. Registered Nurse, Medical Lab Scientist",
      summaryHint: "Describe your clinical expertise, patient care philosophy, and professional goals.",
      skillCategoryPlaceholders: ["Clinical Skills", "Patient Care", "Medical Software", "Research Methods", "Certifications", "Specialisations"],
    },
    Education: {
      skillsHeading: "Teaching & Pedagogical Skills",
      projectsHeading: "Educational Projects & Curriculum",
      experienceHeading: "Teaching Experience",
      rolePlaceholder: "e.g. Secondary School Teacher, Curriculum Developer",
      summaryHint: "Share your teaching philosophy, subject expertise, and impact on learners.",
      skillCategoryPlaceholders: ["Subject Expertise", "Pedagogy", "EdTech Tools", "Assessment Methods", "Classroom Management", "Curriculum Design"],
    },
  };
  return map[field];
};

export const createEmptyCVData = (fullName: string, topSkills: string[]): CVData => ({
  header: {
    fullName,
    roleTitle: "",
    phone: "+234 ",
    email: "",
    linkedin: "",
    githubOrPortfolio: "",
    cityCountry: "",
  },
  summary: "",
  skillCategories: [
    { name: "", skills: topSkills.join(", ") },
    { name: "", skills: "" },
  ],
  workExperience: [
    { jobTitle: "", company: "", location: "", startDate: "", endDate: "", achievements: ["", "", "", ""] },
  ],
  projects: [
    { title: "", tools: "", description: "", keyResult: "" },
  ],
  education: { degree: "", institution: "", location: "", graduationYear: "", coursework: "" },
  certifications: [{ name: "", issuingBody: "", year: "" }],
  toolsTechnologies: topSkills.join(", "),
  awards: [],
});
