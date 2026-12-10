// All portfolio content lives here. Every project claim below has been checked
// against its GitHub repository, so keep it that way when editing.

export const profile = {
  name: 'Prathamesh Shende',
  role: 'Software Developer',
  tagline: 'Java Full Stack | Python',
  rotatingRoles: ['Java Full Stack Developer', 'Backend Developer', 'Spring Boot Developer', 'Python Developer', 'Software Engineer'],
  heroHeadline: 'I build REST APIs, full-stack web apps and AI-powered tools.',
  intro:
    "I'm Prathamesh Shende, a 2026 Computer Science graduate who builds backend and full-stack applications with Java, Spring Boot, React.js and MySQL, and AI-powered semantic search tools with Python, FastAPI and FAISS.",
  email: 'prathmeshshende28@gmail.com',
  phone: '+91 8010923301',
  phoneHref: '+918010923301',
  whatsapp: '918010923301',
  location: 'Pune, Maharashtra, India',
  linkedin: 'https://www.linkedin.com/in/prathamesh-shende',
  linkedinLabel: 'linkedin.com/in/prathamesh-shende',
  github: 'https://github.com/Mr-PrathameshShende',
  githubLabel: 'github.com/Mr-PrathameshShende',
  resumeUrl: '/Prathamesh_Shende_Resume.pdf',
  resumeFileName: 'Prathamesh_Shende_Resume.pdf',
  portfolioTitle: 'Prathamesh Shende | Software Developer | Java Full Stack & Python',
  portfolioDescription:
    'Prathamesh Shende is a 2026 Computer Science graduate building REST APIs and full-stack apps with Java, Spring Boot, React.js and MySQL, and AI-powered semantic search tools with Python, FastAPI and FAISS.',
};

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

// value: number animates as a counter; suffix is appended after the number.
export const quickStats = [
  { value: 8, suffix: '', label: 'Projects on GitHub' },
  { value: 72, suffix: '', label: 'Automated API Tests Written' },
  { value: 2, suffix: '', label: 'Internships Completed' },
  { value: 2026, suffix: '', label: 'B.E. CSE Graduate', plain: true },
];

export const aboutBlurb =
  'I am a 2026 B.E. Computer Science & Engineering graduate from JDIET, Yavatmal. I build backend and full-stack applications: REST APIs with Java and Spring Boot, frontends with React.js, and data layers with MySQL and Spring Data JPA. I have also built an AI-powered legal assistant that uses SBERT embeddings and FAISS vector search, and an API test automation framework with 72 automated test cases.';

export const aboutMore = [
  'I completed a Java Full Stack Development internship at Kiran Academy, Pune, and a Cyber Security & Ethical Hacking internship at Threat Prism (1Stop.ai), where I worked through OWASP Top 10 web application risks.',
  'I like understanding how systems work end to end, from the database schema to the API contract to the screen a user sees, and I write tests to prove my code does what I say it does.',
  'I am looking for an entry-level Software Developer, Full Stack, Backend or IT role where I can contribute from day one and keep learning from experienced engineers.',
];

export const educationTimeline = [
  {
    title: 'B.E. in Computer Science & Engineering',
    institute: 'Jawaharlal Darda Institute of Engineering & Technology, Yavatmal',
    university: 'Sant Gadge Baba Amravati University',
    period: 'Aug 2022 – Jun 2026',
    detail: 'CGPA: 7.77 / 10 · No active backlogs',
  },
  {
    title: 'HSC (12th), Maharashtra State Board',
    institute: 'Amolakchand Mahavidyalaya, Yavatmal',
    period: '2022',
    detail: 'Percentage: 68.50%',
  },
  {
    title: 'SSC (10th), Maharashtra State Board',
    institute: 'Jajoo English Medium School, Yavatmal',
    period: '2020',
    detail: 'Percentage: 89.60%',
  },
];

