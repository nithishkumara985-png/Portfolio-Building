export type ProjectCategory =
  | 'All'
  | 'AI / ML'
  | 'Web Development'
  | 'Data Science'
  | 'IoT'
  | 'Applications';

export interface ProjectMediaItem {
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption: string;
  fit?: 'cover' | 'contain';
}

export interface ProjectItem {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  primaryCategory: Exclude<ProjectCategory, 'All'>;
  accent: 'orange' | 'purple' | 'ink';
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  technologies: string[];
  features: string[];
  media?: ProjectMediaItem[];
  caseStudy: {
    introduction: string;
    problemStatement: string;
    proposedSolution: string;
    developmentProcess: string[];
    challengesFaced: string[];
    resultsAndLearnings: string[];
    visualNote: string;
  };
  rotationClass: string;
}

export interface TechGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accent: 'orange' | 'purple' | 'ink';
  items: {
    name: string;
    detail: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  code?: string;
  issuer: string;
  date: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  rollNo?: string;
  breakdown?: string;
  credits?: string;
}

export const PROFILE = {
  monogram: 'NK.',
  name: 'Nithish Kumar A.',
  identity: 'Artificial Intelligence and Machine Learning Undergraduate | Developer',
  shortIdentity: 'AI & ML Undergraduate · Developer',
  location: 'Bengaluru, India',
  email: 'nithishkumara985@gmail.com',
  phone: '6362455412',
  linkedin: 'https://linkedin.com/in/nithish-kumar-a-b86350384',
  github: 'https://github.com/nithishkumara985-png',
  portrait: '/assets/aistudio/self_f8c53b02.jpeg',
  education: {
    degree: 'Bachelor of Technology in Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    status: '3rd Semester (Ongoing)',
  },
  summary:
    'I am a motivated undergraduate pursuing a Bachelor of Technology in Artificial Intelligence and Machine Learning at REVA University. I am interested in software development, data science, machine learning and emerging technologies. I enjoy solving real-world problems through programming, developing practical applications and continuously expanding my technical knowledge. My goal is to transform innovative ideas into practical technology solutions.',
  personalStatement:
    'I believe technology becomes meaningful when ideas are transformed into solutions that solve real problems. I enjoy exploring new technologies, experimenting with applications and continuously improving my development skills.',
  learningFocus: [
    'Artificial intelligence and machine learning fundamentals',
    'Data structures, algorithms, and problem-solving in Python',
    'Full-stack web interfaces with React, TypeScript, and Supabase',
    'Practical IoT prototyping with ESP32 and sensors',
  ],
  technicalInterests: [
    'Software Development',
    'Data Science',
    'Machine Learning',
    'Emerging Technologies',
    'Embedded IoT Systems',
  ],
  personalInterests: [
    'Fitness',
    'Exploring new places',
    'Solving puzzles',
    'Learning new technologies',
  ],
};

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All',
  'AI / ML',
  'Web Development',
  'Data Science',
  'IoT',
  'Applications',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'resumma',
    index: '01',
    shortTitle: 'Resumma',
    title: 'Resumma — AI-Powered Research Paper Summarizer',
    tagline: 'Structured academic comprehension with page-referenced insights.',
    description:
      'An AI-powered research paper summarization platform that helps users skim, understand and reproduce academic research papers through structured summaries and insights.',
    categories: ['AI / ML', 'Web Development'],
    primaryCategory: 'AI / ML',
    accent: 'purple',
    featured: true,
    liveUrl: 'https://resumma-an-reseach-paper-summarizer.vercel.app/',
    technologies: ['AI Summarization', 'Web Application', 'Vercel Deployment'],
    features: [
      'Research paper summarization tailored for quick academic skimming',
      'Structured understanding of methodology, findings, and core concepts',
      'Page-referenced information to trace summaries back to source material',
      'Identification of missing or unreported details within papers',
      'Research comprehension support for reading and reproducing studies',
    ],
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-22_203653_96660d36.png',
        alt: 'Resumma landing page showing Every summary, footnoted headline with reading modes and verified excerpts',
        caption: 'Landing view — footnoted summaries with System, Vellum, and Reading Room themes.',
        fit: 'contain',
      },
      {
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-22_203738_0cbabacb.png',
        alt: 'Resumma workflow showing three steps and structured summary.json output with evidence and notReported fields',
        caption: 'How it works — Upload, Choose a depth, and Read with evidence (summary.json structure).',
        fit: 'contain',
      },
    ],
    caseStudy: {
      introduction:
        'Resumma is my featured AI and web project built to make dense academic research papers easier to skim, digest, and revisit without losing track of where each claim lives in the original document.',
      problemStatement:
        'Academic papers often span dozens of pages with tightly packed terminology and methodology. Readers trying to quickly evaluate relevance or reproduce findings struggle to extract structured takeaways and spot omitted details.',
      proposedSolution:
        'Resumma organizes research papers into structured summaries anchored with page references. It also highlights information that is missing or unreported in a paper so readers can evaluate completeness before diving deeper.',
      developmentProcess: [
        'Defined the key questions readers ask when skimming or reproducing a research paper.',
        'Structured the summary output around clear, scannable sections with page-level traceability.',
        'Focused the interface on readability and low visual clutter for focused study sessions.',
        'Deployed the web application to Vercel so it can be accessed and tested directly online.',
      ],
      challengesFaced: [
        'Balancing concise summarization with enough fidelity to remain useful for research comprehension.',
        'Ensuring page-referenced notes remain easy to verify against the original paper.',
        'Surfacing missing or unreported details clearly without overwhelming the reader.',
      ],
      resultsAndLearnings: [
        'Delivered a live, publicly accessible research summarization platform on Vercel.',
        'Learned how structured output formatting dramatically improves the usefulness of AI-assisted reading tools.',
        'Deepened my appreciation for transparency in AI tools by explicitly flagging unreported information.',
      ],
      visualNote:
        'Actual screenshots captured from the live Resumma deployment on Vercel. Switch between slides above to inspect both the landing experience and the structured summary workflow.',
    },
    rotationClass: '-rotate-1',
  },
  {
    id: 'taskflow',
    index: '02',
    shortTitle: 'TaskFlow',
    title: 'TaskFlow — Task Management Application',
    tagline: 'Daily planning, priority control, and personal productivity tracking.',
    description:
      'A task management application designed to organise daily activities, manage priorities and track productivity.',
    categories: ['Web Development', 'Applications'],
    primaryCategory: 'Web Development',
    accent: 'orange',
    technologies: ['React', 'TypeScript', 'Supabase'],
    features: [
      'Create, read, update and delete (CRUD) tasks',
      'User authentication for personal task spaces',
      'Task categorisation and priority management',
      'Due date tracking and task status management',
      'Productivity dashboard and analytics overview',
    ],
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/tf1_37c06b0c.png',
        alt: 'TaskFlow dashboard showing Total Tasks, Pending Tasks, Completed Tasks, Productivity, Daily Completion Progress, and Weekly Productivity',
        caption: 'TaskFlow dashboard — task counts, daily completion progress, weekly productivity, and quick add.',
        fit: 'contain',
      },
    ],
    caseStudy: {
      introduction:
        'TaskFlow is a structured web application built to bring clarity to daily planning, combining clean task workflows with authentication and progress tracking.',
      problemStatement:
        'Simple checklists quickly become cluttered when tasks carry different priorities, categories, and deadlines. Users need a clear workspace that separates urgent work from routine items.',
      proposedSolution:
        'TaskFlow pairs React and TypeScript on the frontend with Supabase for authentication and data persistence, organizing tasks by category, priority, due date, and status alongside a summary dashboard.',
      developmentProcess: [
        'Mapped out the core task lifecycle covering creation, editing, status updates, and removal.',
        'Integrated Supabase to handle user authentication and persistent task storage.',
        'Built reusable TypeScript components for categorized lists, priority selectors, and date controls.',
        'Added a dashboard and analytics view to summarize ongoing and completed work.',
      ],
      challengesFaced: [
        'Keeping task state synchronized smoothly between UI filters and persistent backend records.',
        'Designing authentication flows that stay simple and intuitive while protecting user data.',
        'Presenting task analytics clearly without crowding the primary task workspace.',
      ],
      resultsAndLearnings: [
        'Strengthened practical skills in React state management and strict TypeScript typing.',
        'Gained hands-on experience integrating Supabase authentication and database CRUD operations.',
        'Learned to structure applications around clear user flows before adding visual layers.',
      ],
      visualNote:
        'Actual screenshot from the TaskFlow web application showing the dashboard overview and completion tracking.',
    },
    rotationClass: 'rotate-1',
  },
  {
    id: 'iko',
    index: '03',
    shortTitle: 'IKO',
    title: 'IKO — Gamified Life Reminder App',
    tagline: 'Turning everyday habits and reminders into RPG-style quests.',
    description:
      'A gamified productivity application that transforms everyday tasks and habits into an RPG-style quest experience.',
    categories: ['Applications'],
    primaryCategory: 'Applications',
    accent: 'purple',
    technologies: ['Flutter', 'Dart'],
    features: [
      'Experience points (XP) and level progression',
      'Daily quests for recurring habits and tasks',
      'Streak tracking to encourage consistency',
      'Boss battles framed around larger goals',
      'Badges and an in-app rewards shop',
    ],
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/iko_1c269f56.jpeg',
        alt: 'IKO Flutter app onboarding screen showing Create Your Profile with Sign Up and Login tabs',
        caption: 'Mobile onboarding screen — Create Your Profile with Sign Up and Login flows.',
        fit: 'contain',
      },
      {
        type: 'image',
        src: '/assets/aistudio/iko_logo_1f6e3f70.jpeg',
        alt: 'IKO mobile application launcher icon built with Flutter',
        caption: 'Application launcher build icon for the Flutter mobile app.',
        fit: 'contain',
      },
    ],
    caseStudy: {
      introduction:
        'IKO reimagines routine reminders as a lightweight role-playing experience, using familiar game mechanics to make consistency more engaging.',
      problemStatement:
        'Traditional reminder apps often feel repetitive and easy to ignore, making it hard to sustain everyday habits over time.',
      proposedSolution:
        'Built with Flutter and Dart, IKO frames daily responsibilities as quests that award XP, build streaks, unlock badges, and progress toward boss battles and rewards.',
      developmentProcess: [
        'Outlined the core gamification loop linking completed tasks to XP, levels, and streak counts.',
        'Designed quest categories including daily quests and larger milestone boss battles.',
        'Built the mobile-friendly interface using Flutter widgets and Dart application logic.',
        'Added badges and a rewards shop concept to reinforce positive habit loops.',
      ],
      challengesFaced: [
        'Keeping game mechanics motivating without making simple reminders feel complicated.',
        'Organizing Flutter widget trees cleanly as progression screens and reward features grew.',
        'Balancing visual playfulness with clear readability for everyday tasks.',
      ],
      resultsAndLearnings: [
        'Gained practical experience building cross-platform mobile interfaces with Flutter and Dart.',
        'Explored how behavioral loops like streaks and milestones influence user engagement.',
        'Practiced designing cohesive feature sets around a clear product theme.',
      ],
      visualNote:
        'Actual captures from the IKO Flutter mobile app showing the profile onboarding screen and app build icon.',
    },
    rotationClass: '-rotate-2',
  },
  {
    id: 'smart-parking',
    index: '04',
    shortTitle: 'Smart Parking',
    title: 'Smart Parking — IoT Project',
    tagline: 'Sensor-driven vehicle detection and parking slot monitoring.',
    description:
      'An IoT-based smart parking solution designed to monitor parking-space availability and improve parking management.',
    categories: ['IoT'],
    primaryCategory: 'IoT',
    accent: 'ink',
    technologies: ['ESP32', 'HC-SR04 Ultrasonic Sensor', 'IoT Sensors'],
    features: [
      'Real-time vehicle presence detection using ultrasonic sensing',
      'Sensor-based monitoring of individual parking spaces',
      'ESP32 microcontroller integration for data handling',
      'Clear parking availability status monitoring',
    ],
    media: [
      {
        type: 'video',
        src: '/assets/aistudio/sps_6f598e9f.mp4',
        alt: 'Smart Parking System hardware demo video showing barrier gate servo and LCD slot counter updating in real time',
        caption: 'Working hardware prototype demo — entry/exit detection, servo barrier gate, and LCD slot count updates.',
        fit: 'contain',
      },
    ],
    caseStudy: {
      introduction:
        'Smart Parking is a hardware-meets-software IoT project focused on detecting whether a parking slot is occupied or available using affordable embedded components.',
      problemStatement:
        'Drivers often spend unnecessary time searching for open spaces in busy parking areas when slot availability is not clearly monitored.',
      proposedSolution:
        'Using an ESP32 microcontroller paired with HC-SR04 ultrasonic sensors, the system detects vehicle presence in monitored slots and reports parking status clearly.',
      developmentProcess: [
        'Selected the ESP32 microcontroller and HC-SR04 ultrasonic sensor for distance-based detection.',
        'Configured wiring and distance measurement logic to distinguish empty and occupied states.',
        'Integrated sensor readings with parking status monitoring logic on the ESP32.',
        'Tested detection reliability across varying positions and obstacle distances.',
      ],
      challengesFaced: [
        'Tuning ultrasonic distance thresholds to avoid false occupancy triggers.',
        'Managing reliable hardware wiring and stable power connections during prototyping.',
        'Translating raw physical distance readings into clean slot availability states.',
      ],
      resultsAndLearnings: [
        'Built hands-on confidence bridging physical sensors with microcontroller logic.',
        'Learned how ultrasonic sensing behaves in real environments and why calibration matters.',
        'Expanded my interest in combining embedded systems with software monitoring interfaces.',
      ],
      visualNote:
        'Actual recorded video demonstration of the working Smart Parking System prototype in action, showing the barrier gate servo and LCD slot counter updating live.',
    },
    rotationClass: 'rotate-1',
  },
  {
    id: 'ipl-booking',
    index: '05',
    shortTitle: 'IPL Tickets',
    title: 'IPL Ticket Booking Website',
    tagline: 'Match browsing and streamlined online ticket booking flows.',
    description:
      'A website developed for browsing IPL matches and managing ticket bookings through a user-friendly interface.',
    categories: ['Web Development'],
    primaryCategory: 'Web Development',
    accent: 'orange',
    technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Supabase'],
    features: [
      'Organized match listings for easy online browsing',
      'Ticket booking-related interactive workflows',
      'Clean, user-friendly interface built for quick navigation',
      'Supabase-backed web architecture',
    ],
    media: [
      {
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-22_210331_9c0df147.png',
        alt: 'IPL Ticket Booking Website showing upcoming IPL match listings for RCB vs CSK and MI vs KKR',
        caption: 'Upcoming IPL Matches — match cards with stadium, date, and booking triggers.',
        fit: 'contain',
      },
      {
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-22_210420_0c419df3.png',
        alt: 'IPL Ticket Booking Website showing Book Your Ticket form and booking details card',
        caption: 'Book Your Ticket — name, ticket count, stand/venue selection, and instant summary.',
        fit: 'contain',
      },
      {
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-22_210441_d8dc2884.png',
        alt: 'IPL Ticket Booking Website showing Booking History table with stored bookings',
        caption: 'Booking History — view persisted ticket reservations fetched in a table.',
        fit: 'contain',
      },
    ],
    caseStudy: {
      introduction:
        'The IPL Ticket Booking Website brings match discovery and ticket booking actions together in a straightforward, responsive web interface.',
      problemStatement:
        'Event browsing experiences can feel overwhelming when fixture details and booking controls are scattered or hard to scan on smaller screens.',
      proposedSolution:
        'Built with React, JavaScript, HTML, CSS, and Supabase, the platform presents clear match listings paired with an intuitive booking flow.',
      developmentProcess: [
        'Structured the match listing layout so teams, fixtures, and booking actions stay scannable.',
        'Developed interactive booking components using React and modern JavaScript.',
        'Styled the interface with clean HTML and CSS for clarity across devices.',
        'Connected the web application to Supabase for backend support.',
      ],
      challengesFaced: [
        'Keeping fixture details readable and well aligned across desktop and mobile viewports.',
        'Handling interactive booking selections cleanly without confusing multi-step flows.',
        'Maintaining visual energy suitable for sports events while keeping the interface uncluttered.',
      ],
      resultsAndLearnings: [
        'Improved fluency building multi-section web applications with React and JavaScript.',
        'Practiced connecting user-facing frontend flows with Supabase backend services.',
        'Learned the importance of clear visual hierarchy in list-heavy browsing interfaces.',
      ],
      visualNote:
        'Actual screenshots captured from the IPL Ticket Booking Website across match browsing, ticket booking, and booking history views.',
    },
    rotationClass: '-rotate-1',
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'core-cs',
    index: '01',
    title: 'Programming & Core CS',
    subtitle: 'Foundations for problem-solving, clean logic, and data handling.',
    accent: 'ink',
    items: [
      { name: 'Python', detail: 'Scripting, DSA & ML foundations' },
      { name: 'C', detail: 'Procedural programming & fundamentals' },
      { name: 'SQL (MySQL)', detail: 'Relational queries & schema basics' },
      { name: 'Data Structures & Algorithms', detail: 'Problem-solving & complexity' },
      { name: 'Object-Oriented Programming', detail: 'Modular software design' },
    ],
  },
  {
    id: 'web-dev',
    index: '02',
    title: 'Web Development',
    subtitle: 'Building responsive, interactive applications from interface to backend.',
    accent: 'orange',
    items: [
      { name: 'React', detail: 'Component-driven user interfaces' },
      { name: 'JavaScript ES6+', detail: 'Interactive web logic & state' },
      { name: 'HTML5', detail: 'Semantic, accessible document structure' },
      { name: 'CSS3', detail: 'Responsive layouts & visual systems' },
      { name: 'Vite', detail: 'Fast frontend build tooling' },
      { name: 'Supabase', detail: 'Database & authentication backend' },
      { name: 'Vercel', detail: 'Web deployment & hosting' },
    ],
  },
  {
    id: 'data-ml',
    index: '03',
    title: 'Data Science & Machine Learning',
    subtitle: 'Exploring datasets, statistical patterns, and visual storytelling.',
    accent: 'purple',
    items: [
      { name: 'NumPy', detail: 'Numerical arrays & computation' },
      { name: 'Pandas', detail: 'Data wrangling & tabular analysis' },
      { name: 'Scikit-Learn', detail: 'Classical machine learning workflows' },
      { name: 'Matplotlib', detail: 'Analytical plots & charts' },
      { name: 'Seaborn', detail: 'Statistical data visualization' },
    ],
  },
  {
    id: 'iot',
    index: '04',
    title: 'IoT & Embedded Systems',
    subtitle: 'Connecting microcontrollers and physical sensors to practical monitoring.',
    accent: 'ink',
    items: [
      { name: 'ESP32', detail: 'Wi-Fi enabled microcontroller' },
      { name: 'HC-SR04 Ultrasonic Sensor', detail: 'Distance & presence detection' },
      { name: 'Turbidity Sensor', detail: 'Water clarity sensing' },
      { name: '5V Relay', detail: 'Controlled switching circuits' },
      { name: 'Blynk IoT', detail: 'IoT monitoring dashboards' },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-dsa',
    title: 'Programming, Data Structures and Algorithms using Python',
    issuer: 'NPTEL / SWAYAM · IIT Madras',
    date: 'Jul–Sep 2026',
    detail: '8-week Elite online certification funded by the MoE, Govt. of India. Score: 61/100.',
    image: '/assets/aistudio/NPTL_80393fb5.jpeg',
    imageAlt:
      'Official NPTEL Online Certification awarded to Nithish Kumar A for Programming, Data Structures and Algorithms using Python with a consolidated score of 61%',
    rollNo: 'NPTL26CS109S252205485',
    breakdown: 'Online Assignments 25/25 · Proctored Exam 36/75 · 1,352 certified',
    credits: '3 credits recommended',
  },
  {
    id: 'ibm-da',
    title: 'Data Analysis with Python',
    code: 'DA0101EN',
    issuer: 'IBM SkillsBuild',
    date: 'May 2026',
    detail: 'Completed coursework covering data analysis workflows using Python.',
  },
  {
    id: 'ibm-dv',
    title: 'Data Visualization with Python',
    code: 'DV0101EN',
    issuer: 'IBM SkillsBuild',
    date: 'May 2026',
    detail: 'Completed coursework focused on building clear visual insights with Python.',
  },
  {
    id: 'ibm-py',
    title: 'Python 101 for Data Science',
    code: 'PY0101EN',
    issuer: 'IBM SkillsBuild / Cognitive Class',
    date: 'May 2026',
    detail: 'Foundational Python programming tailored for data science applications.',
  },
  {
    id: 'wadhwani-ignite',
    title: 'Ignite India 5.0',
    issuer: 'Wadhwani Foundation',
    date: 'January 2026',
    detail: '42-hour structured program completed in January 2026.',
  },
];

