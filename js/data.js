/* ==========================================================================
   Ritik Kumar — Verified Portfolio Data (Single Source of Truth)
   Focus: ML, Deep Learning, Neural Networks + Supporting Full-Stack
   Degree: B.Tech in Information Technology (IT), JSSATE Noida (2025-2029)
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    firstName: "Ritik",
    fullName: "Ritik Kumar",
    role: "ML / DL Engineer & Full-Stack Builder",
    degree: "B.Tech in Information Technology (IT)",
    college: "JSS Academy of Technical Education (JSSATE), Noida",
    years: "2025–2029",
    location: "Noida, India",
    email: "ritik45chaurasia@gmail.com",
    phone: "+91 7250171036",
    formEndpoint: "https://formsubmit.co/ajax/ritik45chaurasia@gmail.com",
    socials: {
      github: "https://github.com/re-etikk",
      linkedin: "https://linkedin.com/in/reetikk",
      leetcode: "https://leetcode.com/u/reetikk/",
      gfg: "https://www.geeksforgeeks.org/profile/user_qt6ayqxoq4n"
    }
  },

  skillGroups: [
    {
      code: "01",
      title: "Deep Learning & Neural Networks",
      level: "Primary Focus",
      desc: "Designing, regularizing, and evaluating convolutional and feedforward neural architectures from scratch.",
      items: ["TensorFlow", "Keras", "PyTorch (Core)", "CNN / Conv2D", "BatchNorm", "Dropout", "MaxPooling", "Backpropagation", "Adam & LR Decay", "Transfer Learning"]
    },
    {
      code: "02",
      title: "Machine Learning & Data Science",
      level: "Primary Focus",
      desc: "End-to-end tabular workflows covering cleaning, exploratory analysis, feature engineering, and validation.",
      items: ["Python", "NumPy", "Pandas", "Scikit-learn", "EDA", "Feature Engineering", "Regression", "Classification", "Clustering", "Cross-Validation", "Matplotlib", "Seaborn", "Plotly"]
    },
    {
      code: "03",
      title: "Computer Vision & GenAI / LLMs",
      level: "Applied AI",
      desc: "Real-time object detection systems paired with modern transformer and prompt-engineering fundamentals.",
      items: ["YOLO Object Detection", "OpenCV Basics", "Real-Time Inference", "Transformers", "Hugging Face", "LLM Fundamentals", "Prompt Engineering", "Evaluation Curves"]
    },
    {
      code: "04",
      title: "Backend & API Systems",
      level: "Supporting",
      desc: "Deploying ML models and powering real user workflows with typed APIs and cloud databases.",
      items: ["FastAPI", "Pydantic", "REST APIs", "Node.js", "Supabase", "Firebase Auth", "Cloud Firestore", "Atomic Transactions"]
    },
    {
      code: "05",
      title: "Web & Mobile Interfaces",
      level: "Supporting",
      desc: "Shipping clean responsive dashboards and companion mobile apps so prototypes feel usable.",
      items: ["React", "Vite", "JavaScript (ES6+)", "HTML5 / CSS3", "Flutter", "Dart", "Android Basics", "Maps Integration"]
    },
    {
      code: "06",
      title: "Programming & Problem Solving",
      level: "Core Foundation",
      desc: "Consistent C++ algorithmic practice alongside clean version control and collaborative workflows.",
      items: ["C++", "Python", "150+ DSA Problems", "Recursion & Backtracking", "Git / GitHub", "VS Code", "Jupyter Notebooks"]
    }
  ],

  projects: [
    {
      id: "cnn-classifier",
      name: "CNN Image Classifier",
      subtitle: "Deep Learning Vision Pipeline · 94% Val Accuracy",
      category: "ML / Deep Learning",
      filterKey: "ai",
      year: "2026",
      role: "ML & DL Developer",
      status: "94% Val Accuracy",
      coverClass: "cover-cnn",
      badgeText: "Deep Learning · 94%",
      shortDesc: "Multi-layer Convolutional Neural Network built with TensorFlow/Keras using Conv2D, BatchNorm, Dropout, and Adam + LR decay reaching 94% validation accuracy.",
      overview: [
        "An end-to-end deep learning image classification pipeline designed to study how normalization, pooling, and dropout affect generalization on unseen data.",
        "Tracked training and validation accuracy/loss curves carefully across epochs, stabilizing convergence with an Adam optimizer paired with learning-rate decay to reach 94% validation accuracy."
      ],
      challenge: "Naive CNN baselines quickly overfit small image datasets, giving misleadingly high training accuracy while degrading sharply on validation batches.",
      solution: [
        "Structured Conv2D feature extraction blocks with Batch Normalization, MaxPooling, and Dropout regularization.",
        "Applied Adam optimization paired with dynamic learning-rate decay for smoother late-epoch convergence.",
        "Plotted training vs. validation curves in Matplotlib to verify generalization at 94% validation accuracy."
      ],
      metrics: [
        { label: "Val Accuracy", value: "94%" },
        { label: "Framework", value: "TF / Keras" },
        { label: "Optimizer", value: "Adam + Decay" },
        { label: "Regularizer", value: "BN + Dropout" }
      ],
      stack: ["Python", "TensorFlow", "Keras", "Conv2D", "BatchNorm", "Dropout", "NumPy", "Matplotlib"],
      links: [
        { label: "View GitHub Profile", url: "https://github.com/re-etikk", primary: true }
      ]
    },
    {
      id: "focusai",
      name: "FocusAI / Focus Ninja",
      subtitle: "YOLO Real-Time Distraction Detection Extension",
      category: "Computer Vision",
      filterKey: "ai",
      year: "2026",
      role: "CV & Extension Developer",
      status: "Open Source Prototype",
      coverClass: "cover-focusai",
      badgeText: "YOLO · Computer Vision",
      shortDesc: "Study productivity Chrome extension integrating YOLO object detection to catch phone distractions in real time, compute focus score, and trigger alerts.",
      overview: [
        "FocusAI (Focus Ninja Chrome Extension) pairs real-time computer vision with lightweight browser accountability. Rather than relying only on passive timers, it runs YOLO-based object detection to detect mobile phone usage during active study sessions.",
        "Generates immediate distraction alerts, daily focus summaries, and a clean productivity score after each block."
      ],
      challenge: "Standard Pomodoro timers cannot verify whether a student actually stayed focused or picked up their phone mid-session.",
      solution: [
        "Integrated YOLO-based object detection to spot phone usage during study sessions.",
        "Built live focus timer controls, real-time distraction alerts, and daily session logs.",
        "Summarized each session with a clear focus score and readable report."
      ],
      metrics: [
        { label: "Model", value: "YOLO" },
        { label: "Runtime", value: "Chrome Ext." },
        { label: "Alerts", value: "Real-Time" },
        { label: "Output", value: "Focus Score" }
      ],
      stack: ["Python", "YOLO", "Computer Vision", "JavaScript", "Chrome Extension API"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/re-etikk/focus-ninja-chrome-extension", primary: true }
      ]
    },
    {
      id: "redo",
      name: "ReDo Smart Logistics",
      subtitle: "Smart Backhaul Network — Owner & Customer Apps",
      category: "Mobile & Full-Stack",
      filterKey: "fullstack",
      year: "2026",
      role: "Team Leader · Full-Stack & Flutter",
      status: "SIH 2026 · IIIT Delhi Top 60 / 132",
      coverClass: "cover-redo",
      badgeText: "Live Embed · SIH 2026",
      embedUrl: "https://redo-trucks.vercel.app/",
      shortDesc: "Two-sided logistics platform matching unused truck backhaul and front-haul capacity with location-based dispatch, time-bound driver offers, and atomic bookings.",
      overview: [
        "ReDo Smart Logistics reduces empty return trips and half-full journeys by connecting shippers with truck owners and drivers across backhaul and front-haul routes.",
        "Led Team The Pandas at Smart India Hackathon (SIH) 2026 and placed Top 60 out of 132 teams at IIIT Delhi IndustrySolve Idea-Thon & Product-a-Thon 2026."
      ],
      challenge: "Trucks frequently return empty while small shippers struggle to find reliable carriers along the same corridor without brokers and scattered phone calls.",
      solution: [
        "Built both Customer App and Truck Owner Portal covering pickup selection, vehicle discovery, booking, and live status.",
        "Implemented location-based dispatch logic using pickup distance, truck capacity, and driver availability.",
        "Engineered time-bound Accept/Skip driver offers and atomic booking confirmation to prevent race conditions."
      ],
      metrics: [
        { label: "IIIT Delhi", value: "Top 60 / 132" },
        { label: "Hackathon", value: "SIH 2026" },
        { label: "Role", value: "Team Leader" },
        { label: "Booking", value: "Atomic Lock" }
      ],
      stack: ["Flutter", "FastAPI", "Supabase", "Firebase", "Maps API", "REST APIs", "Push Notifications"],
      links: [
        { label: "Truck Owner Portal", url: "https://redo-trucks.vercel.app/", primary: true },
        { label: "Customer Web App", url: "https://redo-customer.vercel.app/" },
        { label: "GitHub Repository", url: "https://github.com/re-etikk/redo-smart-logistics" }
      ]
    },
    {
      id: "tuffin",
      name: "Tuffin",
      subtitle: "Daily Mess & Tiffin Marketplace (thali.store)",
      category: "Full-Stack",
      filterKey: "fullstack",
      year: "2026",
      role: "Full-Stack Builder",
      status: "Live Production",
      coverClass: "cover-tuffin",
      badgeText: "Live · thali.store",
      shortDesc: "Verified daily mess kitchens with digital weekly menus, instant counter QR attendance, FSSAI verification, and flexible single-meal or monthly passes.",
      overview: [
        "Tuffin (thali.store) connects students, hostel/PG residents, and office teams with verified daily mess kitchens. Diners browse digital menus and switch between single meals or monthly passes while kitchens manage attendance via instant counter QR check-in.",
        "Supports partner onboarding with FSSAI/identity verification, 0% launch commission in Month 1, and direct UPI/bank settlement tracking."
      ],
      challenge: "Local tiffin kitchens typically rely on paper registers and WhatsApp broadcasts, making daily headcounts, missed meals, and monthly billing messy.",
      solution: [
        "Built a live marketplace experience covering hostel, PG, and office meal discovery.",
        "Structured instant counter QR check-in alongside weekly digital menu slots.",
        "Designed partner onboarding around FSSAI/identity verification and UPI/bank payouts."
      ],
      metrics: [
        { label: "Live Domain", value: "thali.store" },
        { label: "Launch Fee", value: "0% Month 1" },
        { label: "Check-in", value: "Counter QR" },
        { label: "Payouts", value: "UPI & Bank" }
      ],
      stack: ["React", "Web Platform", "QR Attendance", "Digital Menus", "UPI Settlement", "Partner Verification"],
      links: [
        { label: "Visit thali.store", url: "https://www.thali.store/", primary: true }
      ]
    },
    {
      id: "attendance",
      name: "Attendance System",
      subtitle: "Cloud Role-Based Attendance Tracker",
      category: "Full-Stack",
      filterKey: "fullstack",
      year: "2026",
      role: "Solo Developer",
      status: "Completed",
      coverClass: "cover-attendance",
      badgeText: "React + Firebase",
      shortDesc: "Cloud-synced attendance management web application built with React, Vite, Firebase Auth, and Cloud Firestore with real-time RBAC updates.",
      overview: [
        "A lightweight paper-free attendance platform built for quick classroom and team tracking. Records sync in real time across devices behind Firebase Auth."
      ],
      challenge: "Manual attendance sheets are error-prone, slow to audit, and hard to share across roles.",
      solution: [
        "Wired Firebase Auth with clean role-based access control.",
        "Stored structured session records in Cloud Firestore for live synchronization.",
        "Shipped a fast responsive React + Vite interface."
      ],
      metrics: [
        { label: "Frontend", value: "React + Vite" },
        { label: "Backend", value: "Firebase" },
        { label: "Access", value: "RBAC Auth" },
        { label: "Sync", value: "Real-Time" }
      ],
      stack: ["React", "Vite", "Firebase Auth", "Cloud Firestore", "RBAC"],
      links: [
        { label: "View GitHub Profile", url: "https://github.com/re-etikk", primary: true }
      ]
    }
  ],

  achievements: [
    {
      title: "IIIT Delhi IndustrySolve Idea-Thon & Product-a-Thon",
      meta: "Top 60 of 132 Teams · Team Leader",
      project: "ReDo Smart Logistics",
      year: "2026",
      icon: "trophy",
      certUrl: "https://drive.google.com/file/d/1jt8YXFsBbbV45o6xfm0nTkd8rgqeqCPN/view?usp=sharing"
    },
    {
      title: "IBM Certification & Course Completion",
      meta: "Verified Credential",
      project: "IBM SkillsBuild / Course",
      year: "2026",
      icon: "badge",
      certUrl: "https://drive.google.com/file/d/1TRQ4rlpsRAHYT0EpD-i-WnR19uPmDfe-/view?usp=drive_link"
    },
    {
      title: "ISRO Antriksh Hackathon 2026",
      meta: "Team Member · Space Research",
      project: "Project Astra",
      year: "2026",
      icon: "orbit",
      certUrl: "https://drive.google.com/file/d/1-YD_EDI2JSFbu_Aqwgno4XxtSEf3blee/view?usp=sharing"
    },
    {
      title: "Smart India Hackathon (SIH) 2026",
      meta: "Team: The Pandas",
      project: "ReDo Smart Logistics",
      year: "2026",
      icon: "award",
      certUrl: null
    },
    {
      title: "IMPERIUM Intra-College MUN Delegate",
      meta: "Impetus Student Society · 12 Sep",
      project: "Debate & Diplomacy",
      year: "2026",
      icon: "mic",
      certUrl: "https://drive.google.com/file/d/1MInIXs8aSXFTLg_Ll8RCIW3IK73CJRi4/view?usp=sharing"
    },
    {
      title: "DSA & Competitive Problem Solving",
      meta: "150+ Problems (C++) · @reetikk",
      project: "LeetCode & GeeksforGeeks",
      year: "2026",
      icon: "code",
      certUrl: "https://leetcode.com/u/reetikk/"
    }
  ]
};
