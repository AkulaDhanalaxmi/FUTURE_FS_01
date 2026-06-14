export const resumeData = {
  personal: {
    name: "Akula Dhanalaxmi",
    title: "Full Stack Web Developer",
    subtitle: "& Machine Learning Engineer",
    location: "Hanamkonda, Telangana, India",
    phone: "+91-9182663913",
    email: "akuladhanalaxmi8@gmail.com",
    linkedin: "https://linkedin.com/in/akula-dhanalaxmi", // UPDATE with actual LinkedIn URL
    github: "https://github.com/akuladhanalaxmi",         // UPDATE with actual GitHub URL
    leetcode: "https://leetcode.com/akuladhanalaxmi",      // UPDATE with actual LeetCode URL
    tagline: "Building scalable web apps and intelligent systems — from byte to browser.",
    bio: "I'm a Computer Science & Engineering student at SR University (CGPA: 9.7/10), passionate about building full-stack web applications and deploying machine learning models that solve real-world problems. Currently interning across 4 organizations simultaneously — in software development, frontend engineering, web development, and machine learning — I bring a rare mix of breadth and depth to every project. I thrive at the intersection of clean code, thoughtful UX, and data-driven solutions.",
  },

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "SR University",
      location: "Telangana, India",
      period: "2024 – 2028",
      cgpa: "9.7 / 10",
      highlights: [
        "Specialization in Full Stack Development & Machine Learning",
        "Completed 6 industry certifications within first two years",
        "Active LeetCode participant — 136+ DSA problems solved",
        "Maintained 9.7 CGPA across all semesters",
      ]
    }
  ],

  skills: {
    languages: ["C", "Python", "Java"],
    frontend: ["HTML5", "CSS3", "JavaScript", "React.js"],
    backend: ["Node.js", "REST APIs"],
    database: ["MySQL", "MongoDB"],
    cloud: ["AWS", "Microsoft Azure"],
    tools: ["Git", "GitHub"],
    core: ["Data Structures & Algorithms", "DAA", "DBMS", "Operating Systems", "Computer Networks"],
    security: ["Cyber Security", "Network Security"],
    ml: ["scikit-learn", "Random Forest", "Logistic Regression", "Decision Tree", "SMOTE", "Feature Engineering"],
    visualization: ["Chart.js"],
  },

  skillGroups: [
    {
      label: "Languages",
      icon: "Code2",
      color: "cyan",
      items: ["Python", "Java", "C", "JavaScript"]
    },
    {
      label: "Frontend",
      icon: "Layout",
      color: "violet",
      items: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design"]
    },
    {
      label: "Backend & DB",
      icon: "Server",
      color: "pink",
      items: ["Node.js", "REST APIs", "MySQL", "MongoDB"]
    },
    {
      label: "Cloud & DevOps",
      icon: "Cloud",
      color: "cyan",
      items: ["AWS (4 certs)", "Microsoft Azure", "Git", "GitHub"]
    },
    {
      label: "Machine Learning",
      icon: "Brain",
      color: "violet",
      items: ["scikit-learn", "Random Forest", "Feature Engineering", "SMOTE", "ROC-AUC"]
    },
    {
      label: "Core CS",
      icon: "Cpu",
      color: "pink",
      items: ["DSA", "DBMS", "Operating Systems", "Computer Networks", "Cyber Security"]
    },
  ],

  projects: [
    {
      id: 1,
      title: "Lab Report Booking System",
      category: "Full Stack Web Application",
      description: "A complete full-stack booking platform for lab reports, featuring secure user authentication, appointment scheduling, and an admin management interface. Built with a focus on clean UX and robust backend architecture.",
      longDescription: "Engineered a production-ready lab report management platform from the ground up. Implemented JWT-based secure authentication, RESTful API design, and a fully responsive frontend that adapts seamlessly across devices. The system handles user registration, test booking flows, and status tracking — all backed by a relational MySQL database with normalized schema design.",
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
      highlights: [
        "Secure authentication & session management",
        "Fully responsive cross-device design",
        "Backend REST API integration",
        "Relational database with normalized schema",
      ],
      github: "https://github.com/akuladhanalaxmi", // UPDATE with actual repo link
      live: null, // UPDATE with live URL if available
      color: "cyan",
      icon: "FlaskConical",
    },
    {
      id: 2,
      title: "Liver Disease Detection",
      category: "Machine Learning",
      description: "A machine learning pipeline that predicts liver disease in patients using clinical data. Achieved 85%+ accuracy through ensemble modeling, class imbalance handling, and rigorous model evaluation.",
      longDescription: "Trained and evaluated multiple classification models on a dataset of 583 patient records. Applied comprehensive preprocessing — handling missing values, feature scaling, and SMOTE oversampling to address class imbalance. Compared Logistic Regression, Decision Tree, and Random Forest classifiers using ROC-AUC, precision-recall curves, and cross-validation to identify the best-performing model.",
      tech: ["Python", "scikit-learn", "SMOTE", "Random Forest", "Pandas", "NumPy"],
      highlights: [
        "85%+ accuracy with Random Forest classifier",
        "SMOTE for class imbalance handling",
        "ROC-AUC & precision-recall analysis",
        "Cross-validation across 3 model types",
      ],
      github: "https://github.com/akuladhanalaxmi", // UPDATE with actual repo link
      live: null,
      color: "violet",
      icon: "HeartPulse",
    },
    {
      id: 3,
      title: "COVID-19 Dashboard",
      category: "Data Visualization",
      description: "An interactive real-time dashboard visualizing global COVID-19 statistics — cases, recoveries, and deaths — built with Chart.js and driven by large-scale time-series data analysis.",
      longDescription: "Developed a responsive, data-rich dashboard that processes and renders global pandemic statistics in an accessible visual format. Integrated interactive Chart.js visualizations including line charts, bar graphs, and summary cards. Implemented time-series data processing to surface meaningful trend insights from large datasets, with region-specific filtering and date-range controls.",
      tech: ["HTML", "CSS", "JavaScript", "Chart.js"],
      highlights: [
        "Real-time global stats visualization",
        "Interactive charts with Chart.js",
        "Large-scale time-series data processing",
        "Trend analysis & regional filtering",
      ],
      github: "https://github.com/akuladhanalaxmi", // UPDATE with actual repo link
      live: null,
      color: "pink",
      icon: "BarChart3",
    },
  ],

  certifications: [
    {
      title: "AWS Academy Graduate — Cloud Foundations",
      issuer: "Amazon Web Services",
      badge: "AWS",
      color: "cyan",
      credentialLink: "#", // UPDATE with actual credential link
    },
    {
      title: "AWS Academy Graduate — Cloud Web Applications",
      issuer: "Amazon Web Services",
      badge: "AWS",
      color: "cyan",
      credentialLink: "#",
    },
    {
      title: "AWS Academy Graduate — Cloud Security Builder",
      issuer: "Amazon Web Services",
      badge: "AWS",
      color: "cyan",
      credentialLink: "#",
    },
    {
      title: "AWS Academy Graduate — Cloud Developing",
      issuer: "Amazon Web Services",
      badge: "AWS",
      color: "cyan",
      credentialLink: "#",
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      badge: "Azure",
      color: "violet",
      credentialLink: "#",
    },
    {
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco",
      badge: "CCNA",
      color: "pink",
      credentialLink: "#",
    },
  ],

  internships: [
    {
      role: "Software Development Intern",
      company: "Prodigy InfoTech",
      period: "Jun 2026 – Present",
      type: "Full Stack",
      color: "cyan",
      description: "Contributing to production-grade software modules with real business impact.",
      achievements: [
        "Contributed to 3+ real-world software modules across the development lifecycle",
        "Improved code quality through structured peer reviews and systematic debugging cycles",
        "Collaborated with senior engineers on architecture decisions and implementation strategies",
      ]
    },
    {
      role: "Frontend Development Intern",
      company: "InAmigos Foundation",
      period: "Jun 2026 – Present",
      type: "Frontend",
      color: "violet",
      description: "Building accessible, responsive UI components and integrating them with backend services.",
      achievements: [
        "Built 5+ responsive UI components using HTML, CSS, and JavaScript",
        "Integrated frontend components with backend REST APIs for seamless data flow",
        "Reduced manual data entry effort through smart form handling and validation",
      ]
    },
    {
      role: "Web Development Intern",
      company: "Future Intern",
      period: "Jun 2026 – Present",
      type: "Full Stack",
      color: "pink",
      description: "Developing and deploying complete web pages with cross-browser compatibility.",
      achievements: [
        "Developed and deployed 4+ complete web pages using HTML, CSS, JavaScript, and Node.js",
        "Ensured cross-browser compatibility and mobile-first responsive design",
        "Applied modern web standards and best practices for performance and accessibility",
      ]
    },
    {
      role: "Machine Learning Intern",
      company: "CodeAlpha",
      period: "Jun 2026 – Present",
      type: "ML/AI",
      color: "cyan",
      description: "Building and evaluating classification models using Python and scikit-learn.",
      achievements: [
        "Built 2+ classification models using Python and scikit-learn for real datasets",
        "Applied comprehensive preprocessing pipelines and feature engineering techniques",
        "Improved model accuracy through systematic hyperparameter tuning and evaluation",
      ]
    },
  ],

  achievements: [
    {
      title: "136+ LeetCode Problems Solved",
      description: "Solved 136+ DSA problems in Java covering Arrays, Trees, DFS, Dynamic Programming, and Backtracking. Active participant in Weekly Contests.",
      icon: "Trophy",
      color: "cyan",
      metric: "136+",
      label: "Problems Solved"
    },
    {
      title: "Java DSA Repository — 170+ Implementations",
      description: "Maintained a comprehensive Java DSA repository covering Arrays, Strings, Linked Lists, Stacks, Queues, Sliding Window, HashMaps, and Two Pointer techniques.",
      icon: "GitBranch",
      color: "violet",
      metric: "170+",
      label: "Implementations"
    },
    {
      title: "6 Industry Certifications",
      description: "Completed 6 industry certifications — 4 AWS, Azure AI Fundamentals, and CCNA — within the first two years of B.Tech.",
      icon: "Award",
      color: "pink",
      metric: "6",
      label: "Certifications"
    },
    {
      title: "9.7 / 10 CGPA",
      description: "Maintained a 9.7 CGPA at SR University across Computer Science & Engineering coursework while simultaneously completing 4 internships.",
      icon: "Star",
      color: "cyan",
      metric: "9.7",
      label: "CGPA"
    },
    {
      title: "4 Simultaneous Internships",
      description: "Currently managing 4 active internships across software development, frontend engineering, web development, and machine learning — demonstrating exceptional time management and technical versatility.",
      icon: "Briefcase",
      color: "violet",
      metric: "4",
      label: "Active Internships"
    },
    {
      title: "Cross-Domain Project Portfolio",
      description: "Built production-quality projects spanning Web Development (full-stack), Machine Learning (clinical AI), and Data Visualization — demonstrating full-spectrum engineering capability.",
      icon: "Layers",
      color: "pink",
      metric: "3+",
      label: "Project Domains"
    },
  ],
};
