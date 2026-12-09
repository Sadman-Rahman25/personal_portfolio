// Content for the portfolio. Facts follow the Academic CV (Dec 2026) and the public GitHub repos.
// Both views (research / industry) show everything; only order and emphasis change.

const tag = (id, name, path) => (path ? { id, name, path } : { id, name });

export const cvHrefByView = {
  research: "/Sadman_Rahman_CV.pdf",
  industry: "/Sadman_Rahman_CV_Industry.pdf",
};

export const projectData = [
  // ---------- LLMs, RAG & NLP ----------
  {
    id: 13,
    title: "GraphRAG for Literature Retrieval and Question Answering",
    description:
      "A GraphRAG system over 3,500 scientific papers that combines a Neo4j knowledge graph, dense vector retrieval and citation-grounded LLM answers.",
    subDescription: [
      "Built a knowledge graph of 3,500 papers, 16,976 authors, 157 methods, 47 datasets and 30,000+ relationships for multi-hop, entity-aware retrieval.",
      "Combined BGE embeddings, graph traversal and reciprocal rank fusion (RRF).",
      "Improved Recall@10 by 21.8% (0.601 → 0.732) and answer coverage from 0.304 to 0.438 over vector-only retrieval.",
    ],
    href: "https://github.com/Sadman-Rahman25/arxiv_graphrag",
    image: "/assets/projects/graphrag.jpg",
    tags: [
      tag(1, "Python", "/assets/logos/python.png"),
      tag(2, "Neo4j"),
      tag(3, "GraphRAG"),
      tag(4, "BGE"),
    ],
  },
  {
    id: 14,
    title: "Hybrid RAG for SEC 10-K Financial Question Answering",
    description:
      "A citation-grounded RAG system over SEC 10-K filings from Apple, Microsoft, NVIDIA, Tesla and Meta.",
    subDescription: [
      "Designed a hybrid retrieval pipeline (BGE-large embeddings, BM25, RRF) with Llama 3.3 70B for grounded answers.",
      "Indexed 3,172 filing chunks, supporting single-company, comparative and temporal questions.",
    ],
    href: "https://github.com/Sadman-Rahman25/financial-rag",
    liveHref: "https://huggingface.co/spaces/25Sad/financial-rag",
    image: "/assets/projects/financial-rag.jpg",
    tags: [
      tag(1, "Python", "/assets/logos/python.png"),
      tag(2, "LlamaIndex"),
      tag(3, "Qdrant"),
      tag(4, "BM25"),
    ],
  },
  {
    id: 15,
    title: "Agentic Research Analysis System",
    description:
      "A five-agent research system that breaks a question down and gathers evidence from the web, arXiv and GitHub.",
    subDescription: [
      "Built with LangGraph, Groq, Tavily and the arXiv API.",
      "Implemented source-grounded claim verification, reaching 90%+ grounded claims through an automated validation pipeline.",
    ],
    href: "https://github.com/Sadman-Rahman25/Agentic_Research_Analyst",
    image: "/assets/projects/agentic-research.jpg",
    tags: [
      tag(1, "Python", "/assets/logos/python.png"),
      tag(2, "LangGraph"),
      tag(3, "Groq"),
      tag(4, "Tavily"),
    ],
  },
  {
    id: 16,
    title: "Bangla PDF Summarizer",
    description:
      "A deployed Bengali document summariser for Unicode, scanned and handwritten files.",
    subDescription: [
      "Extracts text from PDFs with PyMuPDF and generates context-aware summaries with Google GenAI models.",
      "Designed the end-to-end pipeline: PDF parsing, Bangla text preprocessing, prompt engineering and Streamlit deployment.",
    ],
    href: "https://github.com/Sadman-Rahman25/Bangla-pdf-summarizer",
    liveHref: "https://bangla-pdf-summarizer-sadman25.streamlit.app/",
    image: "/assets/projects/bangla-pdf-summarizer.jpg",
    tags: [
      tag(1, "Python", "/assets/logos/python.png"),
      tag(2, "PyMuPDF"),
      tag(3, "Google GenAI"),
      tag(4, "Streamlit"),
    ],
  },
  // ---------- Computer Vision ----------
  {
    id: 17,
    title: "U-Net and Attention U-Net for Multi-Class Image Segmentation",
    description:
      "A pipeline combining U-Net and Attention U-Net for segmentation and classification on a multi-class pet dataset.",
    subDescription: [
      "Trained and compared U-Net and Attention U-Net architectures.",
      "Evaluated with mean IoU and the Dice coefficient.",
    ],
    href: "https://github.com/Sadman-Rahman25/U-Net-Attention-U-Net-for-Multi-Class-Pet-Image-Segmentation-and-Classification",
    image: "/assets/projects/unet-segmentation.jpg",
    tags: [
      tag(1, "Python", "/assets/logos/python.png"),
      tag(2, "Deep Learning"),
    ],
  },
  {
    id: 1,
    title: "Dog Breed Classifier",
    description:
      "A custom CNN that classifies dog breeds from images, reaching 95% accuracy.",
    subDescription: [
      "Built a custom CNN in Keras with Conv2D, MaxPooling and Dense layers.",
      "Preprocessed images (resized to 224×224, normalised) and one-hot encoded the labels; used augmentation and optimisation to improve accuracy.",
      "Tracked training with accuracy plots and checked predictions on unseen test images.",
    ],
    href: "https://github.com/Sadman-Rahman25/Dog-Breed-Classifier",
    image: "/assets/projects/Dog_Breed.png",
    tags: [
      tag(1, "Python", "/assets/logos/python.png"),
      tag(2, "TensorFlow", "/assets/logos/tensorflow.png"),
    ],
  },
  // ---------- Data Analytics ----------
  {
    id: 2,
    title: "Customer Shopping Behaviour Analysis",
    description:
      "Analysed customer transaction data to find purchasing patterns, revenue trends and customer segments.",
    subDescription: [
      "Processed and analysed the transaction dataset with Python and SQL to find sales trends and behaviour patterns.",
      "Segmented customers by purchase frequency, spending and product preferences.",
      "Calculated KPIs such as total revenue, average order value and top-performing categories.",
      "Built an interactive dashboard in Power BI, Excel and Google Sheets for stakeholders.",
    ],
    href: "https://github.com/Sadman-Rahman25/Customer-Shopping-Behavior-Analytics-SQL-Python-Power-BI",
    image: "/assets/projects/customer-analysis.png",
    tags: [
      tag(1, "SQL", "/assets/logos/SQL.png"),
      tag(2, "Python", "/assets/logos/python.png"),
      tag(3, "Power BI", "/assets/logos/powerbi.png"),
      tag(4, "Excel", "/assets/logos/excel.png"),
    ],
  },
  {
    id: 3,
    title: "RCM Data Analysis – Closed Encounters",
    description:
      "Investigated 6,614 healthcare encounters and found a 3.6% missing-record gap (239 closed encounters) linked to revenue leakage.",
    subDescription: [
      "Matched records on a unique encounter key (patient, date, provider) to find encounters missing between the EHR and the database.",
      "Used CPT-code analysis to find the reconciliation issues behind the gap, such as invalid codes, formatting inconsistencies and data mismatches that blocked imports.",
      "Calculated missing rate, unique encounter counts and CPT distribution with Google Sheets functions.",
      "Designed a stakeholder dashboard on revenue leakage, reporting gaps and process improvements.",
    ],
    href: "https://github.com/Sadman-Rahman25/RCM-Closed-Encounters-Analysis-EHR-Data-Reconciliation-Case-Study",
    image: "/assets/projects/rcm-analysis.png",
    tags: [
      tag(1, "Excel", "/assets/logos/excel.png"),
      tag(2, "Google Sheets"),
    ],
  },
  // ---------- Systems, Software & Hardware ----------
  {
    id: 4,
    title: "Mini File System Builder (C)",
    description:
      "A minimal virtual file system builder in C with a superblock, inodes and directory structures.",
    subDescription: [
      "Designed the core structures (superblock, inode, directory entry) under strict size constraints.",
      "Added CRC32 checksums to validate the superblock and inodes.",
      "Built a command-line tool that creates the disk image and initialises the root directory.",
      "Handled low-level memory layout, block management and file system metadata in a Unix-like environment.",
    ],
    href: "https://github.com/Sadman-Rahman25/MKFS_MINI_VSFS---Minimal-Virtual-Simple-File-System-Builder",
    image: "/assets/projects/file-system.png",
    tags: [tag(1, "C")],
  },
  {
    id: 5,
    title: "Movie Ticket Booking System (Database Design)",
    description:
      "A relational database design for a movie ticket booking platform, from ER diagram to SQL.",
    subDescription: [
      "Modelled users, movies, tickets, payments, showtimes, reviews and locations in an ER diagram.",
      "Defined relationships with primary and foreign keys.",
      "Normalised the schema to protect data integrity and reduce redundancy.",
      "Wrote SQL queries for bookings, payments, movie availability and user interactions.",
    ],
    href: "",
    image: "/assets/projects/movie-booking-db.png",
    tags: [tag(1, "SQL", "/assets/logos/SQL.png")],
  },
  {
    id: 6,
    title: "Quiz Game in Assembly",
    description:
      "A console quiz game in x86 Assembly with real-time input and scoring.",
    subDescription: [
      "Built a 10-question multiple-choice quiz with scoring, using DOS interrupts.",
      "Designed the interface with ASCII art and centred text.",
      "Handled input, case conversion and answer validation within Assembly's constraints.",
      "Displayed the final score through manual decimal conversion and register operations.",
    ],
    href: "https://github.com/Sadman-Rahman25/GameX-Quiz-Engine-Assembly-Edition-",
    image: "/assets/projects/quiz-game-assembly.png",
    tags: [tag(1, "Assembly", "/assets/logos/assembly.png")],
  },
  {
    id: 7,
    title: "Smart Vehicle Accident Detection & SOS Alert System",
    description:
      "An IoT system that detects vehicle accidents in real time and sends SOS alerts with GPS location to emergency contacts.",
    subDescription: [
      "Combined accelerometer, vibration and sound sensors with an Arduino to detect crashes, abnormal motion and rollovers.",
      "Prevented false alarms with a 15-second delay and a manual override switch for the driver.",
      "Used a GPS module to capture the location as a Google Maps link.",
      "Sent automatic SMS alerts with accident details through a SIM800L GSM module.",
    ],
    href: "",
    image: "/assets/projects/accident-detection.jpeg",
    tags: [
      tag(1, "Arduino UNO", "/assets/logos/arduino.png"),
      tag(2, "GPS Module", "/assets/logos/gps.png"),
      tag(3, "GSM Module", "/assets/logos/gsm.png"),
      tag(4, "Ultrasonic Sensor", "/assets/logos/ultrasonic.png"),
      tag(5, "Sound Sensor", "/assets/logos/sound.png"),
      tag(6, "Gyro Sensor", "/assets/logos/gyro.png"),
      tag(7, "LCD Display", "/assets/logos/lcd.png"),
    ],
  },
  {
    id: 8,
    title: "Line Following Robot Without a Microcontroller",
    description:
      "A hardware-only line following robot built from IR sensors and a motor driver, with no microcontroller.",
    subDescription: [
      "Built dual IR sensor modules with LM358 comparators to detect the line and generate control signals.",
      "Drove two DC motors through an L293D motor driver based on the sensor input.",
      "Designed the full circuit with 7805 voltage regulation and a 9V battery.",
      "Achieved real-time path correction with analogue signal processing alone.",
    ],
    href: "https://github.com/Sadman-Rahman25/Line-Following-Robot-Without-Microcontroller",
    image: "/assets/projects/line-following-robot.jpg",
    tags: [
      tag(1, "IC 7805", "/assets/logos/7805.png"),
      tag(2, "IR sensor LM358", "/assets/logos/lm358.png"),
      tag(3, "L293D motor driver", "/assets/logos/LD293D.png"),
    ],
  },
  {
    id: 9,
    title: "Vending Machine Controller (Verilog)",
    description:
      "A finite state machine vending machine in Verilog with variable product pricing and cash handling.",
    subDescription: [
      "Implemented an FSM for money insertion, purchase validation and state transitions.",
      "Supported 5, 10 and 20 Tk inputs with a running total.",
      "Added purchase confirmation and automatic change return for excess or cancelled transactions.",
      "Validated the design with simulation waveforms for different pricing scenarios.",
    ],
    href: "",
    image: "/assets/projects/vending-machine-verilog.png",
    tags: [
      tag(1, "Verilog", "/assets/logos/verilog.png"),
      tag(2, "Quartus", "/assets/logos/quartus.png"),
    ],
  },
  // ---------- Business & Innovation ----------
  {
    id: 10,
    title: "Dermotech – AI Skincare Recommendation System",
    description:
      "A pitch for an AI skincare platform giving personalised recommendations for South Asian users.",
    subDescription: [
      "Proposed a system that uses facial analysis and an LLM to recommend skincare by skin type, age and preferences.",
      "Focused on South Asian skin types and affordability through tiered product suggestions.",
      "Designed the pipeline: image capture, face detection, feature extraction and decision-making.",
      "Covered market analysis, user feedback and ESG considerations.",
    ],
    href: "",
    image: "/assets/projects/dermotech-ai-skincare.png",
    tags: [tag(1, "Computer Vision"), tag(2, "LLM"), tag(3, "Business case")],
  },
  {
    id: 11,
    title: "Ukil Saheb – AI Legal Assistance Platform",
    description:
      "A pitch for an affordable, Bengali-language AI legal assistant to help close the justice gap in Bangladesh.",
    subDescription: [
      "Proposed a chatbot that explains legal terms in plain Bangla and gives step-by-step guidance.",
      "Planned case triage, document generation and lawyer–client matching by expertise and case type.",
      "Designed for mobile app, chat and IVR so it reaches both urban and rural users.",
      "Built the business model around micro-subscriptions, NGO partnerships and paid consultations.",
    ],
    tagline: "ন্যায়বিচার সবার জন্য (Justice for Everyone)",
    href: "",
    image: "/assets/projects/ukil-saheb-ai-legal-assistance-platform.png",
    tags: [tag(1, "NLP"), tag(2, "Bangla"), tag(3, "Business case")],
  },
  {
    id: 12,
    title: "AgriConnect – Smart Agricultural Supply Chain Platform",
    description:
      "A pitch for a platform that connects farmers directly with consumers and retailers.",
    subDescription: [
      "Proposed a mobile marketplace that lets farmers sell directly and keep more of the margin.",
      "Included IoT-enabled storage and logistics to cut post-harvest losses.",
      "Added real-time pricing, demand forecasting and supply chain tracking.",
      "Evaluated it with SWOT, PESTLE and ROI analysis.",
    ],
    href: "",
    image: "/assets/projects/agriconnect-smart-agricultural-supply-chain-platform.png",
    tags: [tag(1, "IoT"), tag(2, "Marketplace"), tag(3, "Business case")],
  },
];