// Each skill lists the projects (by id) where it is actually used, so the
// Skills page can show proof for every skill.
export const skillDetails = [
  { name: 'Java', category: 'Languages', description: 'Main language for backend services, test automation and desktop apps.' },
  { name: 'Python', category: 'Languages', description: 'AI/semantic search backend, security tools and automation scripts.' },
  { name: 'SQL', category: 'Languages', description: 'Queries, joins and relational data modelling.' },
  { name: 'JavaScript', category: 'Languages', description: 'Client-side logic for React and plain HTML/CSS/JS frontends.' },
  { name: 'Spring Boot', category: 'Backend', description: 'Layered REST APIs with controllers, services and repositories.' },
  { name: 'Spring Data JPA', category: 'Backend', description: 'Entity mapping, repositories and relationships with Hibernate.' },
  { name: 'Spring Security', category: 'Backend', description: 'Security configuration and BCrypt password hashing.' },
  { name: 'REST APIs', category: 'Backend', description: 'CRUD endpoints, DTOs, validation and global exception handling.' },
  { name: 'FastAPI', category: 'Backend', description: 'Python REST endpoints for chat, auth and semantic search.' },
  { name: 'JWT Authentication', category: 'Backend', description: 'Token-based register/login flow for protected API routes.' },
  { name: 'React.js', category: 'Frontend', description: 'Component-based UIs with React Router, Context and Axios.' },
  { name: 'HTML & CSS', category: 'Frontend', description: 'Semantic, responsive layouts.' },
  { name: 'MySQL', category: 'Database', description: 'Relational schemas for web and desktop applications.' },
  { name: 'PostgreSQL', category: 'Database', description: 'User and chat data via SQLAlchemy in a FastAPI backend.' },
  { name: 'H2 Database', category: 'Database', description: 'In-memory database for local demos and integration tests.' },
  { name: 'SBERT Embeddings', category: 'AI/ML', description: 'Sentence embeddings for meaning-based search over legal text.' },
  { name: 'FAISS Vector Search', category: 'AI/ML', description: 'Vector index that returns the Top-3 most relevant chunks.' },
  { name: 'JUnit & Mockito', category: 'Testing', description: 'Unit and integration tests, including MockMvc for controllers.' },
  { name: 'REST Assured & TestNG', category: 'Testing', description: 'API test automation with schema and header validation.' },
  { name: 'Postman', category: 'Testing', description: 'API collections and environments for manual and scripted checks.' },
  { name: 'Maven', category: 'Tools', description: 'Build and dependency management for Java projects.' },
  { name: 'Git & GitHub', category: 'Tools', description: 'Version control and hosting for all my projects.' },
  { name: 'Linux', category: 'Tools', description: 'Terminal-based development and security tooling.', proof: 'Used day to day for development and during my security internship.' },
  { name: 'OWASP Top 10', category: 'Security', description: 'Common web risks such as SQL Injection, XSS and broken authentication.', proof: 'Applied during my Cyber Security & Ethical Hacking internship at Threat Prism (1Stop.ai).' },
  { name: 'Nmap & Recon', category: 'Security', description: 'Port scanning and information gathering for security assessments.' },
];

// Maps a skill to the technologies used in projects, so the Skills page can link them.
export const skillToTech = {
  Java: ['Java'],
  Python: ['Python'],
  SQL: ['MySQL', 'PostgreSQL', 'H2'],
  JavaScript: ['React.js', 'JavaScript'],
  'Spring Boot': ['Spring Boot'],
  'Spring Data JPA': ['Spring Data JPA'],
  'Spring Security': ['Spring Security'],
  'REST APIs': ['REST API', 'Spring Boot', 'FastAPI', 'REST Assured'],
  FastAPI: ['FastAPI'],
  'JWT Authentication': ['JWT'],
  'React.js': ['React.js'],
  'HTML & CSS': ['React.js', 'JavaScript'],
  MySQL: ['MySQL'],
  PostgreSQL: ['PostgreSQL'],
  'H2 Database': ['H2'],
  'SBERT Embeddings': ['SBERT'],
  'FAISS Vector Search': ['FAISS'],
  'JUnit & Mockito': ['JUnit 5', 'MockMvc'],
  'REST Assured & TestNG': ['REST Assured', 'TestNG'],
  Postman: ['Postman'],
  Maven: ['Maven'],
  'Git & GitHub': ['Java', 'Python'],
  Linux: [],
  'OWASP Top 10': [],
  'Nmap & Recon': ['Nmap', 'ipinfo API'],
};

