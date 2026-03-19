import { FieldOfInterest } from "@/context/AppContext";

interface SkillGapData {
  employerSkills: string[];
  resources: Record<string, { name: string; url: string; platform: string }[]>;
}

// Legacy field-based data kept for fallback only
const fieldSkillGapData: Record<FieldOfInterest, SkillGapData> = {
  Tech: {
    employerSkills: ["JavaScript/TypeScript", "React or Angular", "Python", "SQL & Databases", "Git & Version Control", "API Development", "Cloud Computing (AWS/Azure)", "Problem Solving", "Agile/Scrum", "Communication"],
    resources: {},
  },
  Business: {
    employerSkills: ["Financial Analysis", "Project Management", "Digital Marketing", "Data Analysis (Excel)", "Business Communication", "Strategic Planning", "CRM Tools", "Negotiation", "Leadership", "Market Research"],
    resources: {},
  },
  Creative: {
    employerSkills: ["UI/UX Design", "Adobe Creative Suite", "Figma/Sketch", "Brand Strategy", "Content Creation", "Video Editing", "Motion Graphics", "Copywriting", "Photography", "Social Media Management"],
    resources: {},
  },
  Healthcare: {
    employerSkills: ["Clinical Skills", "Patient Communication", "Medical Records Management", "Public Health Knowledge", "First Aid & CPR", "Health Informatics", "Epidemiology Basics", "Community Health", "Research Methods", "Telemedicine"],
    resources: {},
  },
  Education: {
    employerSkills: ["Lesson Planning", "Classroom Management", "EdTech Tools", "Curriculum Design", "Student Assessment", "Special Needs Education", "Communication Skills", "Research Skills", "Critical Thinking", "Digital Literacy"],
    resources: {},
  },
};