export const projectGroups = [
  { id: "llm-rag-nlp", title: "LLMs, RAG & NLP", projectIds: [13, 14, 15, 16] },
  { id: "computer-vision", title: "Computer Vision", projectIds: [17, 1] },
  { id: "data-analytics", title: "Data Analytics", projectIds: [2, 3] },
  { id: "systems-hardware", title: "Systems, Software & Hardware", projectIds: [4, 5, 6, 7, 8, 9] },
  { id: "business-innovation", title: "Business & Innovation Pitches", projectIds: [10, 11, 12] },
];

// Industry view leads with the four projects on the one-page industry CV, in its order.
export const featuredByView = {
  research: [],
  industry: [3, 14, 13, 15],
};

export const groupOrderByView = {
  research: ["llm-rag-nlp", "computer-vision", "data-analytics", "systems-hardware", "business-innovation"],
  industry: ["llm-rag-nlp", "data-analytics", "computer-vision", "systems-hardware", "business-innovation"],
};

export const sectionOrderByView = {
  research: ["home", "about", "research", "projects", "experience", "coursework", "extracurricular", "contact"],
  industry: ["home", "about", "experience", "projects", "research", "coursework", "extracurricular", "contact"],
};

export const heroCopyByView = {
  research: {
    lead: "ML & NLP Researcher",
    words: ["Bengali NLP", "LLM Fine-Tuning", "RAG Systems", "Livestock Vision"],
    trail: "CSE Graduate, BRAC University",
  },
  industry: {
    lead: "Computer Science Graduate",
    words: ["Data Analytics", "Generative AI", "RAG Systems", "Machine Learning"],
    trail: "BRAC BRIDGE Programme",
  },
};