export const LEADERSHIP_STORY = {
  quote:
    'Motivated friends who were hesitant about blood donation by explaining its importance and encouraging their participation in a blood donation initiative.',
  highlights: [
    {
      label: 'Leadership',
      text: 'Stepped forward to guide hesitant peers toward taking part in a meaningful community cause.',
    },
    {
      label: 'Communication',
      text: 'Explained the real-world importance of blood donation clearly and empathetically.',
    },
    {
      label: 'Initiative',
      text: 'Turned personal conviction into encouragement that moved friends from hesitation to action.',
    },
    {
      label: 'Social Responsibility',
      text: 'Contributed to a blood donation initiative focused on helping others beyond the classroom.',
    },
  ],
};

export const BEYOND_CODE_ITEMS = [
  {
    id: 'fitness',
    title: 'Fitness',
    caption: 'Staying disciplined, focused, and energized away from the screen.',
    rotation: '-rotate-2',
    theme: 'orange' as const,
  },
  {
    id: 'places',
    title: 'Exploring new places',
    caption: 'Finding fresh perspectives and ideas through travel and curiosity.',
    rotation: 'rotate-1',
    theme: 'ink' as const,
  },
  {
    id: 'puzzles',
    title: 'Solving puzzles',
    caption: 'Enjoying pattern recognition and logic challenges in everyday life.',
    rotation: '-rotate-1',
    theme: 'purple' as const,
  },
  {
    id: 'learning',
    title: 'Learning new tech',
    caption: 'Experimenting with emerging tools, frameworks, and practical builds.',
    rotation: 'rotate-2',
    theme: 'ink' as const,
  },
];
