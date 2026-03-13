import { FieldOfInterest } from "@/context/AppContext";

interface SkillGapData {
  employerSkills: string[];
  resources: Record<string, { name: string; url: string; platform: string }[]>;
}

const skillGapData: Record<FieldOfInterest, SkillGapData> = {
  Tech: {
    employerSkills: ["JavaScript/TypeScript", "React or Angular", "Python", "SQL & Databases", "Git & Version Control", "API Development", "Cloud Computing (AWS/Azure)", "Problem Solving", "Agile/Scrum", "Communication"],
    resources: {
      "JavaScript/TypeScript": [
        { name: "JavaScript Basics", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk", platform: "YouTube" },
        { name: "3MTT JavaScript Course", url: "https://3mtt.nitda.gov.ng", platform: "3MTT" },
        { name: "freeCodeCamp JS", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", platform: "freeCodeCamp" },
      ],
      "React or Angular": [
        { name: "React Full Course", url: "https://www.youtube.com/watch?v=bMknfKXIFA8", platform: "YouTube" },
        { name: "React on Coursera", url: "https://www.coursera.org/learn/react-basics", platform: "Coursera" },
        { name: "3MTT Frontend Track", url: "https://3mtt.nitda.gov.ng", platform: "3MTT" },
      ],
      "Python": [
        { name: "Python for Beginners", url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc", platform: "YouTube" },
        { name: "Python on Coursera", url: "https://www.coursera.org/specializations/python", platform: "Coursera" },
        { name: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com/", platform: "Free Book" },
      ],
    },
  },
  Business: {
    employerSkills: ["Financial Analysis", "Project Management", "Digital Marketing", "Data Analysis (Excel)", "Business Communication", "Strategic Planning", "CRM Tools", "Negotiation", "Leadership", "Market Research"],
    resources: {
      "Financial Analysis": [
        { name: "Financial Analysis Basics", url: "https://www.coursera.org/learn/financial-analysis", platform: "Coursera" },
        { name: "Accounting Crash Course", url: "https://www.youtube.com/watch?v=yYX4bvQSqbo", platform: "YouTube" },
        { name: "3MTT Business Track", url: "https://3mtt.nitda.gov.ng", platform: "3MTT" },
      ],
      "Digital Marketing": [
        { name: "Google Digital Marketing", url: "https://learndigital.withgoogle.com/digitalskills", platform: "Google" },
        { name: "HubSpot Academy", url: "https://academy.hubspot.com/", platform: "HubSpot" },
        { name: "Digital Marketing Full Course", url: "https://www.youtube.com/watch?v=hiEb1sCYRx0", platform: "YouTube" },
      ],
    },
  },
  Creative: {
    employerSkills: ["UI/UX Design", "Adobe Creative Suite", "Figma/Sketch", "Brand Strategy", "Content Creation", "Video Editing", "Motion Graphics", "Copywriting", "Photography", "Social Media Management"],
    resources: {
      "UI/UX Design": [
        { name: "Google UX Design", url: "https://www.coursera.org/professional-certificates/google-ux-design", platform: "Coursera" },
        { name: "Figma Tutorial", url: "https://www.youtube.com/watch?v=FTFaQWZBqQ8", platform: "YouTube" },
        { name: "3MTT UI/UX Track", url: "https://3mtt.nitda.gov.ng", platform: "3MTT" },
      ],
    },
  },
  Healthcare: {
    employerSkills: ["Clinical Skills", "Patient Communication", "Medical Records Management", "Public Health Knowledge", "First Aid & CPR", "Health Informatics", "Epidemiology Basics", "Community Health", "Research Methods", "Telemedicine"],
    resources: {
      "Health Informatics": [
        { name: "Health Informatics on Coursera", url: "https://www.coursera.org/learn/health-informatics", platform: "Coursera" },
        { name: "WHO Free Courses", url: "https://openwho.org/", platform: "OpenWHO" },
        { name: "Public Health Basics", url: "https://www.youtube.com/watch?v=UGBgDMqHOqs", platform: "YouTube" },
      ],
    },
  },
  Education: {
    employerSkills: ["Lesson Planning", "Classroom Management", "EdTech Tools", "Curriculum Design", "Student Assessment", "Special Needs Education", "Communication Skills", "Research Skills", "Critical Thinking", "Digital Literacy"],
    resources: {
      "EdTech Tools": [
        { name: "EdTech Foundations", url: "https://www.coursera.org/learn/edtech", platform: "Coursera" },
        { name: "Google for Education", url: "https://edu.google.com/", platform: "Google" },
        { name: "Teaching with Technology", url: "https://www.youtube.com/watch?v=bGYs4KS0djg", platform: "YouTube" },
      ],
    },
  },
};

export default skillGapData;