export const aboutCopyByView = {
  research:
    "Computer Science and Engineering graduate from BRAC University (2026). My research is on natural language processing for Bengali, retrieval-augmented generation, and how fine-tuning methods change what language models forget. I co-authored a computer vision paper on cattle health monitoring in Computers and Electronics in Agriculture (2026), and I am now comparing catastrophic forgetting under SFT, DPO, GRPO and Evolution Strategies.",
  industry:
    "Computer Science graduate (BRAC University, 2026) with experience in data analytics, generative AI, retrieval-augmented generation (RAG) and machine learning, skilled in building AI-powered applications and turning complex data into actionable insights. I currently work in BRAC's BRIDGE Programme on automation and analytics for microinsurance.",
};

export const techStackByView = {
  research: [
    { title: "Languages", items: "Python, SQL, C++, JavaScript" },
    { title: "Machine Learning", items: "PyTorch, TensorFlow, Keras, Scikit-learn, Hugging Face Transformers" },
    { title: "LLMs & Retrieval", items: "SFT, DPO, GRPO, RAG, GraphRAG, LlamaIndex, LangGraph, Qdrant, Neo4j, BM25" },
    { title: "Data & Databases", items: "Pandas, SQL, MySQL, MongoDB, Power BI, Excel" },
    { title: "Tools", items: "Git, Kaggle, Google Colab, LaTeX, Streamlit, Google Apps Script" },
    { title: "Systems & Hardware", items: "OpenGL, LTspice, Quartus, Arduino" },
  ],
  industry: [
    { title: "Programming", items: "Python, JavaScript, C++, Assembly, SQL" },
    { title: "AI & ML", items: "PyTorch, TensorFlow, Keras, Scikit-learn, LlamaIndex, RAG, LLMs, NLP" },
    { title: "Web & Databases", items: "Flask, MERN Stack, MySQL, MongoDB" },
    { title: "Tools & Platforms", items: "Git, REST API, Power BI, Excel, Data Visualisation, Web Scraping" },
  ],
};

