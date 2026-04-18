const projectData = [
  {
    id: 1,
    title: "Dog Breed Classifier",
    description:
      "Built a CNN-based image classification model to identify dog breeds using deep learning techniques.",
    subDescription: [
      "Developed a custom CNN model using Keras with multiple Conv2D, MaxPooling, and Dense layers for image classification.",
      "Preprocessed dataset by resizing images to 224x224, normalizing pixel values, and applying one-hot encoding for labels.",
      "Trained and validated model using train-test split, achieving high accuracy on multi-class breed classification.",
      "Visualized training performance using accuracy plots and evaluated predictions on unseen test images.",
    ],
    href: "https://github.com/Sadman-Rahman25/Dog-Breed-Classifier",
    logo: "",
    image: "/assets/projects/Dog_Breed.png",
    tags: [
      {
        id: 1,
        name: "Python",
        path: "/assets/logos/python.png",
      },
      {
        id: 2,
        name: "TensorFlow",
        path: "/assets/logos/tensorflow.png",
      },
    ],
  },
  {
    id: 2,
    title: "Customer Shopping Behavior Analysis",
    description:
      "Analyzed customer transaction data to uncover purchasing patterns, revenue trends, and customer segmentation insights.",
    subDescription: [
      "Processed and analyzed transaction dataset using Python and SQL to identify key sales trends and customer behavior patterns.",
      "Performed customer segmentation based on purchase frequency, spending, and product preferences.",
      "Generated KPIs such as total revenue, average order value, and top-performing product categories.",
      "Built interactive dashboard using Excel, Google Sheets, and Power BI for stakeholder insights and data-driven decision making.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/customer-analysis.png",
    tags: [
      {
        id: 1,
        name: "SQL",
        path: "/assets/logos/SQL.png",
      },
      {
        id: 2,
        name: "Python",
        path: "/assets/logos/python.png",
      },
      {
        id: 3,
        name: "Power BI",
        path: "/assets/logos/powerbi.png",
      },
      {
        id: 4,
        name: "Excel",
        path: "/assets/logos/excel.png",
      },
    ],
  },
  {
    id: 3,
    title: "RCM Data Analysis - Closed Encounters",
    description:
      "Analyzed discrepancies between EHR and database encounters to identify missing records and optimize revenue cycle processes.",
    subDescription: [
      "Performed data comparison using unique Encounter_ID (Patient, Date, Provider) to detect missing encounters between EHR and DB.",
      "Identified root causes such as invalid CPT codes, formatting inconsistencies, and data mismatches impacting data import.",
      "Calculated key metrics including missing rate, unique encounter counts, and CPT distribution using Google Sheets functions.",
      "Designed stakeholder-focused dashboard with insights on revenue leakage, reporting gaps, and process improvement recommendations.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/rcm-analysis.png",
    tags: [
      {
        id: 1,
        name: "Excel",
        path: "/assets/logos/excel.png",
      },
    ],
  },
  {
    id: 4,
    title: "Mini File System Builder (C)",
description: "Implemented a custom minimal file system in C with support for superblock, inodes, and directory structures.",
subDescription: [
  "Designed core file system structures including superblock, inode, and directory entry with strict size constraints :contentReference[oaicite:0]{index=0}.",
  "Implemented data integrity mechanisms using CRC32 checksums for superblock and inode validation.",
  "Developed file system builder to initialize root directory and manage disk image creation via CLI input :contentReference[oaicite:1]{index=1}.",
  "Handled low-level memory layout, block management, and file system metadata operations in a Unix-like environment.",
],
    href: "https://github.com/Sadman-Rahman25/MKFS_MINI_VSFS---Minimal-Virtual-Simple-File-System-Builder",
    logo: "",
    image: "/assets/projects/file-system.png",
    tags: [
      {
        id: 1,
        name: "C++",
        path: "/assets/logos/cplusplus.svg",
      },
    ],
  },
  {
    id: 5,
    title: "Movie Ticket Booking System (Database Design)",
description: "Designed a relational database system for a movie ticket booking platform using ER diagrams and SQL for efficient data management.",
subDescription: [
  "Created a comprehensive ER diagram modeling entities like users, movies, tickets, payments, showtimes, and locations.",
  "Established relationships between tables (User, Movie, Ticket, Payment, Reviews, Showtimes) with proper primary and foreign keys.",
  "Implemented normalized database schema to ensure data integrity, reduce redundancy, and support scalable operations.",
  "Developed SQL queries to manage bookings, payments, movie availability, and user interactions within the system.",
],
    href: "",
    logo: "",
    image: "/assets/projects/movie-booking-db.png",
    tags: [
      {
        id: 1,
        name: "SQL",
        path: "/assets/logos/SQL.png",
      },
    ],
  },
  {
    id: 6,
    title: "Quiz Game in Assembly",
description: "Developed an interactive console-based quiz game using x86 Assembly language with real-time user input and scoring system.",
subDescription: [
  "Implemented a 10-question quiz system with multiple-choice answers and dynamic scoring using DOS interrupts :contentReference[oaicite:0]{index=0}.",
  "Designed user interface with ASCII art, structured layout, and centered text display for enhanced user experience.",
  "Handled input processing, case conversion, and answer validation logic within Assembly constraints.",
  "Calculated and displayed final score using manual decimal conversion and low-level register operations.",
]
,
    href: "https://github.com/Sadman-Rahman25/GameX-Quiz-Engine-Assembly-Edition-",
    logo: "",
    image: "/assets/projects/quiz-game-assembly.png",
    tags: [
      {
        id: 1,
        name: "Assembly",
        path: "/assets/logos/assembly.png",
      },
    ],
  },
  {
    id: 7,
    title: "Smart Vehicle Accident Detection & SOS Alert System",
description: "Developed an IoT-based system that detects vehicle accidents in real time and automatically sends SOS alerts with GPS location to emergency contacts.",
subDescription: [
  "Integrated sensors (accelerometer, vibration, and sound) with Arduino to detect crashes, abnormal motion, and rollover conditions.",
  "Implemented false alarm prevention using a 15-second delay and manual override switch for driver confirmation.",
  "Utilized GPS module to capture real-time location and convert it into a Google Maps link for precise tracking.",
  "Enabled GSM-based communication (SIM800L) to send automated SMS alerts with accident details to emergency contacts.",
]

,
    href: "",
    logo: "",
    image: "/assets/projects/accident-detection.jpeg",
    tags: [
      {
        id: 1,
        name: "Arduino UNO",
        path: "/assets/logos/arduino.png",
      },
       {
        id: 2,
        name: "GPS Module",
        path: "/assets/logos/gps.png",
      },
       {
        id: 3,
        name: "GSM Module",
        path: "/assets/logos/gsm.png",
      },
       {
        id: 4,
        name: "ULTRASONIC Sensor",
        path: "/assets/logos/ultrasonic.png",
      },
       {
        id: 5,
        name: "SOUND Sensor",
        path: "/assets/logos/sound.png",
      },
       {
        id: 6,
        name: "GYRO Sensor",
        path: "/assets/logos/gyro.png",
      },
       {
        id: 7,
        name: "LCD Display",
        path: "/assets/logos/lcd.png",
      },

    ],
  },
  {
    id: 8,
    title: "Line Following Robot Without Microcontroller",
description: "Designed and implemented a hardware-based line following robot using IR sensors and motor driver circuits without a microcontroller.",
subDescription: [
  "Built dual IR sensor modules with LM358 comparator to detect line position and generate control signals.",
  "Integrated L293D motor driver to control two DC motors based on sensor input for autonomous movement.",
  "Designed complete circuit with voltage regulation (7805) and power management using 9V battery.",
  "Achieved real-time path correction using analog signal processing without any programmable controller.",
]
,
    href: "",
    logo: "",
    image: "/assets/projects/line-following-robot.jpg",
    tags: [
      {
        id: 1,
        name: "IC 7805",
        path: "/assets/logos/7805.png",
      },
      {
        id: 2,
        name: "IR sensor LM358",
        path: "/assets/logos/lm358.png",
      },
      {
        id: 3,
        name: "L293D motor driver",
        path: "/assets/logos/L293D.png",
      },
    ],
  },
  {
    id: 9,
    title: "Vending Machine Controller (Verilog)",
description: "Designed a finite state machine-based vending machine in Verilog supporting variable product pricing and dynamic cash handling.",
subDescription: [
  "Implemented FSM with multiple states to handle money insertion, purchase validation, and state transitions :contentReference[oaicite:0]{index=0}.",
  "Supported variable product values with inputs for different denominations (5, 10, 20 Tk) and dynamic total calculation.",
  "Developed logic for purchase confirmation and automatic cash return for excess or cancelled transactions.",
  "Validated design through simulation waveforms demonstrating correct behavior for different pricing scenarios.",
]
,
    href: "",
    logo: "",
    image: "/assets/projects/vending-machine-verilog.png",
    tags: [
      {
        id: 1,
        name: "Verilog",
        path: "/assets/logos/verilog.png",
      },
      {
        id: 2,
        name: "Quartus",
        path: "/assets/logos/quartus.png",
      },
    ],
  },
  {
    id: 10,
    title: "Dermotech – AI Skincare Recommendation System",
description: "Developed an AI-powered skincare platform providing personalized recommendations and dermatology insights tailored for South Asian users.",
subDescription: [
  "Pitch to build an AI-driven system using facial analysis and LLM integration to generate personalized skincare recommendations based on skin type, age, and preferences :contentReference[oaicite:0]{index=0}.",
  "Addressed regional challenges by focusing on South Asian skin types and affordability through tier-based product suggestions.",
  "Designed end-to-end pipeline including image capture, face detection, feature extraction, and decision-making workflow.",
  "Integrated business insights such as market analysis, user feedback, and ESG-focused sustainability considerations for real-world impact.",
]

,
    href: "",
    logo: "",
    image: "/assets/projects/dermotech-ai-skincare.png",
    tags: [
      {

      },
    ],
  },
  {
    id: 11,
    title: "Ukil Saheb – AI Legal Assistance Platform",
description: "Developed an AI-powered legal assistance platform providing affordable, accessible, and Bengali-language legal support to bridge the justice gap in Bangladesh.",
subDescription: [
  "Pitch to build a chatbot that simplifies complex legal terms into plain Bangla and provides step-by-step legal guidance for users.",
  "Implemented AI-driven case triage, document generation, and intelligent lawyer-client matching based on expertise and case type.",
  "Designed a scalable multi-platform system (mobile app, chat, IVR) to ensure accessibility across urban and rural populations.",
  "Integrated business model with micro-subscription, NGO partnerships, and legal consultations to ensure sustainability and impact.",
],
tagline: "ন্যায়বিচার সবার জন্য (Justice for Everyone)"
,
    href: "",
    logo: "",
    image: "/assets/projects/ukil-saheb-ai-legal-assistance-platform.png",
    tags: [
      {
        
      },
    ],
  },
  {
    id: 12,
    title: "AgriConnect – Smart Agricultural Supply Chain Platform",
description: "Developed a digital platform connecting farmers directly with consumers and retailers, reducing supply chain inefficiencies using mobile, IoT, and AI technologies.",
subDescription: [
  "Pitch to design a mobile-based marketplace enabling farmers to sell directly to consumers, eliminating middlemen and increasing farmer profit margins :contentReference[oaicite:0]{index=0}.",
  "Integrated IoT-enabled smart storage and logistics solutions to reduce post-harvest losses and improve food quality.",
  "Incorporated data-driven features such as real-time pricing, demand forecasting, and transparent supply chain tracking.",
  "Conducted business analysis including SWOT, PESTLE, and ROI to evaluate scalability, sustainability, and market impact.",
]
,
    href: "",
    logo: "",
    image: "/assets/projects/agriconnect-smart-agricultural-supply-chain-platform.png",
    tags: [
      {
        
      },
    ],
  },
];

export const projectSections = [
  {
    id: "machine-learning-data-analytics",
    title: "Machine Learning & Data Analytics",
    projects: projectData.filter((project) => [1, 2, 3].includes(project.id)),
  },
    {
    id: "software-development",
    title: "Software Development",
    projects: projectData.filter((project) => [4, 5].includes(project.id)),
  },
  {
    id: "games-and-interactive-systems",
    title: "Games & Interactive Systems",
    projects: projectData.filter((project) => [6].includes(project.id)),
  },
  {
    id: "hardware-and-embedded-systems",
    title: "Hardware & Embedded Systems",
    projects: projectData.filter((project) => [7, 8, 9].includes(project.id)),
  },
  {
    id: "business-and-innovation-projects",
    title: "Business & Innovation Projects",
    projects: projectData.filter((project) => [10, 11, 12].includes(project.id)),
  },
];

export const myProjects = projectData;

export const courseWorkItems = [
  {
  id: 1,
  title: "Data Structures and Algorithms",
  course: "CSE 220-221",
  term: "Fall 2023",
  type: "Coursework",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE221",
  frontSummary: "Built problem-solving depth through weekly algorithm drills, from linked-list mechanics to graph traversal strategies.",
  readMoreIntro: "This coursework focused on building strong algorithmic intuition. I practiced step-by-step dry runs, optimized solutions for time complexity, and compared multiple approaches before finalizing implementations.",
  details: [
    "Implemented linked lists, stacks, queues, trees, and graph traversals.",
    "Solved complexity-focused problems using sorting, recursion, and dynamic programming.",
  ],
},
{
  id: 2,
  title: "Circuit and Electronics",
  course: "CSE 250",
  term: "Summer 2023",
  type: "Project",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE250",
  frontSummary: "Worked on hands-on circuit tasks to connect theory with practical behavior of core electronic components.",
  readMoreIntro: "In this project-based course, I moved from textbook formulas to lab verification. The work emphasized measurement accuracy, component-level reasoning, and clear interpretation of circuit responses.",
  details: [
    "Analyzed electronic components including diodes, transistors, and amplifiers through circuit design.",
    "Performed circuit simulations and practical experiments to evaluate voltage, current, and signal behavior.",
  ],
},
{
  id: 3,
  title: "Electronics devices and Circuit",
  course: "CSE 251",
  term: "Summer 2024",
  type: "Project",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE251",
  frontSummary: "Designed mixed analog-digital setups and validated performance through simulation-backed experimentation.",
  readMoreIntro: "This course extended core electronics into deeper device-level behavior. I evaluated trade-offs in circuit design, tuned parameters, and matched simulated outcomes with practical observations.",
  details: [
    "Designed and analyzed analog and digital circuits using semiconductor devices and operational amplifiers.",
    "Conducted simulations and lab implementations to measure circuit performance and efficiency.",
  ],
},
{
  id: 4,
  title: "Operating Systems",
  course: "CSE 321",
  term: "Summer 2025",
  type: "Assignment",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE321",
  frontSummary: "Explored CPU scheduling behavior by implementing and comparing classic process management algorithms.",
  readMoreIntro: "The assignment emphasized operating system decision-making under constraints. I analyzed how different schedulers affect responsiveness, fairness, and throughput under varied workloads.",
  details: [
    "Developed FCFS and Round Robin scheduling simulations with waiting-time analysis.",
    "Compared fairness and throughput across different quantum configurations.",
  ],
},
{
  id: 5,
  title: "Computer Networks",
  course: "CSE 421",
  term: "Spring 2025",
  type: "Assignment",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE421",
  frontSummary: "Built networked communication features with socket programming and practical reliability handling.",
  readMoreIntro: "This work centered on real-time communication over TCP. Beyond message exchange, I handled connection instability, improved message flow, and structured the implementation for maintainability.",
  details: [
    "Built a TCP-based multi-client chat prototype with message broadcast support.",
    "Added structured logging and reconnection handling for unstable links.",
  ],
},
{
  id: 6,
  title: "Numerical Methods",
  course: "CSE 330",
  term: "Summer 2024",
  type: "Assignment",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE330",
  frontSummary: "Implemented computational math techniques to solve equations and approximate hard analytical results.",
  readMoreIntro: "The assignment focused on translating mathematical methods into robust code. I compared convergence behavior, estimated error bounds, and selected methods based on problem characteristics.",
  details: [
    "Implemented numerical techniques such as root finding, interpolation, and numerical integration.",
    "Applied computational methods to solve real-world mathematical problems with approximation analysis.",
  ],
},
{
  id: 7,
  title: "Compiler Design",
  course: "CSE 420",
  term: "Fall 2025",
  type: "Assignment",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE420",
  frontSummary: "Constructed core compiler phases from tokenization to parse handling and intermediate representation.",
  readMoreIntro: "This assignment was centered on language-processing pipeline design. I worked through lexical edge cases, grammar-driven parsing decisions, and structured symbol handling for correctness.",
  details: [
    "Implemented lexical analysis, syntax parsing, and symbol table management for a compiler.",
    "Developed parsing techniques and intermediate code generation using formal grammar rules.",
  ],
},
{
  id: 8,
  title: "Artificial Intelligence",
  course: "CSE 422",
  term: "Fall 2024",
  type: "Project",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE422",
  frontSummary: "Applied search and reasoning techniques to model intelligent decision-making in constrained environments.",
  readMoreIntro: "The project combined algorithmic intelligence with representation choices. I studied how search strategy, heuristics, and state modeling influence both performance and solution quality.",
  details: [
    "Implemented AI search algorithms such as BFS, DFS, and heuristic-based approaches.",
    "Applied knowledge representation and problem-solving techniques in intelligent systems.",
  ],
},
{
  id: 9,
  title: "Computer Graphics",
  course: "CSE 423",
  term: "Summer 2025",
  type: "Assignment",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CSE423",
  frontSummary: "Developed visual computing exercises using OpenGL.",
  readMoreIntro: "This assignment emphasized the graphics rendering workflow end-to-end. I implemented core primitives, transformation logic, and interactive behavior to produce responsive visual outputs.",
  details: [
    "Implemented graphics algorithms including line drawing, transformations, and rendering using OpenGL.",
    "Developed interactive visual applications with animation and user input handling.",
  ],
},
{
  id: 10,
  title: "For The Love of Food",
  course: "CST 301",
  term: "Fall 2025",
  type: "Assignment",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/CST301",
  frontSummary: "Investigated food as culture and system, linking daily consumption patterns with broader social structures.",
  readMoreIntro: "This coursework approached food from an interdisciplinary lens. I connected historical narratives, sustainability concerns, and policy-level questions to contemporary food behavior.",
  details: [
    "Explored cultural, historical, and social aspects of food and nutrition.",
    "Analyzed global food systems, sustainability, and dietary practices.",
  ],
},
{
  id: 11,
  title: "World Civilization and Culture",
  course: "HUM 101",
  term: "Summer 2025",
  type: "Assignment",
  href: "https://github.com/Sadman-Rahman25/Course-Work-Materials/tree/main/HUM101",
  frontSummary: "Reviewed civilizational milestones to understand how ideas, institutions, and cultures evolved over time.",
  readMoreIntro: "The assignment explored long historical arcs across multiple regions. I analyzed recurring cultural patterns, turning points, and how legacy systems continue shaping current societies.",
  details: [
    "Studied major world civilizations and their cultural, political, and social development.",
    "Analyzed historical trends and their influence on modern global society.",
  ],
},
];

export const mySocials = [
  {
    name: "WhatsApp",
    href: "https://wa.me/8801644853527",
    icon: "/assets/socials/whatsApp.svg",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1BBqu7dpkB/?mibextid=wwXIfr",
    icon: "/assets/socials/fb.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/sadman-rahman-198a88284?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/sadman_25?igsh=MTZ0bjBtNnBnbWt1eA==",
    icon: "/assets/socials/instagram.svg",
  },
];

export const experiences = [
  {
    title: "Software Developer",
    job: "Security & Defense Projects",
    date: "2021-2023",
    contents: [
      "Enhanced application security and developed new features, adhering to standards set by the Passive Defense Organization and National Cyberspace Center.",
      "Designed and implemented intuitive map interfaces using MapsUI, enhancing user experience and enabling seamless interactive map integration.",
      "Developed applications for industrial automation, leveraging C++ and the Fatek API for PLC communication.",
      "Enhanced responsiveness and usability of applications using Windows Forms and WPF frameworks.",
      "Executed XML to SVG conversions using X-DOM, ensuring dynamic and efficient data visualization.",
    ],
  },
];
export const reviews = [
  {
    name: "Brac University Leadership Development Forum",
    initials: "BL",
    username: "@Brac",
    body: "General Member",
    //img: "https://robohash.org/jack",
  },
  {
    name: "Brac University Art And Photography Club",
    initials: "BA",
    username: "@Brac",
    body: "General Member",
    //img: "https://robohash.org/jill",
  },
  {
    name: "ICT Olympiad",
    initials: "IO",
    username: "@Participant",
    body: " East West University",
    //img: "https://robohash.org/john",
  },
  {
    name: " Brain Battle",
    initials: "BB",
    username: "@Participant",
    body: "Augmetix",
    //img: "https://robohash.org/alice",
  },
  {
    name: "Future Makers",
    initials: "FM",
    username: "@Participant",
    body: "GrameenPhone",
    //img: "https://robohash.org/bob",
  },
  {
    name: "Over The Wall",
    initials: "OT",
    username: "@Participant",
    body: "Marico",
    //img: "https://robohash.org/charlie",
  },
  {
    name: "Hult Prize",
    initials: "HP",
    username: "@Participant",
    body: "Brac University",
    //img: "https://robohash.org/dave",
  },
  {
    name: "Excelarete",
    initials: "E",
    username: "@Participant",
    body: "Brac University FInance Club",
    //img: "https://robohash.org/eve",
  },
];
