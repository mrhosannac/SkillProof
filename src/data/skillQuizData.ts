interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

// Comprehensive skill-based question bank. Keys are lowercase skill names.
const skillQuestionBank: Record<string, QuizQuestion[]> = {
  // --- Programming Languages ---
  python: [
    { question: "What is the output of `len([1, 2, 3])`?", options: ["2", "3", "4", "Error"], correctIndex: 1 },
    { question: "Which keyword is used to define a function in Python?", options: ["func", "define", "def", "function"], correctIndex: 2 },
    { question: "What does `list.append(x)` do?", options: ["Adds x at the beginning", "Adds x at the end", "Removes x", "Sorts the list"], correctIndex: 1 },
    { question: "Which data type is immutable in Python?", options: ["List", "Dictionary", "Set", "Tuple"], correctIndex: 3 },
    { question: "What does `range(5)` generate?", options: ["1 to 5", "0 to 5", "0 to 4", "1 to 4"], correctIndex: 2 },
  ],
  javascript: [
    { question: "What does `typeof null` return in JavaScript?", options: ["'null'", "'undefined'", "'object'", "'boolean'"], correctIndex: 2 },
    { question: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], correctIndex: 0 },
    { question: "What is a closure in JavaScript?", options: ["A CSS property", "A function with access to its outer scope", "A loop type", "An error handler"], correctIndex: 1 },
    { question: "What does `===` check?", options: ["Value only", "Type only", "Value and type", "Reference only"], correctIndex: 2 },
    { question: "Which keyword declares a block-scoped variable?", options: ["var", "let", "both var and let", "function"], correctIndex: 1 },
  ],
  java: [
    { question: "Which keyword is used to create an object in Java?", options: ["create", "new", "object", "instance"], correctIndex: 1 },
    { question: "What is the entry point of a Java application?", options: ["start()", "run()", "main()", "init()"], correctIndex: 2 },
    { question: "Which of these is NOT a primitive type in Java?", options: ["int", "boolean", "String", "char"], correctIndex: 2 },
    { question: "What does JVM stand for?", options: ["Java Visual Machine", "Java Virtual Machine", "Java Variable Manager", "Java Version Manager"], correctIndex: 1 },
    { question: "What is inheritance in Java?", options: ["Creating variables", "One class acquiring properties of another", "Error handling", "Memory management"], correctIndex: 1 },
  ],
  // --- Data & Analytics ---
  excel: [
    { question: "Which function finds the largest value in a range?", options: ["SUM", "MAX", "LARGE", "COUNT"], correctIndex: 1 },
    { question: "What does VLOOKUP do?", options: ["Counts cells", "Searches a column and returns a value from the same row", "Creates charts", "Formats cells"], correctIndex: 1 },
    { question: "Which symbol locks a cell reference in a formula?", options: ["&", "#", "$", "@"], correctIndex: 2 },
    { question: "What is a pivot table used for?", options: ["Writing macros", "Summarising and analysing data", "Formatting text", "Creating images"], correctIndex: 1 },
    { question: "What does the CONCATENATE function do?", options: ["Splits text", "Joins text strings together", "Counts characters", "Finds duplicates"], correctIndex: 1 },
  ],
  sql: [
    { question: "Which SQL clause filters rows?", options: ["SELECT", "FROM", "WHERE", "ORDER BY"], correctIndex: 2 },
    { question: "What does `SELECT DISTINCT` do?", options: ["Selects all rows", "Removes duplicate values", "Orders results", "Limits results"], correctIndex: 1 },
    { question: "Which JOIN returns all rows from both tables?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], correctIndex: 3 },
    { question: "What does `GROUP BY` do?", options: ["Filters rows", "Sorts data", "Groups rows sharing a property", "Limits output"], correctIndex: 2 },
    { question: "Which function counts the number of rows?", options: ["SUM()", "COUNT()", "AVG()", "TOTAL()"], correctIndex: 1 },
  ],
  "power bi": [
    { question: "What is DAX in Power BI?", options: ["A chart type", "Data Analysis Expressions formula language", "A connector type", "A file format"], correctIndex: 1 },
    { question: "What is a slicer in Power BI?", options: ["A data source", "A visual filter control", "A calculated column", "A report page"], correctIndex: 1 },
    { question: "Which view is used to create relationships between tables?", options: ["Report view", "Data view", "Model view", "Dashboard view"], correctIndex: 2 },
    { question: "What file format does Power BI Desktop use?", options: [".xlsx", ".pbix", ".csv", ".pbi"], correctIndex: 1 },
    { question: "What is a measure in Power BI?", options: ["A table", "A dynamic calculation using DAX", "A column name", "A filter"], correctIndex: 1 },
  ],
  pandas: [
    { question: "Which method reads a CSV file in Pandas?", options: ["pd.open_csv()", "pd.read_csv()", "pd.load_csv()", "pd.import_csv()"], correctIndex: 1 },
    { question: "What does `df.head()` return?", options: ["Last 5 rows", "First 5 rows", "Column names", "Data types"], correctIndex: 1 },
    { question: "How do you select a column named 'age' from a DataFrame?", options: ["df.age", "df['age']", "Both A and B", "df.get_column('age')"], correctIndex: 2 },
    { question: "What does `df.describe()` provide?", options: ["Column names", "Summary statistics", "Missing values", "Data types"], correctIndex: 1 },
    { question: "Which method removes missing values?", options: ["df.dropna()", "df.fillna()", "df.removena()", "df.cleanna()"], correctIndex: 0 },
  ],
  "data analysis": [
    { question: "What is the first step in a data analysis process?", options: ["Visualisation", "Define the question", "Build a model", "Clean data"], correctIndex: 1 },
    { question: "What is a histogram used for?", options: ["Showing relationships", "Showing frequency distribution", "Showing trends over time", "Comparing categories"], correctIndex: 1 },
    { question: "What does 'data cleaning' involve?", options: ["Deleting all data", "Removing errors and inconsistencies", "Adding more data", "Creating charts"], correctIndex: 1 },
    { question: "What is correlation?", options: ["Causation", "A statistical relationship between variables", "Data cleaning", "A chart type"], correctIndex: 1 },
    { question: "Which chart best shows trends over time?", options: ["Pie chart", "Bar chart", "Line chart", "Scatter plot"], correctIndex: 2 },
  ],
  // --- Design ---
  "graphic design": [
    { question: "What does CMYK stand for?", options: ["Cyan Magenta Yellow Key", "Color Mode Yellow Kolor", "Creative Mode for Your Kit", "Cyan Mix Yellow Kit"], correctIndex: 0 },
    { question: "What is the rule of thirds?", options: ["Use only 3 colors", "Divide the canvas into a 3×3 grid", "Use 3 fonts max", "Work in groups of 3"], correctIndex: 1 },
    { question: "What is kerning?", options: ["Image resolution", "Space between individual letters", "A font style", "A color palette"], correctIndex: 1 },
    { question: "Which file format supports transparency?", options: ["JPG", "BMP", "PNG", "TIFF"], correctIndex: 2 },
    { question: "What is a vector graphic?", options: ["A pixel-based image", "A resolution-independent image using paths", "An animated image", "A 3D model"], correctIndex: 1 },
  ],
  canva: [
    { question: "What is Canva primarily used for?", options: ["Video editing", "Graphic design and visual content", "3D modeling", "Audio production"], correctIndex: 1 },
    { question: "What is a Canva template?", options: ["A blank canvas", "A pre-designed layout you can customise", "A paid feature only", "A file format"], correctIndex: 1 },
    { question: "Which Canva feature lets you maintain brand consistency?", options: ["Magic Resize", "Brand Kit", "Background Remover", "Animation"], correctIndex: 1 },
    { question: "What does Canva's Magic Resize do?", options: ["Improves image quality", "Adapts a design to different dimensions", "Removes backgrounds", "Adds animations"], correctIndex: 1 },
    { question: "Which format should you export for print in Canva?", options: ["PNG", "JPG", "PDF Print", "GIF"], correctIndex: 2 },
  ],
  figma: [
    { question: "What type of tool is Figma?", options: ["Spreadsheet tool", "UI/UX design tool", "Database manager", "Code editor"], correctIndex: 1 },
    { question: "What is a component in Figma?", options: ["A color swatch", "A reusable design element", "A page layout", "A plugin"], correctIndex: 1 },
    { question: "What is Auto Layout in Figma?", options: ["Automatic color selection", "A feature for responsive, flexible layouts", "A plugin", "A grid system only"], correctIndex: 1 },
    { question: "What are Figma Variants?", options: ["Different file versions", "Multiple states of a component", "Color themes", "Font options"], correctIndex: 1 },
    { question: "Which Figma feature allows real-time collaboration?", options: ["Offline mode", "Multiplayer editing", "Version history", "Export settings"], correctIndex: 1 },
  ],
  // --- Machine Learning / AI ---
  "machine learning": [
    { question: "What is supervised learning?", options: ["Learning without labels", "Learning from labelled data", "Reinforcement learning", "Unsupervised clustering"], correctIndex: 1 },
    { question: "What is overfitting?", options: ["Model performs well on new data", "Model memorises training data and fails on new data", "Model is too simple", "Model runs too fast"], correctIndex: 1 },
    { question: "Which algorithm is used for classification?", options: ["Linear Regression", "K-Means", "Decision Tree", "PCA"], correctIndex: 2 },
    { question: "What is a training set?", options: ["Data used to evaluate the model", "Data used to teach the model", "The final predictions", "A type of algorithm"], correctIndex: 1 },
    { question: "What does accuracy measure?", options: ["Speed of model", "Proportion of correct predictions", "Amount of data used", "Number of features"], correctIndex: 1 },
  ],
  // --- Communication & Soft Skills ---
  communication: [
    { question: "What is active listening?", options: ["Hearing without responding", "Fully concentrating and responding to the speaker", "Interrupting with questions", "Listening while multitasking"], correctIndex: 1 },
    { question: "What makes a professional email effective?", options: ["Using all caps", "Clear subject line, concise body, proper greeting", "Writing very long paragraphs", "Using informal slang"], correctIndex: 1 },
    { question: "What is non-verbal communication?", options: ["Writing emails", "Body language, gestures, facial expressions", "Speaking on the phone", "Texting"], correctIndex: 1 },
    { question: "What is the purpose of feedback?", options: ["To criticise someone", "To help improve performance", "To assign blame", "To end a conversation"], correctIndex: 1 },
    { question: "Which is a key element of public speaking?", options: ["Reading directly from notes", "Engaging the audience with eye contact", "Speaking as fast as possible", "Avoiding pauses"], correctIndex: 1 },
  ],
  "project management": [
    { question: "What does a Gantt chart show?", options: ["Budget allocation", "Project schedule and task timelines", "Team hierarchy", "Risk assessment"], correctIndex: 1 },
    { question: "What is the Agile methodology?", options: ["A rigid step-by-step process", "An iterative, flexible approach to project delivery", "A budgeting method", "A hiring process"], correctIndex: 1 },
    { question: "What is a project milestone?", options: ["A daily task", "A significant achievement or checkpoint", "A team meeting", "A budget item"], correctIndex: 1 },
    { question: "What does 'scope creep' mean?", options: ["Project finishing early", "Uncontrolled expansion of project scope", "Reducing project budget", "Hiring more staff"], correctIndex: 1 },
    { question: "What is a stakeholder?", options: ["Only the project manager", "Anyone with interest in or affected by the project", "Only the client", "The software used"], correctIndex: 1 },
  ],
  // --- Business ---
  marketing: [
    { question: "What are the 4 Ps of marketing?", options: ["Price, Product, Place, Promotion", "People, Process, Plan, Profit", "Price, Plan, Promotion, Public", "Product, Profit, Place, People"], correctIndex: 0 },
    { question: "What is a target audience?", options: ["Everyone in the world", "A specific group most likely to buy your product", "Your competitors", "Your employees"], correctIndex: 1 },
    { question: "What is SEO?", options: ["Social Enterprise Optimisation", "Search Engine Optimisation", "Sales and Earnings Overview", "Secure Email Operations"], correctIndex: 1 },
    { question: "What is content marketing?", options: ["Selling content", "Creating valuable content to attract customers", "Paid advertising only", "Email spam"], correctIndex: 1 },
    { question: "What is a conversion rate?", options: ["Website loading speed", "Percentage of visitors who take a desired action", "Social media followers", "Number of products"], correctIndex: 1 },
  ],
  leadership: [
    { question: "What is servant leadership?", options: ["Leading by force", "Leading by serving the team's needs", "Leading alone", "Avoiding decisions"], correctIndex: 1 },
    { question: "What is emotional intelligence in leadership?", options: ["Being emotional at work", "Understanding and managing emotions effectively", "Ignoring team feelings", "Avoiding conflict"], correctIndex: 1 },
    { question: "What is delegation?", options: ["Doing everything yourself", "Assigning tasks to team members", "Avoiding responsibility", "Micromanaging"], correctIndex: 1 },
    { question: "What makes a team effective?", options: ["One dominant member", "Clear goals, trust, and communication", "No disagreements ever", "Working independently"], correctIndex: 1 },
    { question: "What is a leadership style?", options: ["A fashion choice", "A consistent approach to directing and motivating", "A job title", "A company policy"], correctIndex: 1 },
  ],
  // --- Web Development ---
  html: [
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer ML"], correctIndex: 0 },
    { question: "Which tag creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], correctIndex: 1 },
    { question: "What is the correct tag for the largest heading?", options: ["<heading>", "<h6>", "<h1>", "<head>"], correctIndex: 2 },
    { question: "Which attribute specifies image source?", options: ["href", "src", "link", "source"], correctIndex: 1 },
    { question: "What does the <div> tag represent?", options: ["A paragraph", "A generic container/division", "A heading", "An image"], correctIndex: 1 },
  ],
  css: [
    { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Coded Style System"], correctIndex: 1 },
    { question: "Which property changes text color?", options: ["font-color", "text-color", "color", "foreground"], correctIndex: 2 },
    { question: "What is Flexbox used for?", options: ["Adding animations", "Creating flexible layouts", "Styling text", "Adding images"], correctIndex: 1 },
    { question: "What does `margin: auto` do on a block element?", options: ["Adds padding", "Centers it horizontally", "Removes borders", "Makes it full width"], correctIndex: 1 },
    { question: "Which unit is relative to the root font size?", options: ["px", "em", "rem", "%"], correctIndex: 2 },
  ],
  react: [
    { question: "What is a React component?", options: ["A CSS file", "A reusable piece of UI", "A database", "A server"], correctIndex: 1 },
    { question: "What hook manages state in functional components?", options: ["useEffect", "useState", "useRef", "useMemo"], correctIndex: 1 },
    { question: "What is JSX?", options: ["A database language", "A syntax extension that looks like HTML in JavaScript", "A CSS framework", "A testing library"], correctIndex: 1 },
    { question: "What does `useEffect` do?", options: ["Manages state", "Handles side effects", "Creates components", "Styles elements"], correctIndex: 1 },
    { question: "What are props in React?", options: ["CSS properties", "Data passed from parent to child components", "State variables", "Event handlers"], correctIndex: 1 },
  ],
  // --- Healthcare ---
  "public health": [
    { question: "What is epidemiology?", options: ["Study of skin diseases", "Study of disease distribution and determinants in populations", "A type of surgery", "Hospital management"], correctIndex: 1 },
    { question: "What is herd immunity?", options: ["Animal health", "When enough people are immune to protect the whole community", "A type of vaccine", "Hospital policy"], correctIndex: 1 },
    { question: "What does WHO stand for?", options: ["World Health Organization", "World Hospital Order", "Western Health Office", "World Healthcare Ops"], correctIndex: 0 },
    { question: "What is a pandemic?", options: ["A local outbreak", "A worldwide disease spread", "A seasonal flu", "A hospital term"], correctIndex: 1 },
    { question: "What is preventive healthcare?", options: ["Treating diseases after they occur", "Measures taken to prevent diseases before they happen", "Emergency care", "Surgery"], correctIndex: 1 },
  ],
  nursing: [
    { question: "What is patient assessment?", options: ["Billing process", "Systematic collection of patient data", "Room assignment", "Medication ordering"], correctIndex: 1 },
    { question: "What does vital signs include?", options: ["Only blood pressure", "Temperature, pulse, respiration, blood pressure", "Only temperature", "Weight and height"], correctIndex: 1 },
    { question: "What is triage?", options: ["A treatment method", "Prioritising patients based on severity", "A medication type", "A surgical tool"], correctIndex: 1 },
    { question: "What is patient advocacy?", options: ["Suing a hospital", "Acting in the patient's best interest", "Marketing for hospitals", "Administrative work"], correctIndex: 1 },
    { question: "What is hand hygiene critical for?", options: ["Appearance", "Preventing infection transmission", "Time management", "Patient comfort only"], correctIndex: 1 },
  ],
  // --- Education ---
  teaching: [
    { question: "What is differentiated instruction?", options: ["Teaching everyone the same way", "Tailoring teaching to individual needs", "Only lecturing", "Testing only"], correctIndex: 1 },
    { question: "What is formative assessment?", options: ["A final exam", "Ongoing assessment during learning", "A university test", "A grade report"], correctIndex: 1 },
    { question: "What is Bloom's Taxonomy?", options: ["A plant classification", "A framework for educational learning objectives", "A grading system", "A teaching licence"], correctIndex: 1 },
    { question: "What is scaffolding in education?", options: ["Building maintenance", "Providing support that is gradually removed", "A punishment method", "Classroom decoration"], correctIndex: 1 },
    { question: "What is inclusive education?", options: ["Only gifted students", "Education for all learners regardless of differences", "Private tutoring", "Online-only learning"], correctIndex: 1 },
  ],
  // --- Additional common skills ---
  "digital marketing": [
    { question: "What is PPC advertising?", options: ["Pay Per Click", "Post Per Comment", "Price Per Customer", "Plan Per Campaign"], correctIndex: 0 },
    { question: "What is a landing page?", options: ["A home page", "A standalone page designed for a specific campaign", "A contact page", "An error page"], correctIndex: 1 },
    { question: "What is email open rate?", options: ["Number of emails sent", "Percentage of recipients who opened the email", "Number of unsubscribes", "Email loading speed"], correctIndex: 1 },
    { question: "What is A/B testing?", options: ["Testing two versions to see which performs better", "Alphabetical sorting", "Automated testing", "App benchmarking"], correctIndex: 0 },
    { question: "What is bounce rate?", options: ["Email delivery failure", "Percentage of visitors who leave after one page", "Server downtime", "Page loading time"], correctIndex: 1 },
  ],
  writing: [
    { question: "What is the purpose of a thesis statement?", options: ["To end an essay", "To state the main argument or point", "To list references", "To introduce the author"], correctIndex: 1 },
    { question: "What is proofreading?", options: ["Writing a first draft", "Checking for errors in grammar, spelling, punctuation", "Brainstorming ideas", "Publishing content"], correctIndex: 1 },
    { question: "What makes writing 'concise'?", options: ["Using complex vocabulary", "Expressing ideas in few, clear words", "Writing very long sentences", "Using jargon"], correctIndex: 1 },
    { question: "What is tone in writing?", options: ["The font used", "The attitude or mood conveyed", "The word count", "The paragraph length"], correctIndex: 1 },
    { question: "What is plagiarism?", options: ["Original writing", "Using someone else's work without credit", "A writing style", "A font type"], correctIndex: 1 },
  ],
  "social media": [
    { question: "What is engagement rate?", options: ["Number of followers", "Interactions relative to reach or followers", "Posting frequency", "Account age"], correctIndex: 1 },
    { question: "What is a content calendar?", options: ["A holiday list", "A schedule for planning content publication", "A social media platform", "An analytics tool"], correctIndex: 1 },
    { question: "What does 'going viral' mean?", options: ["Getting a computer virus", "Content spreading rapidly across the internet", "Losing followers", "Posting daily"], correctIndex: 1 },
    { question: "What is influencer marketing?", options: ["Paid TV ads", "Partnering with individuals who have large audiences", "Email marketing", "Billboard advertising"], correctIndex: 1 },
    { question: "What are hashtags used for?", options: ["Decoration", "Categorising content and increasing discoverability", "Private messaging", "Account verification"], correctIndex: 1 },
  ],
  typescript: [
    { question: "What does TypeScript add to JavaScript?", options: ["Database support", "Static type checking", "CSS styling", "Server hosting"], correctIndex: 1 },
    { question: "What is an interface in TypeScript?", options: ["A CSS class", "A contract defining object structure", "A function", "A variable type"], correctIndex: 1 },
    { question: "What does the `any` type mean?", options: ["Only strings", "Accepts any value type", "Only numbers", "An error"], correctIndex: 1 },
    { question: "How do you define an optional property?", options: ["property!", "property?", "property*", "?property"], correctIndex: 1 },
    { question: "What is a union type?", options: ["A single type", "A type that can be one of several types (A | B)", "An array", "An object"], correctIndex: 1 },
  ],
  "data science": [
    { question: "What is the difference between structured and unstructured data?", options: ["No difference", "Structured is organised in tables; unstructured is not", "Unstructured is always better", "Structured means encrypted"], correctIndex: 1 },
    { question: "What is a hypothesis in data science?", options: ["A proven fact", "A testable assumption about data", "A visualisation", "A database"], correctIndex: 1 },
    { question: "What is feature engineering?", options: ["Building software features", "Creating new input variables from raw data", "UI design", "Server configuration"], correctIndex: 1 },
    { question: "What is EDA?", options: ["Error Detection Algorithm", "Exploratory Data Analysis", "Extended Database Access", "External Data API"], correctIndex: 1 },
    { question: "Which library is commonly used for data visualisation in Python?", options: ["NumPy", "Matplotlib", "Flask", "Django"], correctIndex: 1 },
  ],
  accounting: [
    { question: "What is the accounting equation?", options: ["Revenue - Expenses = Profit", "Assets = Liabilities + Equity", "Cash = Revenue", "Debt = Credit"], correctIndex: 1 },
    { question: "What is a balance sheet?", options: ["A bank statement", "A financial statement showing assets, liabilities, and equity", "A budget plan", "A tax form"], correctIndex: 1 },
    { question: "What does 'debit' mean in accounting?", options: ["Money leaving", "An entry on the left side of a ledger", "A type of card", "A loss"], correctIndex: 1 },
    { question: "What is depreciation?", options: ["Increase in value", "Decrease in asset value over time", "A tax benefit", "A type of investment"], correctIndex: 1 },
    { question: "What is an income statement?", options: ["A bank statement", "A report showing revenues and expenses over a period", "A tax document", "An invoice"], correctIndex: 1 },
  ],
  // --- UI/UX Design ---
  "ui/ux design": [
    { question: "What is the purpose of a wireframe?", options: ["Final design", "A low-fidelity blueprint of a page layout", "A color palette", "A font choice"], correctIndex: 1 },
    { question: "What is user persona?", options: ["A real user", "A fictional representation of target users", "A login system", "A design tool"], correctIndex: 1 },
    { question: "What does usability testing evaluate?", options: ["Code quality", "How easily users can accomplish tasks", "Server speed", "Color contrast only"], correctIndex: 1 },
    { question: "What is information architecture?", options: ["Building design", "Organizing and structuring content for usability", "A programming pattern", "Database design"], correctIndex: 1 },
    { question: "What is a design system?", options: ["A single page design", "A collection of reusable components and guidelines", "A prototyping tool", "A color generator"], correctIndex: 1 },
  ],
  "web development": [
    { question: "What is responsive design?", options: ["Fast loading", "Adapting layout to different screen sizes", "Server-side rendering", "Using animations"], correctIndex: 1 },
    { question: "What is an API?", options: ["A programming language", "An interface for software to communicate", "A database", "A CSS framework"], correctIndex: 1 },
    { question: "What is version control?", options: ["Tracking changes to code over time", "Website versioning for users", "A testing method", "A deployment tool"], correctIndex: 0 },
    { question: "What is the DOM?", options: ["A database", "Document Object Model — the page structure in memory", "A CSS property", "A JavaScript library"], correctIndex: 1 },
    { question: "What is HTTPS?", options: ["A programming language", "Secure HTTP protocol with encryption", "A file format", "A hosting service"], correctIndex: 1 },
  ],
  "software engineering": [
    { question: "What is the DRY principle?", options: ["Delete Repeated Yields", "Don't Repeat Yourself", "Data Recovery Yield", "Dynamic Resource Yielding"], correctIndex: 1 },
    { question: "What is unit testing?", options: ["Testing the full app", "Testing individual components in isolation", "User acceptance testing", "Performance testing"], correctIndex: 1 },
    { question: "What is a design pattern?", options: ["A UI layout", "A reusable solution to common software problems", "A testing framework", "A deployment strategy"], correctIndex: 1 },
    { question: "What is CI/CD?", options: ["Code Integration/Code Delivery", "Continuous Integration/Continuous Delivery", "Central Intelligence/Central Database", "Client Interface/Client Data"], correctIndex: 1 },
    { question: "What is refactoring?", options: ["Adding new features", "Restructuring code without changing behavior", "Deleting code", "Writing documentation"], correctIndex: 1 },
  ],
  cybersecurity: [
    { question: "What is phishing?", options: ["A type of fishing", "A social engineering attack using fake emails", "A firewall type", "A VPN protocol"], correctIndex: 1 },
    { question: "What does a firewall do?", options: ["Speeds up internet", "Monitors and filters network traffic", "Stores passwords", "Creates backups"], correctIndex: 1 },
    { question: "What is encryption?", options: ["Compressing files", "Converting data into a coded format", "Deleting data", "Backing up data"], correctIndex: 1 },
    { question: "What is two-factor authentication?", options: ["Using two passwords", "Verifying identity with two different methods", "Having two accounts", "Logging in twice"], correctIndex: 1 },
    { question: "What is a vulnerability?", options: ["A strong password", "A weakness that can be exploited", "An antivirus", "A backup system"], correctIndex: 1 },
  ],
  "cloud computing": [
    { question: "What is cloud computing?", options: ["Weather prediction", "Delivering computing services over the internet", "Local storage", "A programming language"], correctIndex: 1 },
    { question: "What is IaaS?", options: ["Internet as a Service", "Infrastructure as a Service", "Integration as a Service", "Intelligence as a Service"], correctIndex: 1 },
    { question: "What is serverless computing?", options: ["No servers exist", "Cloud provider manages server infrastructure", "Peer-to-peer only", "Local computing"], correctIndex: 1 },
    { question: "What is scalability?", options: ["Making things smaller", "Ability to handle growing workloads", "A security feature", "A programming language"], correctIndex: 1 },
    { question: "What is a CDN?", options: ["Central Data Network", "Content Delivery Network", "Cloud Database Node", "Coded Domain Name"], correctIndex: 1 },
  ],
};

// Fuzzy match a user skill to a key in the question bank
function matchSkillToKey(skill: string): string | null {
  const normalized = skill.toLowerCase().trim();

  // Exact match
  if (skillQuestionBank[normalized]) return normalized;

  // Partial match: check if skill contains or is contained in a key
  for (const key of Object.keys(skillQuestionBank)) {
    if (normalized.includes(key) || key.includes(normalized)) return key;
  }

  // Common aliases
  const aliases: Record<string, string> = {
    "js": "javascript",
    "ts": "typescript",
    "py": "python",
    "ml": "machine learning",
    "ai": "machine learning",
    "artificial intelligence": "machine learning",
    "pbi": "power bi",
    "powerbi": "power bi",
    "ms excel": "excel",
    "microsoft excel": "excel",
    "structured query language": "sql",
    "mysql": "sql",
    "postgresql": "sql",
    "postgres": "sql",
    "mongodb": "sql",
    "node": "javascript",
    "nodejs": "javascript",
    "node.js": "javascript",
    "react.js": "react",
    "reactjs": "react",
    "vue": "javascript",
    "angular": "javascript",
    "svelte": "javascript",
    "next.js": "react",
    "nextjs": "react",
    "tailwind": "css",
    "tailwindcss": "css",
    "bootstrap": "css",
    "sass": "css",
    "scss": "css",
    "photoshop": "graphic design",
    "illustrator": "graphic design",
    "adobe xd": "figma",
    "sketch": "figma",
    "ux": "figma",
    "ui": "figma",
    "ui/ux": "ui/ux design",
    "ux/ui": "ui/ux design",
    "user experience": "ui/ux design",
    "user interface": "ui/ux design",
    "content writing": "writing",
    "copywriting": "writing",
    "technical writing": "writing",
    "blog writing": "writing",
    "creative writing": "writing",
    "public speaking": "communication",
    "presentation": "communication",
    "teamwork": "communication",
    "collaboration": "communication",
    "interpersonal": "communication",
    "negotiation": "communication",
    "c++": "java",
    "c#": "java",
    "csharp": "java",
    "kotlin": "java",
    "swift": "java",
    "go": "java",
    "golang": "java",
    "rust": "java",
    "r": "data analysis",
    "statistics": "data analysis",
    "spss": "data analysis",
    "stata": "data analysis",
    "tableau": "power bi",
    "looker": "power bi",
    "data visualization": "power bi",
    "data visualisation": "power bi",
    "google analytics": "digital marketing",
    "seo": "digital marketing",
    "sem": "digital marketing",
    "google ads": "digital marketing",
    "facebook ads": "digital marketing",
    "meta ads": "digital marketing",
    "email marketing": "digital marketing",
    "content marketing": "marketing",
    "brand management": "marketing",
    "sales": "marketing",
    "bookkeeping": "accounting",
    "finance": "accounting",
    "financial analysis": "accounting",
    "budgeting": "accounting",
    "agile": "project management",
    "scrum": "project management",
    "jira": "project management",
    "trello": "project management",
    "asana": "project management",
    "product management": "project management",
    "git": "software engineering",
    "github": "software engineering",
    "version control": "software engineering",
    "docker": "software engineering",
    "devops": "software engineering",
    "aws": "cloud computing",
    "azure": "cloud computing",
    "gcp": "cloud computing",
    "networking": "cybersecurity",
    "information security": "cybersecurity",
    "ethical hacking": "cybersecurity",
    "penetration testing": "cybersecurity",
    "first aid": "nursing",
    "patient care": "nursing",
    "clinical": "nursing",
    "pharmacy": "nursing",
    "medical": "public health",
    "health": "public health",
    "epidemiology": "public health",
    "pedagogy": "teaching",
    "curriculum": "teaching",
    "lesson planning": "teaching",
    "classroom management": "teaching",
    "tutoring": "teaching",
    "mentoring": "teaching",
    "instagram": "social media",
    "tiktok": "social media",
    "twitter": "social media",
    "linkedin": "social media",
    "facebook": "social media",
    "social media marketing": "social media",
    "community management": "social media",
    "numpy": "pandas",
    "scipy": "pandas",
    "scikit-learn": "machine learning",
    "tensorflow": "machine learning",
    "pytorch": "machine learning",
    "keras": "machine learning",
    "deep learning": "machine learning",
    "nlp": "machine learning",
    "natural language processing": "machine learning",
    "computer vision": "machine learning",
    "frontend": "web development",
    "backend": "web development",
    "full stack": "web development",
    "fullstack": "web development",
  };

  if (aliases[normalized]) return aliases[normalized];

  // Try partial alias match
  for (const [alias, key] of Object.entries(aliases)) {
    if (normalized.includes(alias) || alias.includes(normalized)) return key;
  }

  return null;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Determine target question count based on skills count and level
function getTargetCount(skillsCount: number, level: string): number {
  let base: number;
  if (skillsCount <= 2) base = 10;
  else if (skillsCount === 3) base = 15;
  else base = 25;

  // Level multiplier
  if (level === "Expert / Senior") base = Math.min(30, Math.round(base * 1.3));
  else if (level === "Intermediate") base = Math.min(30, Math.round(base * 1.1));

  return Math.max(10, Math.min(30, base));
}

// Generate quiz questions from user's top skills AND specialty
export function generateSkillQuiz(
  skills: string[],
  specialty: string = "",
  level: string = "Beginner"
): QuizQuestion[] {
  // Collect all source keys (skills + specialty)
  const sourceKeys: string[] = [];
  const seenKeys = new Set<string>();

  // Add specialty as a source
  if (specialty) {
    const specialtyKey = matchSkillToKey(specialty);
    if (specialtyKey && !seenKeys.has(specialtyKey)) {
      sourceKeys.push(specialtyKey);
      seenKeys.add(specialtyKey);
    }
  }

  // Add each skill as a source
  for (const skill of skills) {
    const key = matchSkillToKey(skill);
    if (key && !seenKeys.has(key)) {
      sourceKeys.push(key);
      seenKeys.add(key);
    }
  }

  const totalSources = sourceKeys.length || 1;
  const target = getTargetCount(skills.length, level);
  const perSource = Math.max(3, Math.ceil(target / totalSources));

  const allQuestions: QuizQuestion[] = [];
  const usedQuestions = new Set<string>();

  // First pass: even distribution
  for (const key of sourceKeys) {
    const pool = shuffle(skillQuestionBank[key] || []);
    let added = 0;
    for (const q of pool) {
      if (!usedQuestions.has(q.question) && added < perSource) {
        allQuestions.push(q);
        usedQuestions.add(q.question);
        added++;
      }
    }
  }

  // Second pass: fill to target from all sources
  if (allQuestions.length < target) {
    for (const key of sourceKeys) {
      for (const q of shuffle(skillQuestionBank[key] || [])) {
        if (!usedQuestions.has(q.question) && allQuestions.length < target) {
          allQuestions.push(q);
          usedQuestions.add(q.question);
        }
      }
    }
  }

  // Fallback if nothing matched
  if (allQuestions.length === 0) {
    return shuffle(skillQuestionBank["communication"]).slice(0, 10);
  }

  return shuffle(allQuestions).slice(0, target);
}

export default skillQuestionBank;
