import { FieldOfInterest } from "@/context/AppContext";

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

const quizData: Record<FieldOfInterest, QuizQuestion[]> = {
  Tech: [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"], correctIndex: 0 },
    { question: "Which language is primarily used for styling web pages?", options: ["JavaScript", "Python", "CSS", "SQL"], correctIndex: 2 },
    { question: "What is an API?", options: ["A programming language", "An interface for software communication", "A database type", "A web browser"], correctIndex: 1 },
    { question: "What does 'debugging' mean in programming?", options: ["Adding new features", "Writing documentation", "Finding and fixing errors", "Deploying an application"], correctIndex: 2 },
    { question: "Which of these is a version control system?", options: ["Docker", "Git", "Node.js", "React"], correctIndex: 1 },
    { question: "What is the purpose of a database?", options: ["To style websites", "To store and manage data", "To write code", "To design graphics"], correctIndex: 1 },
    { question: "What does 'responsive design' mean?", options: ["Fast-loading websites", "Websites that adapt to different screen sizes", "Websites with animations", "Websites with dark mode"], correctIndex: 1 },
    { question: "Which protocol is used for secure web browsing?", options: ["HTTP", "FTP", "HTTPS", "SMTP"], correctIndex: 2 },
    { question: "What is cloud computing?", options: ["Weather prediction", "Storing data on the internet", "A type of programming", "Building computers"], correctIndex: 1 },
    { question: "What is the function of a firewall?", options: ["To speed up internet", "To prevent unauthorized access", "To store files", "To create websites"], correctIndex: 1 },
  ],
  Business: [
    { question: "What does ROI stand for?", options: ["Return on Investment", "Rate of Income", "Revenue of Interest", "Return on Income"], correctIndex: 0 },
    { question: "What is a SWOT analysis?", options: ["A financial report", "A marketing channel", "Strengths, Weaknesses, Opportunities, Threats", "A sales technique"], correctIndex: 2 },
    { question: "What is the primary goal of marketing?", options: ["To create products", "To attract and retain customers", "To manage employees", "To reduce costs"], correctIndex: 1 },
    { question: "What does B2B stand for?", options: ["Back to Business", "Business to Business", "Brand to Brand", "Buy to Build"], correctIndex: 1 },
    { question: "What is a business model canvas?", options: ["A painting tool", "A strategic management template", "An accounting method", "A legal document"], correctIndex: 1 },
    { question: "What is cash flow?", options: ["Money moving in and out of a business", "Total company profit", "Employee salaries", "Tax payments"], correctIndex: 0 },
    { question: "What is entrepreneurship?", options: ["Working for a company", "Starting and running your own business", "Investing in stocks", "Government work"], correctIndex: 1 },
    { question: "What is a target market?", options: ["All customers everywhere", "A specific group of potential customers", "Your competitors", "Your suppliers"], correctIndex: 1 },
    { question: "What is a KPI?", options: ["Key Performance Indicator", "Knowledge Processing Index", "Key Product Innovation", "Known Performance Issue"], correctIndex: 0 },
    { question: "What is supply chain management?", options: ["Managing employees", "Overseeing the flow of goods and services", "Creating advertisements", "Setting prices"], correctIndex: 1 },
  ],
  Creative: [
    { question: "What is the rule of thirds in design?", options: ["Using three colors only", "Dividing an image into a 3x3 grid for composition", "Having three pages", "Using three fonts"], correctIndex: 1 },
    { question: "What does UX stand for?", options: ["Universal Experience", "User Experience", "Unified Extension", "User Execution"], correctIndex: 1 },
    { question: "What is a mood board?", options: ["A type of painting", "A collection of visual references for a project", "A digital frame", "A music playlist"], correctIndex: 1 },
    { question: "What color model is used for digital screens?", options: ["CMYK", "RGB", "Pantone", "RAL"], correctIndex: 1 },
    { question: "What is typography?", options: ["Taking photographs", "The art of arranging text", "Creating animations", "Drawing illustrations"], correctIndex: 1 },
    { question: "What is a wireframe?", options: ["A type of fence", "A basic layout sketch of a design", "A 3D model", "A coding framework"], correctIndex: 1 },
    { question: "What does 'white space' mean in design?", options: ["Using only white color", "Empty space around elements", "A blank page", "A white background"], correctIndex: 1 },
    { question: "What is a brand identity?", options: ["A company's logo only", "The visual and messaging elements that represent a brand", "A business card", "A company name"], correctIndex: 1 },
    { question: "What is a call-to-action (CTA)?", options: ["A phone number", "A prompt encouraging the user to take action", "A legal notice", "A company slogan"], correctIndex: 1 },
    { question: "What is responsive design?", options: ["A design that responds to user emotions", "Design that adapts to different screen sizes", "A design trend", "Interactive design"], correctIndex: 1 },
  ],
  Healthcare: [
    { question: "What does WHO stand for?", options: ["World Health Organization", "World Hospital Order", "Western Health Office", "World Healthcare Operations"], correctIndex: 0 },
    { question: "What is public health?", options: ["Private hospitals", "The science of protecting community health", "Personal fitness", "Medical surgery"], correctIndex: 1 },
    { question: "What is a pandemic?", options: ["A local disease outbreak", "A worldwide disease spread", "A type of medicine", "A hospital department"], correctIndex: 1 },
    { question: "What is primary healthcare?", options: ["Emergency care", "First level of contact with the health system", "Surgery", "Specialist care"], correctIndex: 1 },
    { question: "What does BMI stand for?", options: ["Body Mass Index", "Basic Medical Information", "Blood Monitoring Instrument", "Bone Muscle Index"], correctIndex: 0 },
    { question: "What is telemedicine?", options: ["Television for doctors", "Remote healthcare delivery via technology", "Medical textbooks", "Hospital equipment"], correctIndex: 1 },
    { question: "What is NHIS in Nigeria?", options: ["National Health Insurance Scheme", "Nigerian Hospital Information System", "National Healthcare Integration Service", "None of the above"], correctIndex: 0 },
    { question: "What is preventive healthcare?", options: ["Treating diseases after they occur", "Measures taken to prevent diseases", "Emergency response", "Surgery preparation"], correctIndex: 1 },
    { question: "What is mental health?", options: ["Brain surgery", "Emotional, psychological, and social well-being", "Physical fitness", "Academic intelligence"], correctIndex: 1 },
    { question: "What is first aid?", options: ["Hospital treatment", "Initial help given in an emergency", "A type of medicine", "Medical insurance"], correctIndex: 1 },
  ],
  Education: [
    { question: "What is pedagogy?", options: ["A type of school", "The method and practice of teaching", "A learning disability", "A curriculum"], correctIndex: 1 },
    { question: "What does STEM stand for?", options: ["Student Teacher Education Method", "Science Technology Engineering Mathematics", "Standardized Test Evaluation Model", "Study Teach Evaluate Measure"], correctIndex: 1 },
    { question: "What is differentiated instruction?", options: ["Teaching the same way to all students", "Tailoring teaching to meet individual needs", "Only teaching gifted students", "Using only textbooks"], correctIndex: 1 },
    { question: "What is formative assessment?", options: ["Final exam", "Ongoing assessment during learning", "University admission test", "Standardized testing"], correctIndex: 1 },
    { question: "What is a curriculum?", options: ["A textbook", "A planned set of courses and content", "A teaching method", "A school building"], correctIndex: 1 },
    { question: "What is inclusive education?", options: ["Education for wealthy students only", "Education that includes all learners regardless of differences", "Private education", "Online-only education"], correctIndex: 1 },
    { question: "What is e-learning?", options: ["Emergency learning", "Learning through electronic media", "Evening learning", "Elite learning"], correctIndex: 1 },
    { question: "What is Bloom's Taxonomy?", options: ["A type of flower", "A framework for categorizing educational goals", "A grading system", "A teaching certificate"], correctIndex: 1 },
    { question: "What is the role of UBEC in Nigeria?", options: ["University education", "Universal Basic Education Commission", "Urban Building and Engineering Council", "None of the above"], correctIndex: 1 },
    { question: "What is a learning objective?", options: ["A student's personal goal", "A specific statement of what learners should achieve", "A test question", "A school rule"], correctIndex: 1 },
  ],
};

export default quizData;