export const personalStatement = {
  paragraphs: [
    "My undergraduate thesis started with photographs of cows. With my co-authors, I built a computer vision system that recognises cattle diseases and grades their severity, identifies individual animals from several views and estimates body weight. We tested it on 215 cattle from 15 farms, and the work became a paper in Computers and Electronics in Agriculture. Training CNNs on that data taught me how much a model's results depend on the data it sees and on how you measure it.",
    "Classification gives one answer for a whole image. I wanted to know what the model was paying attention to, so I moved to segmentation. I built and compared U-Net and Attention U-Net, where the model must label every pixel and attention gates learn which regions matter. It was my first close look at attention: a model learning, by itself, what to focus on.",
    "That question followed me from images to text. A language model answering a question faces the same problem: out of everything it could read, which passages matter? Retrieval-augmented generation (RAG) answers it by fetching evidence first and answering from it. I built a GraphRAG system over 3,500 scientific papers that raised Recall@10 from 0.601 to 0.732 compared with vector-only retrieval, and a hybrid RAG system that answers questions about SEC 10-K filings with citations.",
    "Then the stakes became real. At BRAC, I am building an assistant that answers field officers' questions from the organisation's Bengali operations manuals. In one round of testing, it cited the right manual only once in seventeen answers. It looked like a retrieval failure. It wasn't: the test pointed to a manual ID that did not exist. Once that was fixed, the same system scored twelve out of twelve. Bengali has its own traps too. Some letters can be stored in two Unicode forms that look identical on screen, so text has to be normalised before a search will match it reliably.",
    "Retrieval brings knowledge in from outside a model; fine-tuning writes it into the model. In an independent study, I am measuring how much small language models forget under SFT, DPO, GRPO and Evolution Strategies fine-tuning, including whether they keep their Bengali.",
    "At each step I have asked the same question on a larger scale. In graduate study, I want to pursue it for low-resource languages like Bengali, where getting retrieval, grounding and evaluation right matters most to the people who rely on these systems.",
  ],
  closing:
    "Cows, pixels, paragraphs. The question is still the same: what should the model pay attention to, and can I trust what it finds?",
  directions: [
    "Retrieval and grounding for low-resource languages, starting with Bengali",
    "Evaluating RAG systems reliably: retrieval, grounding and citations",
    "Adding knowledge to language models without erasing what they already know",
  ],
};