export const experience = [
  {
    company: 'Kiran Academy',
    role: 'Java Full Stack Development Intern',
    location: 'Pune, Maharashtra',
    period: 'Apr 2026 – Sep 2026',
    tech: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'MVC'],
    details: [
      'Built backend application modules in Java and Spring Boot following MVC architecture with a MySQL database.',
      'Developed and integrated RESTful APIs implementing CRUD operations, request validation and database persistence.',
      'Applied OOP principles to write maintainable, reusable code and debugged issues across the full application stack.',
    ],
  },
  {
    company: 'Threat Prism (1Stop.ai)',
    role: 'Cyber Security & Ethical Hacking Intern',
    location: 'Remote',
    period: 'Aug 2024 – Sep 2024',
    tech: ['OWASP Top 10', 'Web App Security', 'Secure Coding'],
    details: [
      'Performed security assessments on 5+ web application scenarios and identified common vulnerabilities.',
      'Analysed applications against OWASP Top 10 risks (SQL Injection, XSS, Broken Authentication) and their mitigations.',
      'Documented findings and secure coding recommendations for multiple case studies.',
    ],
  },
];

export const projects = [
  {
    id: 'ecommerce-app',
    title: 'E-Commerce Full Stack Application',
    image: '/projects/ecommerce-app.svg',
    technologies: ['Java', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 'React.js', 'MySQL', 'H2', 'JUnit 5'],
    description:
      'A full-stack shop with a React storefront and a Spring Boot REST API: product catalog, cart, checkout, order history and an admin dashboard.',
    problem: 'An online store needs a responsive storefront for customers and reliable back-office tools for managing products, stock and orders.',
    solution:
      'Built a layered Spring Boot API (controllers, services, Spring Data JPA repositories, DTOs) consumed by a React frontend through Axios, with shared cart and user state in React Context.',
    overview: 'Customer and admin flows for a small e-commerce store, built end to end.',
    keyFeatures: [
      'Product catalog with product details, client-side search and sorting.',
      'Cart with quantity updates and totals, and checkout with a shipping address.',
      'Order history with status display, and admin order-status management.',
      'Admin dashboard to create, update and delete products and view inventory.',
      'User registration, login and profile APIs with BCrypt password hashing.',
      'Jakarta validation, custom exceptions and global exception handling.',
      'Unit tests with JUnit 5 and Mockito; H2 by default with optional MySQL.',
    ],
    architecture: ['React + React Router', 'Axios', 'REST Controllers', 'Service Layer', 'Spring Data JPA', 'H2 / MySQL'],
    whatILearned: ['Full-stack integration', 'Layered Spring Boot architecture', 'DTO-based API design', 'React Context state', 'Password hashing with BCrypt'],
    github: 'https://github.com/Mr-PrathameshShende/E-Commerce-Full-Stack-Application',
    categories: ['Java', 'Full Stack', 'Backend'],
    featured: true,
  },
  {
    id: 'legal-assistant',
    title: 'AI-Powered Personalized Legal Assistant',
    image: '/projects/legal-assistant.svg',
    technologies: ['Python', 'FastAPI', 'SBERT', 'FAISS', 'PostgreSQL', 'JWT', 'JavaScript'],
    description:
      'A legal question-answering assistant that finds the most relevant legal information for a user’s question using SBERT embeddings and FAISS vector search.',
    problem: 'People struggle to find which law applies to their situation; keyword search misses questions that are phrased differently from the legal text.',
    solution:
      'Indexed a curated dataset of 140 legal entries with SBERT embeddings in FAISS, so questions are matched by meaning. Answers are assembled from the Top-3 matches with a detected issue, risk level, confidence score and source links.',
    overview: 'Semantic search over legal knowledge, served through a FastAPI backend with a web frontend.',
    keyFeatures: [
      '140 curated legal entries across 6+ categories (Criminal, Tenancy, Employment, Consumer, Cyber, Family law).',
      'SBERT sentence embeddings with a FAISS vector index returning the Top-3 relevant chunks.',
      'Legal query validation and automatic category and issue detection.',
      'Structured answers with a risk level, confidence score and source links.',
      'Role-based guidance notes tailored to the user’s role.',
      'JWT-based registration and login; user data stored in PostgreSQL via SQLAlchemy.',
    ],
    architecture: ['User Question', 'Query Validation', 'SBERT Embedding', 'FAISS Search (Top-3)', 'Issue & Risk Detection', 'Answer + Confidence + Sources'],
    whatILearned: ['Semantic search with embeddings', 'Vector indexing with FAISS', 'FastAPI backend design', 'JWT authentication', 'Structuring explainable answers'],
    github: 'https://github.com/Mr-PrathameshShende/AI_powered_Legal_Assistance-',
    categories: ['AI', 'Python', 'Backend'],
    featured: true,
  },
  {
    id: 'api-testing-framework',
    title: 'API Testing & Automation Framework',
    image: '/projects/api-testing-framework.svg',
    technologies: ['Java', 'REST Assured', 'TestNG', 'Maven', 'Jackson', 'ExtentReports', 'Postman'],
    description:
      'A Java REST API automation framework with 72 automated test cases that validate a mock e-commerce API through functional, negative, boundary and regression tests.',
    problem:
      'Manually testing REST APIs is slow and error-prone, and it is hard to repeatedly check status codes, headers, JSON schemas and edge cases after every change.',
    solution:
      'Built a TestNG + REST Assured framework with an embedded, stateful mock e-commerce server, reusable API clients, JSON schema validation and ExtentReports HTML reports.',
    overview: 'Repeatable, automated validation of User and Product API workflows.',
    keyFeatures: [
      '72 automated test cases covering User and Product API workflows.',
      'CRUD, negative, boundary and edge-case scenarios, plus end-to-end lifecycle workflows.',
      'Validation of HTTP status codes, headers and JSON schemas.',
      'Embedded mock e-commerce API server for repeatable local runs.',
      'ExtentReports HTML reports and a Postman collection for manual checks.',
      'One-click Windows batch scripts to run the server and the test suite.',
    ],
    architecture: ['TestNG Suite', 'REST Assured Clients', 'Embedded Mock Server', 'Jackson DTOs', 'Schema & Response Validators', 'ExtentReports'],
    whatILearned: ['API test automation', 'Negative and boundary test design', 'JSON schema validation', 'Mock server design', 'Test reporting'],
    github: 'https://github.com/Mr-PrathameshShende/API-Testing-Automation-Framework',
    categories: ['Java', 'Testing'],
    featured: true,
  },
  {
    id: 'employee-management-api',
    title: 'Employee Management API',
    image: '/projects/employee-management-api.svg',
    technologies: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'H2', 'ModelMapper', 'MockMvc', 'Maven'],
    description:
      'A Spring Boot REST API for managing employees and departments, with search, validation, DTO mapping and integration tests.',
    problem: 'Employee records spread across spreadsheets become inconsistent and hard to search by department, status or role.',
    solution:
      'Built a layered REST API with a one-to-many Department → Employee model, validated DTOs mapped with ModelMapper, and consistent error responses from a global exception handler.',
    overview: 'A clean, layered backend service for employee and department data.',
    keyFeatures: [
      'CRUD endpoints for employees and departments.',
      'One-to-many Department → Employee relationship with JPA/Hibernate.',
      'Search employees by department, status, designation, name and email.',
      'Jakarta Bean Validation with DTOs mapped using ModelMapper.',
      'Custom exceptions and a global exception handler for clear error responses.',
      'Sample data seeding, and integration tests with MockMvc and H2.',
    ],
    architecture: ['Client / Postman', 'Controller Layer', 'DTO & Validation', 'Service Layer', 'JPA Repositories', 'MySQL'],
    whatILearned: ['REST API design', 'DTO pattern and ModelMapper', 'JPA relationships', 'Global exception handling', 'Integration testing with MockMvc'],
    github: 'https://github.com/Mr-PrathameshShende/Employee-Management-Api',
    categories: ['Java', 'Backend'],
  },
  {
    id: 'travel-system',
    title: 'Travel and Tourism Management System',
    image: '/projects/travel-system.svg',
    technologies: ['Java', 'Swing', 'JDBC', 'MySQL'],
    description:
      'A Java Swing desktop application for managing customers, travel packages, hotel bookings and payments, backed by a MySQL database.',
    problem: 'A travel agency needs one place to manage customers, package and hotel bookings, and booking history.',
    solution:
      'Built 20+ Swing screens connected to MySQL through JDBC, covering login, customer management, package and hotel booking, and booking views.',
    overview: 'A desktop booking system for a travel agency.',
    keyFeatures: [
      'Sign up, login and forgot-password flows.',
      'Add, view, update and delete customer details.',
      'Book Gold, Silver and Bronze travel packages.',
      'Browse hotels, book a hotel and view booked hotels.',
      'Destination gallery, payment screen and ticket view.',
      'MySQL tables for accounts, customers, hotels and bookings, accessed via JDBC.',
    ],
    architecture: ['Swing UI Screens', 'Event Handlers', 'JDBC Connection', 'SQL Queries', 'MySQL Database'],
    whatILearned: ['Java desktop development with Swing', 'JDBC database access', 'Relational schema design', 'CRUD workflows'],
    github: 'https://github.com/Mr-PrathameshShende/Travel-and-Toursim-Management-System',
    categories: ['Java', 'Database'],
  },
  {
    id: 'port-scanner',
    title: 'Port Scanner',
    image: '/projects/port-scanner.svg',
    technologies: ['Python', 'Nmap', 'argparse', 'requests'],
    description:
      'A command-line TCP port scanner that checks if a host is reachable and then reports the state of each requested port using Nmap.',
    problem: 'During a security check you need a quick way to see which ports on a host are open.',
    solution:
      'Wrapped Nmap’s TCP scan in a small Python CLI: pass a host and a comma-separated list of ports, and it prints each port’s state.',
    overview: 'A lightweight network reconnaissance tool built for learning.',
    keyFeatures: [
      'Takes a host (IP or domain) and a comma-separated port list from the command line.',
      'Checks host reachability with an HTTP request before scanning.',
      'Runs Nmap TCP scans through the python-nmap library.',
      'Prints a clear open/closed state for each port.',
    ],
    architecture: ['CLI Arguments', 'Reachability Check', 'Nmap TCP Scan', 'Port State Report'],
    whatILearned: ['Network scanning basics', 'Using Nmap from Python', 'Building CLI tools with argparse'],
    github: 'https://github.com/Mr-PrathameshShende/Port_Scanner',
    categories: ['Security', 'Python'],
  },
  {
    id: 'info-gathering-tool',
    title: 'Info Gathering Tool',
    image: '/projects/info-gathering-tool.svg',
    technologies: ['Python', 'requests', 'socket', 'ipinfo API'],
    description:
      'A command-line reconnaissance tool that fetches a website’s HTTP headers, resolves its IP address and looks up the server’s location and organisation.',
    problem: 'The first step of a security assessment is collecting basic facts about a target domain, which is repetitive to do by hand.',
    solution:
      'Automated the first recon steps in one script: HTTP headers with requests, DNS resolution with socket, and geolocation from the ipinfo.io API.',
    overview: 'A quick footprinting utility for ethical hacking practice.',
    keyFeatures: [
      'Fetches and prints the HTTP response headers of a domain.',
      'Resolves the domain name to its IP address.',
      'Looks up city, region, country and coordinates of the server.',
      'Shows the organisation that owns the IP address.',
    ],
    architecture: ['Domain Input', 'HTTP Headers', 'DNS → IP', 'ipinfo.io Lookup', 'Console Report'],
    whatILearned: ['Reconnaissance basics', 'HTTP headers', 'DNS resolution', 'Working with JSON APIs'],
    github: 'https://github.com/Mr-PrathameshShende/Info_Gathering_Tool',
    categories: ['Security', 'Python'],
  },
  {
    id: 'jarvis-virtual-assistant',
    title: 'Jarvis – Virtual Assistant',
    image: '/projects/jarvis-virtual-assistant.svg',
    technologies: ['Python', 'SpeechRecognition', 'pyttsx3', 'OpenAI API', 'Streamlit', 'Wikipedia API'],
    description:
      'A voice-controlled desktop assistant with a Streamlit interface that answers questions, opens apps, reads the news and manages notes and reminders.',
    problem: 'Small everyday tasks like opening apps, checking the news or noting something down interrupt focus.',
    solution:
      'Combined speech-to-text, text-to-speech, the OpenAI and Wikipedia APIs, and OS automation behind simple voice commands, with the conversation shown in a Streamlit UI.',
    overview: 'A hands-free personal assistant for the desktop.',
    keyFeatures: [
      'Voice commands with ambient-noise adjustment and spoken replies.',
      'Answers questions using the OpenAI API and Wikipedia search.',
      'Opens installed applications and controls volume and brightness.',
      'Reads news headlines, tells the time and date, and tells jokes.',
      'Creates and reads notes, and schedules task reminders.',
      'Streamlit interface showing the conversation history.',
    ],
    architecture: ['Microphone', 'Speech-to-Text', 'Command Parser', 'APIs / OS Actions', 'Text-to-Speech + Streamlit UI'],
    whatILearned: ['Speech recognition pipelines', 'Third-party API integration', 'Desktop automation', 'Building quick UIs with Streamlit'],
    github: 'https://github.com/Mr-PrathameshShende/Jarvis',
    categories: ['AI', 'Python'],
  },
];

