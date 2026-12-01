/**
 * ============================================================================
 * ELSA ANGGRAINI PORTFOLIO - CENTRALIZED EDITABLE DATA FILE
 * ============================================================================
 * HOW TO EDIT THIS PORTFOLIO:
 * - To ADD an item (project, certificate, experience, skill): copy an existing
 *   { ... } block inside the matching array and paste it at the top or bottom.
 * - To REMOVE an item: delete its { ... } block (including its trailing comma).
 * - To EDIT text, dates, tags, or links: update the quoted string values.
 *
 * All HTML pages (index, about, projects, education, experience, certificates,
 * contacts) read directly from window.PORTFOLIO_DATA below.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  /* ------------------------------------------------------------------------
     1. PERSONAL PROFILE & HERO CONTENT
     ------------------------------------------------------------------------ */
  profile: {
    fullName: "Elsa Anggraini",
    initials: "EA",
    greeting: "Hi, I'm Elsa",
    headline: "Tech, Analytics & Mobile Development",
    subHeadline: "Informatics Student at UBSI · GPA 3.59",
    heroSummary:
      "Bridging the gap between clean software development, data pipeline engineering, and solving real-world problems through data-driven software and reliable system management.",
    location: "Kebon Jeruk, Jakarta Barat, Indonesia",
    email: "anggrainie713@gmail.com",
    githubUrl: "https://github.com/elsanggraini",
    githubHandle: "github.com/elsanggraini",
    linkedinUrl: "https://www.linkedin.com/in/elsa-anggraini-262b84322",
    linkedinHandle: "linkedin.com/in/elsa-anggraini-262b84322",
    portfolioUrl: "https://elsanggraini.github.io/elsa-web-portofolio/",
    /**
     * Put your CV PDF path here (e.g. "assets/CV_Elsa_Anggraini.pdf").
     * When left empty (""), clicking "Download CV" opens a clean printable
     * interactive Resume Preview modal so visitors never hit a dead link.
     */
    cvUrl: "",
    availabilityNote:
      "Actively seeking internship opportunities in Data Science, Backend Engineering, or Mobile Development. Open to technical collaborations.",
    highlights: [
      "Informatics Final-Year Student at Universitas Bina Sarana Informatika (UBSI)",
      "GPA 3.59 / 4.00 with strong system modeling (UML, ERD, LRS, SDLC)",
      "Published Researcher in JUTEI Vol. 10 No. 1 (DOAJ / SINTA 4, April 2026)",
      "Multidisciplinary focus across Software & Mobile Dev, Data Analytics & IT Ops"
    ]
  },

  /* ------------------------------------------------------------------------
     2. HERO METRIC COUNTERS (4 Cards below Hero)
     ------------------------------------------------------------------------ */
  stats: [
    { value: "14", label: "Projects" },
    { value: "3.59", label: "Current GPA" },
    { value: "1", label: "Research Published" },
    { value: "3", label: "Years IT Experience" }
  ],

  /* ------------------------------------------------------------------------
     3. ABOUT ME BIO & MULTIDISCIPLINARY PILLARS
     ------------------------------------------------------------------------ */
  about: {
    eyebrow: "About Me",
    title: "Who am I?",
    paragraphs: [
      "I am an Informatics student at Universitas Bina Sarana Informatika (UBSI) with 3 years of hands-on experience in the IT field, specializing in Data & Tech Analytics, Software & Mobile Development, System Analysis, and IT Operations.",
      "Experienced in leveraging Python, PySpark, Flutter, SQL, and MongoDB to build functional cross-platform applications, engineer ETL pipelines, and drive data-informed solutions—grounded in structured system modeling (UML, ERD, LRS, SDLC) and UI/UX design in Figma.",
      "Proven track record of active contribution to both local and global technical communities through software refactoring, women-in-tech collaboration, and strategic public relations."
    ],
    pillars: [
      {
        title: "Software & Mobile Dev",
        detail: "Flutter, Dart, Laravel, Java OOP, REST API integration, and clean maintainable architecture."
      },
      {
        title: "System Analysis",
        detail: "Requirement gathering, UML diagrams, ERD, LRS, SDLC workflows, and business process mapping."
      },
      {
        title: "Database & Data Analytics",
        detail: "Python, PySpark ETL pipelines, Scikit-learn ML, SQL (MySQL/SQLite), and MongoDB integration."
      },
      {
        title: "UI/UX & Visual Craft",
        detail: "User-centered wireframing, interactive prototyping in Figma, Canva, and Adobe Illustrator."
      }
    ]
  },

  /* ------------------------------------------------------------------------
     4. SKILLS & TECH STACK MATRIX (Filterable by domain)
     ------------------------------------------------------------------------ */
  skills: [
    {
      id: "data-analytics",
      domain: "Data",
      eyebrow: "Analytics & Pipelines",
      title: "Data Engineering & Analytics",
      items: [
        "Python",
        "PySpark",
        "Scikit-learn",
        "Pandas / NumPy",
        "MongoDB",
        "MySQL",
        "SQLite",
        "RapidMiner",
        "FastF1",
        "OpenCV"
      ]
    },
    {
      id: "mobile-backend",
      domain: "Development",
      eyebrow: "Apps & APIs",
      title: "Mobile & Backend Development",
      items: [
        "Flutter",
        "Dart",
        "Laravel",
        "Java (OOP / JDK 17)",
        "Firebase",
        "Postman",
        "HTML5 & CSS3",
        "Vanilla JavaScript",
        "OOP Architecture",
        "C++ / Arduino (ESP32)"
      ]
    },
    {
      id: "system-design",
      domain: "Architecture & UI/UX",
      eyebrow: "Modeling & Craft",
      title: "System Architecture, Design & Tools",
      items: [
        "UML / ERD / LRS",
        "SDLC Analysis",
        "Figma",
        "Wireframing & Prototyping",
        "Canva",
        "FlutLab",
        "Adobe Illustrator",
        "Git & GitHub",
        "Windows Client Support",
        "Ms. Word / Excel"
      ]
    },
    {
      id: "admin-tools",
      domain: "Admin & Tools",
      eyebrow: "Productivity & Automation",
      title: "Administration & Tools",
      items: [
        "Google Spreadsheet",
        "Apps Script",
        "Google Docs",
        "Microsoft Word",
        "Microsoft Excel",
        "Google Colab"
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     5. PROJECTS CATALOG (All 12 Projects — used in Featured & Project Archive)
     Categories for filter pills:
       - "Mobile & Software"
       - "Data & Analytics"
       - "UI/UX Design"
       - "Research & IoT"
     ------------------------------------------------------------------------ */
  projects: [
    {
  id: "konnect-contract-bot",
  year: "2026",
  featured: true,
  publishedBadge: "INTERNSHIP PROJECT · PT TELKOM AKSES",
  title: "KONNECT: Contract Management Bot",
  fullTitle:
    "KONNECT (Kontrak NBS Connected Tool): Telegram-Based Contract Information Retrieval and Monitoring Automation",
  categoryLabel: "Automation System",
  filterCategory: "Software Development",
  tone: "development",
  summary:
    "A Telegram-based automation tool developed to simplify contract information retrieval and document monitoring within the New Business Solutions (NBS) division through integration with Google Sheets.",
  workflow: [
    "Analyzed contract data management requirements and designed the bot interaction flow.",
    "Developed Telegram Bot functionality using Google Apps Script and Telegram Bot API.",
    "Integrated Google Sheets as a centralized data source for retrieving contract information.",
    "Implemented automated data retrieval and structured responses through Telegram commands.",
    "Designed data synchronization and document monitoring workflows."
  ],
  outcomes: [
    "Simplified access to contract information through a Telegram-based interface.",
    "Connected Google Sheets data with Telegram Bot to support faster information retrieval.",
    "Provided an automated approach to contract information monitoring within the NBS division."
  ],
  tech: ["Google Apps Script", "Google Sheets", "Telegram Bot API", "JavaScript"]
},
  {
  id: "larasta-sales-management",
  year: "2026",
  featured: true,
  publishedBadge: "INTERNSHIP PROJECT · PT TELKOM AKSES",
  title: "LARASTA: Sales Management System",
  fullTitle:
    "Design and Development of an Integrated Sales Management System for Account Managers and Administrators",
  categoryLabel: "Business Application",
  filterCategory: "Software Development",
  tone: "development",
  summary:
    "An internal sales management system designed to streamline Account Manager activities through a mobile application and centralized web-based admin dashboard, covering customer management, task scheduling, opportunity tracking, and sales monitoring.",
  workflow: [
    "Analyzed business requirements and mapped sales workflows for Account Managers and administrators.",
    "Designed UI/UX for a mobile application featuring customer management, task scheduling, calendar, and opportunity tracking.",
    "Designed a web-based admin dashboard for centralized monitoring of customers, sales activities, opportunities, deals, purchase orders, BAST, and cash-in.",
    "Structured system workflows to support document verification, transaction monitoring, and incentive management."
  ],
  outcomes: [
    "Designed an integrated system concept connecting Account Manager activities with administrative monitoring.",
    "Established structured workflows for sales tracking, document verification, and transaction management."
  ],
  tech: ["UI/UX Design", "Figma", "System Analysis", "Database Design"]
},
    {
      id: "kmeans-f1-2026",
      year: "2026",
      featured: true,
      publishedBadge: "PUBLISHED · JUTEI VOL.10 NO.1 · SINTA 4",
      title: "K-Means Clustering: F1 2026 Driver Performance",
      fullTitle:
        "Implementation of K-Means Clustering: Mapping Driver Performance in the 2026 F1 New Regulation Era",
      categoryLabel: "Research Paper",
      filterCategory: "Data & Analytics",
      tone: "research",
      summary:
        "Published K-Means clustering research categorizing Formula 1 drivers based on performance metrics, race pace, and consistency under the 2026 technical regulations.",
      workflow: [
        "Extracted telemetry and race session metrics using the FastF1 Python library and Pandas.",
        "Cleaned missing race status records, standardized numerical features, and determined optimal clusters using Elbow Method & Silhouette Score.",
        "Trained K-Means models in Scikit-learn and visualized driver performance tiers using Seaborn."
      ],
      outcomes: [
        "Peer-reviewed and published in JUTEI (Jurnal Teknologi Informasi), Vol. 10 No. 1, April 2026 (indexed in SINTA 4).",
        "Delivered reproducible driver segmentation benchmarks across pace, qualifying delta, and finish consistency."
      ],
      tech: ["Python", "Scikit-learn", "FastF1", "Pandas", "K-Means", "Seaborn"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: "https://elsanggraini.github.io/elsa-web-portofolio/"
    },
    {
      id: "florithm-ecommerce",
      year: "2026",
      featured: true,
      publishedBadge: "",
      title: "Florithm – AI-Powered Florist E-Commerce",
      fullTitle: "Florithm – AI Powered Florist E-Commerce Mobile Application",
      categoryLabel: "Mobile App",
      filterCategory: "Mobile & Software",
      tone: "mobile",
      summary:
        "Cross-platform florist e-commerce mobile application featuring AI-based sentiment recommendation to match bouquets with customer occasions and moods.",
      workflow: [
        "Designed end-to-end user flows and mobile screens in Figma before translating layouts to responsive Flutter widgets.",
        "Built RESTful backend endpoints in Laravel for product catalog, orders, and sentiment recommendation scoring.",
        "Integrated state management and API consumption in Dart with structured error handling."
      ],
      outcomes: [
        "Streamlined gift selection by mapping customer sentiment cues directly to curated floral arrangements.",
        "Delivered seamless Android/iOS cross-platform UX backed by a scalable Laravel API."
      ],
      tech: ["Flutter", "Dart", "Laravel", "Figma"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "iot-temp-monitoring",
      year: "2026",
      featured: true,
      publishedBadge: "",
      title: "IoT Temperature Monitoring System",
      fullTitle: "IoT Temperature & Humidity Monitoring System",
      categoryLabel: "IoT",
      filterCategory: "Research & IoT",
      tone: "iot",
      summary:
        "Real-time environmental monitoring system built with ESP32 microcontrollers and DHT11 sensors featuring reliable sensor polling and continuous data logging.",
      workflow: [
        "Wired DHT11 temperature/humidity sensor modules to ESP32 microcontrollers and configured C++ firmware in Arduino IDE.",
        "Implemented interval-based sampling with error checks for unstable sensor readings.",
        "Logged environmental readings consistently for real-time threshold tracking."
      ],
      outcomes: [
        "Achieved stable continuous telemetry logging with low-power embedded firmware.",
        "Demonstrated practical hardware-to-software integration for ambient monitoring."
      ],
      tech: ["ESP32", "DHT11", "C++", "Arduino"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "flutter-todo-app",
      year: "2025",
      featured: false,
      publishedBadge: "",
      title: "Cross-Platform To-Do List App",
      fullTitle: "Cross-Platform To-Do List Application Using Flutter",
      categoryLabel: "Mobile App",
      filterCategory: "Mobile & Software",
      tone: "mobile",
      summary:
        "Offline-first cross-platform productivity app combining local SQLite persistence with Firebase cloud synchronization for seamless task management.",
      workflow: [
        "Structured local relational schema in SQLite for instant offline CRUD operations.",
        "Integrated Firebase synchronization and authentication to persist tasks across devices.",
        "Designed clean task filtering, priority states, and intuitive mobile gestures in Flutter."
      ],
      outcomes: [
        "Zero-latency local task creation even without internet connectivity.",
        "Consistent state synchronization across devices via Firebase."
      ],
      tech: ["Flutter", "Dart", "Firebase", "SQLite"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "pyspark-ai-job-etl",
      year: "2025",
      featured: false,
      publishedBadge: "",
      title: "Scalable AI Job Market ETL Pipeline",
      fullTitle: "Scalable AI Job Market Data Pipeline: PySpark Cleansing & MongoDB Integration",
      categoryLabel: "Big Data",
      filterCategory: "Data & Analytics",
      tone: "data",
      summary:
        "Distributed ETL data engineering pipeline cleansing global AI job market records with PySpark and loading structured documents into MongoDB.",
      workflow: [
        "Ingested raw multi-format job posting datasets into Apache Spark (PySpark) DataFrames.",
        "Executed schema normalization, salary range parsing, duplicate removal, and null handling at scale.",
        "Loaded transformed, analytics-ready JSON documents directly into MongoDB collections."
      ],
      outcomes: [
        "Reduced data inconsistencies and standardized skill/salary fields for downstream market analytics.",
        "Established a repeatable, scalable PySpark-to-MongoDB ETL architecture."
      ],
      tech: ["Python", "PySpark", "MongoDB", "ETL"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "f1-aus-gp-prediction",
      year: "2025",
      featured: false,
      publishedBadge: "",
      title: "F1 Australian GP 2026 Starting Grid Prediction",
      fullTitle: "F1 Australian GP 2026 – Starting Grid Prediction",
      categoryLabel: "Data Science (ML)",
      filterCategory: "Data & Analytics",
      tone: "data",
      summary:
        "Machine learning pipeline predicting qualifying starting grid positions using historical lap telemetry, sector times, and Random Forest modeling.",
      workflow: [
        "Collected historical circuit and driver qualifying data via FastF1.",
        "Engineered track-specific features including sector pace deltas and weather/compound indicators.",
        "Trained and evaluated Random Forest models in Scikit-learn to forecast grid rankings."
      ],
      outcomes: [
        "Built an interpretable feature importance breakdown highlighting key qualifying sectors.",
        "Delivered automated pre-race grid ranking projections."
      ],
      tech: ["Python", "FastF1", "Scikit-learn", "Random Forest"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "ai-vs-human-news-svm",
      year: "2025",
      featured: false,
      publishedBadge: "",
      title: "AI vs. Human News Classification (SVM)",
      fullTitle: "Classification of ChatGPT-Generated vs. Human-Written News using SVM",
      categoryLabel: "Data Science (NLP)",
      filterCategory: "Data & Analytics",
      tone: "data",
      summary:
        "Natural Language Processing text-mining classifier distinguishing ChatGPT-generated news articles from human-written journalism using Support Vector Machines.",
      workflow: [
        "Preprocessed article corpora with tokenization, stopword removal, stemming, and TF-IDF vectorization.",
        "Trained Support Vector Machine (SVM) classifiers in Python and RapidMiner with cross-validation.",
        "Evaluated precision, recall, F1-score, and confusion matrices across news topics."
      ],
      outcomes: [
        "Achieved strong classification separation between synthetic LLM phrasing and human editorial writing.",
        "Identified key lexical & structural patterns differentiating AI-generated text."
      ],
      tech: ["Python", "RapidMiner", "SVM", "NLP", "Text Mining"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "nighttime-vehicle-clahe",
      year: "2025",
      featured: false,
      publishedBadge: "",
      title: "Nighttime Vehicle Image Enhancement",
      fullTitle: "Nighttime Vehicle Image Enhancement using Histogram Equalization & CLAHE",
      categoryLabel: "Image Processing",
      filterCategory: "Data & Analytics",
      tone: "data",
      summary:
        "Digital image processing study enhancing low-light nighttime vehicle imagery using Histogram Equalization and CLAHE, validated with SSIM quality metrics.",
      workflow: [
        "Processed low-light traffic images in Python using OpenCV and Scikit-image.",
        "Applied global Histogram Equalization alongside Contrast Limited Adaptive Histogram Equalization (CLAHE).",
        "Evaluated structural preservation and contrast improvement using NumPy and SSIM."
      ],
      outcomes: [
        "Improved license plate and vehicle contour visibility without amplifying background noise.",
        "Quantified perceptual quality gains through SSIM benchmarks."
      ],
      tech: ["Python", "OpenCV", "Scikit-image", "NumPy", "SSIM"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "sea-life-expectancy",
      year: "2025",
      featured: false,
      publishedBadge: "",
      title: "Life Expectancy Analysis in Southeast Asia",
      fullTitle: "Life Expectancy Analysis in Southeast Asia – Linear Regression Data Mining (2015)",
      categoryLabel: "Data Science & Analytics",
      filterCategory: "Data & Analytics",
      tone: "data",
      summary:
        "Data mining regression analysis exploring socioeconomic and healthcare indicators influencing life expectancy across Southeast Asian nations.",
      workflow: [
        "Prepared and audited regional health and economic indicators in Excel.",
        "Constructed Linear Regression models inside RapidMiner to measure predictor weights.",
        "Interpreted correlation coefficients and residual accuracy across country profiles."
      ],
      outcomes: [
        "Highlighted primary public-health drivers impacting regional life expectancy variance.",
        "Produced clear regression benchmarks for academic data-mining evaluation."
      ],
      tech: ["RapidMiner", "Linear Regression", "Excel"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    },
    {
      id: "luxora-florist-uiux",
      year: "2024",
      featured: false,
      publishedBadge: "",
      title: "Luxora Florist E-Commerce UI/UX Design",
      fullTitle: "UI/UX Design for Website-Based Flower Shop E-Commerce (Luxora Florist)",
      categoryLabel: "UI/UX Design",
      filterCategory: "UI/UX Design",
      tone: "design",
      summary:
        "End-to-end User-Centered Design (UCD) web e-commerce prototype for Luxora Florist, spanning user research, wireframing, design system tokens, and clickable Figma flows.",
      workflow: [
        "Conducted user journey mapping for online flower gifting and custom bouquet ordering.",
        "Created low-fidelity wireframes and translated them into high-fidelity UI components in Figma.",
        "Linked interactive checkout and product customization prototypes for usability walkthroughs."
      ],
      outcomes: [
        "Delivered a cohesive, conversion-focused web storefront design system.",
        "Simplified custom bouquet selection and checkout steps through UCD iteration."
      ],
      tech: ["Figma", "Prototyping", "Wireframing", "UCD"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: "https://elsanggraini.github.io/elsa-web-portofolio/"
    },
    {
      id: "karang-taruna-campaign",
      year: "2024",
      featured: false,
      publishedBadge: "",
      title: "Social Media Campaign for Community Programs",
      fullTitle: "Social Media Campaign for Community Programs (Karang Taruna)",
      categoryLabel: "UI/UX & Visual Design",
      filterCategory: "UI/UX Design",
      tone: "design",
      summary:
        "Strategic visual communication and digital campaign design supporting youth empowerment and local community initiatives at Karang Taruna Sukabumi Utara Unit 02.",
      workflow: [
        "Planned cohesive visual guidelines, event posters, and social carousel templates in Canva.",
        "Aligned messaging tone and visual hierarchy to increase youth participation.",
        "Coordinated publication schedules across community channels."
      ],
      outcomes: [
        "Boosted local awareness and participation across youth social programs.",
        "Established a consistent visual identity for community announcements."
      ],
      tech: ["Canva", "Visual Communication", "Graphic Design"],
      githubUrl: "",
      liveUrl: "https://elsanggraini.github.io/elsa-web-portofolio/"
    },
    {
      id: "bookstore-java-oop",
      year: "2023",
      featured: false,
      publishedBadge: "",
      title: "Book Store Management System (Java OOP)",
      fullTitle: "Comprehensive Book Store Management System Using Java OOP Principles",
      categoryLabel: "Software Engineering",
      filterCategory: "Mobile & Software",
      tone: "mobile",
      summary:
        "Desktop inventory and transaction management application engineered in Java JDK 17 following strict Object-Oriented Programming principles.",
      workflow: [
        "Modeled core entities (Books, Customers, Transactions, Inventory) using encapsulation, inheritance, and polymorphism.",
        "Built modular classes and input validation workflows in NetBeans with Java JDK 17.",
        "Implemented stock tracking, pricing calculation, and structured receipt generation."
      ],
      outcomes: [
        "Demonstrated clean separation of concerns and reusable OOP architecture.",
        "Automated inventory updates and sales transaction summaries reliably."
      ],
      tech: ["Java JDK 17", "NetBeans", "OOP", "Encapsulation"],
      githubUrl: "https://github.com/elsanggraini",
      liveUrl: ""
    }
  ],

  /* ------------------------------------------------------------------------
     6. EDUCATION & ACADEMIC PUBLICATION SPOTLIGHT
     ------------------------------------------------------------------------ */
  education: {
    degree: "Bachelor of Informatics",
    gpa: "GPA 3.59 / 4.00",
    institution: "Universitas Bina Sarana Informatika (UBSI)",
    period: "2023 — Present",
    summary:
      "Focused on Software Engineering, Cross-Platform Mobile Development, Data Engineering, Applied Analytics, and structured system modeling (UML, ERD, LRS, SDLC). Combines analytical rigor in machine learning and digital image processing with hands-on IT operations and Windows client troubleshooting.",
    focusAreas: [
      "Software Engineering & OOP Architecture",
      "Cross-Platform Mobile App Development (Flutter & Dart)",
      "Data Engineering & Applied Machine Learning (PySpark, Scikit-learn)",
      "System Analysis & Database Design (UML, ERD, LRS, SQL, MongoDB)"
    ],
    publication: {
      journal: "JUTEI (Jurnal Teknologi Informasi)",
      issue: "Vol. 10 No. 1 · April 2026",
      indexing: "SINTA 4",
      title:
        "Implementation of K-Means Clustering: Mapping Driver Performance in the 2026 F1 New Regulation Era",
      abstract:
        "Peer-reviewed research applying unsupervised K-Means clustering on telemetry and race consistency data to classify Formula 1 driver performance tiers under the 2026 technical regulation framework.",
      tags: ["Peer-Reviewed Journal", "K-Means Clustering", "FastF1", "SINTA 4 Indexed"]
    }
  },

  /* ------------------------------------------------------------------------
     7. EXPERIENCE (Work, Leadership & PR, Tech & Community)
     Filter categories: "Internship", "Tech & Community", "Leadership & PR"
     ------------------------------------------------------------------------ */
  experiences: [
    {
      id: "telkom-business-2026",
      period: "Aug — Nov 2026",
      role: "Business Solution Internship",
      organization: "PT. Telkom Akses Jakarta Barat",
      category: "Internship",
      typeLabel: "Work Experience",
      description:
        "Contributed to internal system development and business process automation through LARASTA Sales Management System and KONNECT Telegram Bot, while supporting document management and administrative operations."
    },
    {
      id: "rtc-member-2026",
      period: "2026 — Present",
      role: "Member",
      organization: "Rewriting The Code",
      category: "Tech & Community",
      typeLabel: "Organizations & Communities",
      description:
        "Engaged in a global professional community of over 40,000+ women in technology to accelerate software engineering career development, collaborative learning, and technical expertise."
    },
    {
      id: "karang-taruna-2024",
      period: "2024 — Present",
      role: "Public Relations Officer (Humas)",
      organization: "Karang Taruna Sukabumi Utara Unit 02",
      category: "Leadership & PR",
      typeLabel: "Organizations & Communities",
      description:
        "Spearheading content strategy, community communications, and organizational social media management to drive engagement. Collaborated with cross-functional teams to execute local social and youth empowerment initiatives."
    },
    {
      id: "telkom-care-2022",
      period: "Feb — Apr 2022",
      role: "Customer Care Intern",
      organization: "Telkom Witel Jakarta Barat (PT. Telkom Akses Jakarta Barat)",
      category: "Internship",
      typeLabel: "Work Experience",
      description:
        "Handled customer inquiries and technical complaints for Telkom's telecommunication services. Provided structured troubleshooting and clear communication to ensure high customer satisfaction in a fast-paced environment."
    }
  ],

  /* ------------------------------------------------------------------------
     8. CERTIFICATES & LICENSES
     Domain filters: "Software & Tech", "Data & Analytics", "Leadership & Design"
     ------------------------------------------------------------------------ */
  certificates: [
    {
      id: "bnsp-program-analysis-2026",
      year: "2026",
      title: "National Competency Certification in Program Analysis",
      issuer: "BNSP (Indonesian Professional Certification Authority)",
      domain: "Software & Tech",
      credentialId: "BNSP-PA-2026",
      summary:
        "National competency certification validating structured program analysis, software requirement specification, algorithm design, and system documentation standards.",
      highlights: [
        "Validated end-to-end software requirement analysis & UML/ERD modeling",
        "Assessed on modular program design and technical specification accuracy"
      ]
    },
    {
      id: "asean-dse-sap-2026",
      year: "2026",
      title: "ASEAN Data Science Explorers 2026: SAP Analytics Cloud Training",
      issuer: "ASEAN Foundation & SAP",
      domain: "Data & Analytics",
      credentialId: "ASEAN-DSE-2026",
      summary:
        "Participated in the enablement training session focusing on cloud-based data analytics, interactive dashboard visualization, and business intelligence using SAP Analytics Cloud.",
      highlights: [
        "Built analytical dashboards and data stories in SAP Analytics Cloud",
        "Applied business intelligence modeling for regional socioeconomic insights"
      ]
    },
    {
      id: "revou-se-2026",
      year: "2026",
      title: "Software Engineering Coding Camp Certification",
      issuer: "RevoU",
      domain: "Software & Tech",
      credentialId: "REVOU-SE-2026",
      summary:
        "Completed comprehensive training in software engineering fundamentals and built a persistent productivity dashboard web application using clean HTML & CSS.",
      highlights: [
        "Mastered web fundamentals, semantic HTML5, responsive CSS, and Git workflows",
        "Built and shipped a persistent productivity dashboard project"
      ]
    },
    {
      id: "santander-f1-leadership-2026",
      year: "2026",
      title: "High-Performance Leadership: Lessons from Formula 1®",
      issuer: "Santander Open Academy",
      domain: "Leadership & Design",
      credentialId: "SANTANDER-F1-2026",
      summary:
        "Executive leadership program examining high-reliability decision making, cross-functional teamwork, and continuous telemetry-driven improvement from Formula 1®.",
      highlights: [
        "Applied rapid feedback loops and precision accountability to engineering teams",
        "Focused on calm execution under tight operational deadlines"
      ]
    },
    {
      id: "bnsp-multimedia-2023",
      year: "2023",
      title: "National Competency Certification in Multimedia Services",
      issuer: "BNSP (Indonesian Professional Certification Authority)",
      domain: "Leadership & Design",
      credentialId: "BNSP-MM-2023",
      summary:
        "National competency credential certifying practical proficiency in digital media production, visual design principles, and multimedia service delivery.",
      highlights: [
        "Certified in visual layout, digital asset production, and client brief execution",
        "Foundation for subsequent UI/UX and community campaign design work"
      ]
    }
  ]
};