export const researchInterests = [
  "NLP for low-resource languages (Bengali)",
  "Retrieval-augmented generation",
  "LLM fine-tuning and catastrophic forgetting",
  "Computer vision for agriculture and livestock",
  "Machine learning for social impact",
];

export const publications = [
  {
    id: 1,
    kind: "Journal article",
    title:
      "A Computer Vision Driven Ecosystem for Cattle Monitoring: Multi-Disease Classification with Severity Grading, Multi-View Individual Identification, and Weight Estimation",
    venue: "Computers and Electronics in Agriculture (Elsevier, Q1)",
    year: "2026",
    role: "Co-author",
    href: "https://www.sciencedirect.com/science/article/pii/S0168169926006459",
  },
  {
    id: 2,
    kind: "Manuscript in preparation",
    title:
      "Does Evolution Strategies Fine-Tuning Cause Catastrophic Forgetting? A Comparison with SFT, DPO, and GRPO in Small Language Models",
    venue: "Working title",
    year: "",
    role: "Author",
    href: "",
  },
];

export const researchProjects = [
  {
    id: 1,
    title: "Computer Vision for Precision Livestock Farming",
    status: "Published, 2026",
    role: "Co-author, Computers and Electronics in Agriculture (Elsevier)",
    points: [
      "Co-developed an RGB-based computer vision ecosystem combining hierarchical multi-disease classification with severity grading, multi-view cattle identification and body weight estimation.",
      "Contributed to dataset curation, CNN model development (EfficientNet-B1, ConvNeXt-Tiny, DenseNet121) and evaluation.",
      "Validated on a custom dataset of 215 cattle across 15 farms, with clinical severity annotations supervised by a District Livestock Officer.",
    ],
    metrics: [
      { label: "Disease accuracy", value: "89.96%" },
      { label: "Rank-1 identification", value: "96.40%" },
      { label: "Weight MAE", value: "35.10 kg" },
    ],
  },
  {
    id: 2,
    title: "Catastrophic Forgetting in LLM Fine-Tuning",
    status: "2026 – Present",
    role: "Independent research",
    points: [
      "Comparing how much general capability is lost under SFT, DPO, GRPO and Evolution Strategies (ES) fine-tuning of Qwen2.5-1.5B-Instruct and OLMo-2-1B-Instruct on GSM8K.",
      "Extending the analysis with pass@k evaluation, the shape of ES parameter updates and Bengali capability tests.",
    ],
    metrics: [],
  },
];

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
    name: "GitHub",
    href: "https://github.com/Sadman-Rahman25",
    icon: "/assets/socials/github.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sadman-rahman-198a88284",
    icon: "/assets/socials/linkedIn.svg",
  },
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
    name: "Instagram",
    href: "https://www.instagram.com/sadman_25?igsh=MTZ0bjBtNnBnbWt1eA==",
    icon: "/assets/socials/instagram.svg",
  },
];