export const projectFilters = ['All', 'Java', 'Full Stack', 'Backend', 'Testing', 'AI', 'Python', 'Security', 'Database'];

export const learningStages = {
  foundation: ['Java & OOP', 'Data Structures', 'SQL & DBMS', 'Operating Systems', 'Computer Networks'],
  building: ['Spring Boot REST APIs', 'Spring Data JPA', 'React.js frontends', 'API test automation', 'Semantic search with FAISS'],
  exploring: ['Docker & cloud deployment', 'LLM-powered applications', 'System design basics', 'Modern UI interactions'],
};

export const valueCards = [
  { title: 'Backend First', description: 'Layered Spring Boot APIs with DTOs, validation and proper error handling.' },
  { title: 'Full-Stack Delivery', description: 'From MySQL schema to REST API to React screen, end to end.' },
  { title: 'Tested Code', description: '72 automated API tests, plus JUnit, Mockito and MockMvc tests in my projects.' },
  { title: 'AI Curiosity', description: 'Semantic search with SBERT and FAISS, and assistants built on public AI APIs.' },
  { title: 'Security Awareness', description: 'OWASP Top 10, password hashing and JWT authentication in practice.' },
  { title: 'Fast Learner', description: 'Picked up Java full stack, Python AI tooling and security in parallel.' },
];

export const faqItems = [
  {
    question: 'Are you open to full-time roles?',
    answer: 'Yes. I am looking for entry-level Software Developer, Full Stack, Backend or IT roles, on-site in Pune or remote.',
  },
  {
    question: 'What is your main tech stack?',
    answer: 'Java, Spring Boot, Spring Data JPA and MySQL on the backend, React.js on the frontend, and Python with FastAPI for AI-powered tools.',
  },
  {
    question: 'Can you build and test REST APIs?',
    answer: 'Yes. I have built REST APIs with Spring Boot and FastAPI, and written a REST Assured + TestNG framework with 72 automated API tests.',
  },
  {
    question: 'Have you worked with AI?',
    answer: 'Yes. My legal assistant uses SBERT embeddings and a FAISS vector index to match questions by meaning, and my Jarvis assistant uses the OpenAI API.',
  },
  {
    question: 'When can you join?',
    answer: 'I graduated in June 2026 with no backlogs and can join immediately.',
  },
];

export const terminalCommands = ['help', 'about', 'skills', 'projects', 'experience', 'education', 'contact', 'resume', 'clear'];