// Specialty-based employer expectations and resources (no YouTube)
const specialtySkillMap: Record<string, { employerSkills: string[]; resources: Record<string, { name: string; url: string; platform: string }[]> }> = {
  "data analysis": {
    employerSkills: ["Excel (Advanced)", "SQL", "Python", "Power BI", "Tableau", "Statistics", "Data Cleaning", "Data Visualization", "Critical Thinking", "Communication"],
    resources: {
      "Excel (Advanced)": [
        { name: "Excel Skills for Business", url: "https://www.coursera.org/specializations/excel", platform: "Coursera" },
        { name: "Data Analysis with Excel", url: "https://www.simplilearn.com/free-excel-training-course-skillup", platform: "Simplilearn" },
        { name: "Excel Tutorial for Beginners", url: "https://www.khanacademy.org/computing", platform: "Khan Academy" },
      ],
      "Power BI": [
        { name: "Power BI Essentials", url: "https://www.simplilearn.com/power-bi-free-course-skillup", platform: "Simplilearn" },
        { name: "Data Analysis with Power BI", url: "https://www.coursera.org/learn/data-analysis-with-power-bi", platform: "Coursera" },
        { name: "Microsoft Power BI Docs", url: "https://learn.microsoft.com/en-us/power-bi/", platform: "Microsoft Learn" },
      ],
      "Python": [
        { name: "Python for Data Science", url: "https://www.coursera.org/specializations/python", platform: "Coursera" },
        { name: "Data Analysis with Python", url: "https://www.freecodecamp.org/learn/data-analysis-with-python/", platform: "freeCodeCamp" },
        { name: "Python for Data Analysis", url: "https://www.simplilearn.com/free-python-training-course-skillup", platform: "Simplilearn" },
      ],
    },
  },
  "ui/ux design": {
    employerSkills: ["Figma", "User Research", "Wireframing", "Prototyping", "Design Systems", "Usability Testing", "Information Architecture", "Interaction Design", "Visual Design", "Accessibility"],
    resources: {
      "Figma": [
        { name: "Google UX Design Certificate", url: "https://www.coursera.org/professional-certificates/google-ux-design", platform: "Coursera" },
        { name: "Figma for Beginners", url: "https://www.simplilearn.com/tutorials/figma-tutorial", platform: "Simplilearn" },
        { name: "Intro to UX Design", url: "https://www.freecodecamp.org/news/learn-ux-design/", platform: "freeCodeCamp" },
      ],
      "User Research": [
        { name: "UX Research Methods", url: "https://www.coursera.org/learn/ux-research-methods", platform: "Coursera" },
        { name: "UX Research Fundamentals", url: "https://www.simplilearn.com/tutorials/ui-ux-design-tutorial", platform: "Simplilearn" },
      ],
    },
  },
  "digital marketing": {
    employerSkills: ["SEO", "Google Ads", "Social Media Strategy", "Content Marketing", "Email Marketing", "Analytics (Google Analytics)", "Copywriting", "PPC Campaigns", "Brand Management", "Marketing Automation"],
    resources: {
      "SEO": [
        { name: "SEO Fundamentals", url: "https://learndigital.withgoogle.com/digitalskills/course/seo-fundamentals", platform: "Google Digital Garage" },
        { name: "SEO Training", url: "https://www.simplilearn.com/free-seo-training-course-skillup", platform: "Simplilearn" },
        { name: "SEO for Beginners", url: "https://www.coursera.org/learn/search-engine-optimization", platform: "Coursera" },
      ],
      "Google Ads": [
        { name: "Google Ads Certification", url: "https://skillshop.withgoogle.com/", platform: "Google Skillshop" },
        { name: "Digital Marketing Fundamentals", url: "https://learndigital.withgoogle.com/digitalskills", platform: "Google Digital Garage" },
      ],
      "Content Marketing": [
        { name: "Content Marketing Course", url: "https://www.coursera.org/learn/content-marketing", platform: "Coursera" },
        { name: "Content Strategy", url: "https://www.simplilearn.com/free-digital-marketing-training-course-skillup", platform: "Simplilearn" },
      ],
    },
  },
  "web development": {
    employerSkills: ["HTML/CSS", "JavaScript", "React", "Node.js", "Git", "REST APIs", "TypeScript", "Responsive Design", "Testing", "Deployment"],
    resources: {
      "JavaScript": [
        { name: "JavaScript Algorithms & Data Structures", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", platform: "freeCodeCamp" },
        { name: "Intro to JavaScript", url: "https://www.khanacademy.org/computing/computer-programming/programming", platform: "Khan Academy" },
        { name: "JavaScript for Web Development", url: "https://www.coursera.org/learn/javascript-basics", platform: "Coursera" },
      ],
      "React": [
        { name: "React Basics", url: "https://www.coursera.org/learn/react-basics", platform: "Coursera" },
        { name: "Front End Libraries", url: "https://www.freecodecamp.org/learn/front-end-development-libraries/", platform: "freeCodeCamp" },
        { name: "React Tutorial", url: "https://www.simplilearn.com/tutorials/reactjs-tutorial", platform: "Simplilearn" },
      ],
      "Node.js": [
        { name: "Server-Side Development with Node.js", url: "https://www.coursera.org/learn/server-side-nodejs", platform: "Coursera" },
        { name: "APIs and Microservices", url: "https://www.freecodecamp.org/learn/back-end-development-and-apis/", platform: "freeCodeCamp" },
      ],
    },
  },
  "software engineering": {
    employerSkills: ["Data Structures & Algorithms", "System Design", "Git & Version Control", "Testing", "CI/CD", "Databases", "API Design", "Cloud Services", "Security Basics", "Code Review"],
    resources: {
      "Data Structures & Algorithms": [
        { name: "Algorithms Specialization", url: "https://www.coursera.org/specializations/algorithms", platform: "Coursera" },
        { name: "Data Structures", url: "https://www.freecodecamp.org/learn/coding-interview-prep/", platform: "freeCodeCamp" },
        { name: "Intro to Algorithms", url: "https://www.khanacademy.org/computing/computer-science/algorithms", platform: "Khan Academy" },
      ],
      "System Design": [
        { name: "Software Architecture", url: "https://www.coursera.org/learn/software-architecture", platform: "Coursera" },
        { name: "System Design Primer", url: "https://www.simplilearn.com/tutorials/software-engineering-tutorial", platform: "Simplilearn" },
      ],
    },
  },
  "graphic design": {
    employerSkills: ["Adobe Photoshop", "Adobe Illustrator", "Typography", "Color Theory", "Brand Identity", "Layout Design", "Print Design", "Digital Illustration", "Canva", "Portfolio Presentation"],
    resources: {
      "Adobe Photoshop": [
        { name: "Graphic Design Specialization", url: "https://www.coursera.org/specializations/graphic-design", platform: "Coursera" },
        { name: "Photoshop Basics", url: "https://www.simplilearn.com/tutorials/photoshop-tutorial", platform: "Simplilearn" },
      ],
      "Typography": [
        { name: "Introduction to Typography", url: "https://www.coursera.org/learn/typography", platform: "Coursera" },
        { name: "Design Principles", url: "https://www.khanacademy.org/computing/pixar", platform: "Khan Academy" },
      ],
    },
  },
  "project management": {
    employerSkills: ["Agile/Scrum", "Stakeholder Management", "Risk Management", "Budgeting", "Jira/Trello", "Communication", "Resource Planning", "Quality Assurance", "Change Management", "Reporting"],
    resources: {
      "Agile/Scrum": [
        { name: "Google Project Management Certificate", url: "https://www.coursera.org/professional-certificates/google-project-management", platform: "Coursera" },
        { name: "Agile Fundamentals", url: "https://www.simplilearn.com/free-agile-training-course-skillup", platform: "Simplilearn" },
      ],
      "Stakeholder Management": [
        { name: "Project Management Principles", url: "https://www.coursera.org/learn/project-management-foundations", platform: "Coursera" },
      ],
    },
  },
  "nursing": {
    employerSkills: ["Patient Assessment", "Clinical Documentation", "Medication Administration", "Infection Control", "Patient Education", "Emergency Response", "Vital Signs Monitoring", "Care Planning", "Communication", "Health Informatics"],
    resources: {
      "Patient Assessment": [
        { name: "Clinical Assessment Skills", url: "https://www.coursera.org/learn/clinical-assessment", platform: "Coursera" },
        { name: "Nursing Fundamentals", url: "https://www.khanacademy.org/science/health-and-medicine", platform: "Khan Academy" },
      ],
      "Health Informatics": [
        { name: "Health Informatics", url: "https://www.coursera.org/learn/health-informatics", platform: "Coursera" },
        { name: "WHO Free Courses", url: "https://openwho.org/", platform: "OpenWHO" },
      ],
    },
  },
  "cybersecurity": {
    employerSkills: ["Network Security", "Penetration Testing", "SIEM Tools", "Incident Response", "Risk Assessment", "Firewalls & IDS", "Cryptography", "Compliance (ISO 27001)", "Vulnerability Management", "Security Auditing"],
    resources: {
      "Network Security": [
        { name: "Google Cybersecurity Certificate", url: "https://www.coursera.org/professional-certificates/google-cybersecurity", platform: "Coursera" },
        { name: "Cybersecurity Fundamentals", url: "https://www.simplilearn.com/free-cyber-security-training-course-skillup", platform: "Simplilearn" },
      ],
      "Penetration Testing": [
        { name: "Information Security", url: "https://www.freecodecamp.org/learn/information-security/", platform: "freeCodeCamp" },
        { name: "Ethical Hacking", url: "https://www.simplilearn.com/free-ethical-hacking-training-course-skillup", platform: "Simplilearn" },
      ],
    },
  },
  "machine learning": {
    employerSkills: ["Python", "TensorFlow/PyTorch", "Statistics", "Feature Engineering", "Model Evaluation", "NLP", "Computer Vision", "Deep Learning", "Data Preprocessing", "MLOps"],
    resources: {
      "Python": [
        { name: "Machine Learning Specialization", url: "https://www.coursera.org/specializations/machine-learning-introduction", platform: "Coursera" },
        { name: "Machine Learning with Python", url: "https://www.freecodecamp.org/learn/machine-learning-with-python/", platform: "freeCodeCamp" },
      ],
      "TensorFlow/PyTorch": [
        { name: "Deep Learning Specialization", url: "https://www.coursera.org/specializations/deep-learning", platform: "Coursera" },
        { name: "TensorFlow Tutorial", url: "https://www.simplilearn.com/tutorials/deep-learning-tutorial", platform: "Simplilearn" },
      ],
    },
  },
  "cloud computing": {
    employerSkills: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD", "Serverless", "Networking", "IAM & Security", "Terraform", "Monitoring"],
    resources: {
      "AWS": [
        { name: "AWS Cloud Practitioner", url: "https://www.coursera.org/learn/aws-cloud-practitioner-essentials", platform: "Coursera" },
        { name: "AWS Fundamentals", url: "https://www.simplilearn.com/free-aws-training-course-skillup", platform: "Simplilearn" },
      ],
      "Docker": [
        { name: "Docker Essentials", url: "https://www.coursera.org/learn/ibm-containers-docker-kubernetes-openshift", platform: "Coursera" },
        { name: "DevOps Tutorial", url: "https://www.simplilearn.com/tutorials/devops-tutorial", platform: "Simplilearn" },
      ],
    },
  },
};

// Generate skill gap data based on specialty and user skills
export function getSpecialtySkillGap(specialty: string, userSkills: string[]): SkillGapData {
  const specLower = specialty.toLowerCase().trim();
  const userSkillsLower = userSkills.map(s => s.toLowerCase().trim());

  // Find best matching specialty
  let bestMatch: string | null = null;
  for (const key of Object.keys(specialtySkillMap)) {
    if (specLower.includes(key) || key.includes(specLower)) {
      bestMatch = key;
      break;
    }
  }

  // Try partial matching
  if (!bestMatch) {
    for (const key of Object.keys(specialtySkillMap)) {
      const words = specLower.split(/\s+/);
      if (words.some(w => key.includes(w) && w.length > 3)) {
        bestMatch = key;
        break;
      }
    }
  }

  if (bestMatch) {
    const data = specialtySkillMap[bestMatch];
    return {
      employerSkills: data.employerSkills,
      resources: data.resources,
    };
  }

  // Fallback: generate generic employer skills based on the specialty name
  return {
    employerSkills: [
      `Advanced ${specialty}`,
      "Communication",
      "Problem Solving",
      "Time Management",
      "Team Collaboration",
      "Critical Thinking",
      "Project Management",
      "Adaptability",
      "Leadership",
      "Continuous Learning",
    ],
    resources: {
      [`Advanced ${specialty}`]: [
        { name: `${specialty} on Coursera`, url: "https://www.coursera.org/search?query=" + encodeURIComponent(specialty), platform: "Coursera" },
        { name: `Learn ${specialty}`, url: "https://www.simplilearn.com/search?query=" + encodeURIComponent(specialty), platform: "Simplilearn" },
        { name: "Career Skills", url: "https://learndigital.withgoogle.com/digitalskills", platform: "Google Digital Garage" },
      ],
    },
  };
}

export default fieldSkillGapData;