export const experiences = [
  {
    title: "BRAC BRIDGE Programme",
    job: "Business Automation & Analytics Unit · Microinsurance, Microfinance Programme, BRAC, Dhaka",
    date: "Jul 2026 – Present",
    contentsByView: {
      // Order from the Academic CV
      research: [
        "Building a prototype RAG-based FAQ assistant that answers field officers' questions from BRAC's operations manuals.",
        "Analyse livestock insurance operational data to identify opportunities to increase growth.",
        "Contributed to client persona research, mapping client segments and setting the sample size for fieldwork.",
        "Building a prototype of the LSP Tracker app to scope its features, feasibility and future possibilities.",
        "Automated the manual generation of insurance forms and emails, reducing repetitive processing work.",
        "Conducted Training of Trainers (ToT); monitored and troubleshot Muzzle App onboarding in 777 branches.",
        "Prepare Business Requirement Documents (BRDs) for system integration with partner insurance companies.",
        "Collaborating with the Krishok Bondhu app team to identify improvements and new opportunities.",
      ],
      // Order from the one-page industry CV
      industry: [
        "Building a prototype RAG-based FAQ assistant that answers field officers' questions from BRAC's operations manuals.",
        "Building a prototype of the LSP Tracker app to scope its features, feasibility and future possibilities.",
        "Automated the manual generation of insurance forms and emails, reducing repetitive processing work.",
        "Analyse livestock insurance operational data to identify opportunities to increase growth.",
        "Conducted Training of Trainers (ToT); monitored and troubleshot Muzzle App onboarding in 777 branches.",
        "Prepare Business Requirement Documents (BRDs) for system integration with partner insurance companies.",
        "Contributed to client persona research, mapping client segments and setting the sample size for fieldwork.",
        "Collaborating with the Krishok Bondhu app team to identify improvements and new opportunities.",
      ],
    },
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
