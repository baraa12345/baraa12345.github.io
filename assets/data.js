// All portfolio content lives here. Edit this file to update the site; the layout reads from it.
// Every fact below comes from the project's code, report, paper or slides.

window.PORTFOLIO = {
  person: {
    name: "Al baraa Mashaab",
    short: "Baraa",
    title: "Senior CS student, AI track",
    university: "Effat University",
    city: "Jeddah, Saudi Arabia",
    status: "Open to internships and research",
    email: "bmashaab@gmail.com",
    phone: "0567885486",
    github: "https://github.com/baraa12345",
    intro: "I build machine learning models, AI agents and route-planning systems that solve real problems.",
    about: [
      "I'm a senior Computer Science student on the AI track at Effat University. Most of my recent work is in machine learning and deep learning: a leakage-free fraud detection study written up as an IEEE-format paper, a traffic-aware route advisor for emergency vehicles, and a Kaggle regression challenge.",
      "Before that I built web, database and Java projects, and I'm now building an AI WhatsApp sales agent for a client. I care about doing the evaluation properly: no test-set leakage, results I can reproduce, and saying clearly what a model can't do."
    ]
  },

  education: [
    {
      school: "Effat University",
      degree: "BSc Computer Science, AI track",
      detail: "Senior (Fall 2026)",
      courses: [
        { term: "Fall 2026", list: ["Machine Learning", "Deep Learning", "Numerical Analysis", "Operating Systems"], now: true },
        { term: "Summer 2026", list: ["Physics"] },
        { term: "Spring 2026", list: ["Algorithm Analysis", "Artificial Intelligence", "Software Engineering"] },
        { term: "Fall 2025", list: ["Data Structures", "Web Development", "Data Science", "Technology Ethics"] },
        { term: "Summer 2025", list: ["Programming Languages"] },
        { term: "Spring 2025", list: ["Database Systems", "Computer Networks", "Object Oriented Programming"] },
        { term: "Fall 2024", list: ["Computer Architecture and Organization", "Advanced Programming"] },
        { term: "Summer 2024", list: ["Information and Cyber Security"] },
        { term: "Spring 2024", list: ["Computing Principles", "Principles of Computing"] }
      ]
    }
  ],

  experience: [
    {
      role: "AI agent developer (client project)",
      org: "Education company",
      when: "Fall 2026, in progress",
      points: [
        "Building a WhatsApp sales and customer service agent: campaigns, answers from a product knowledge base, follow-ups, opt-out handling and handover to a person.",
        "Working on a separate staging branch and staging database, with every change reviewed before it reaches the live site."
      ],
      project: "whatsapp-agent"
    }
  ],

  certificates: [],

  categories: ["Machine learning", "Deep learning", "AI agents", "Numerical methods", "Web", "Software engineering", "Java"],

  projects: [
    {
      id: "fraud",
      featured: true,
      title: "Credit card fraud detection",
      tagline: "A leakage-free comparison of class-imbalance strategies for LR, Random Forest and XGBoost",
      category: "Machine learning",
      context: "Research paper · CS4082 Machine Learning · Fall 2026",
      team: "With Omar Atif (paper co-author)",
      role: "Problem definition, literature review, data, pipeline design and limitations",
      stack: ["Python", "scikit-learn", "XGBoost", "imbalanced-learn", "pytest"],
      image: "assets/img/fraud.webp",
      imageAlt: "Precision-recall curves for the nine models on the locked test set",
      repo: "https://github.com/baraa12345/credit-card-fraud-detection",
      summary: "Fraud is only 0.17% of the dataset, so accuracy means nothing. We compared three classifiers under three imbalance strategies with a strict no-leakage protocol and a single locked test evaluation.",
      sections: [
        { h: "Problem", p: "Fraud makes up 0.17% of the public ULB credit card dataset. A model that never predicts fraud is 99.83% accurate, so the study uses PR-AUC (average precision) as its main metric." },
        { h: "Approach", p: "Nine configurations (LR, Random Forest, XGBoost × no resampling, class weighting, SMOTE). Scaling and SMOTE are refitted inside every training fold; hyperparameters, the primary model and thresholds are chosen by 5-fold cross-validation on training data only. The frozen models get one evaluation on a locked test set of 56,746 transactions, with 50,000 bootstrap resamples and Bonferroni-adjusted paired comparisons." },
        { h: "Results", list: [
          "Primary model: XGBoost with class weighting (C8), test AP 0.827 [0.750, 0.897].",
          "7 of 9 classifier comparisons were distinguishable: both tree ensembles beat Logistic Regression under every strategy.",
          "0 of 9 strategy comparisons were distinguishable: class weighting and SMOTE did not change PR-AUC reliably.",
          "A pre-specified demonstration showed that letting test frauds into SMOTE inflates measured AP by +0.162 (RF) and +0.175 (XGBoost)."
        ] },
        { h: "Engineering", p: "A Python package with a checkpointed CV runner, test-access controller, SHA-256 manifests and 87 tests. The work is written up as an IEEE-format conference paper." }
      ]
    },
    {
      id: "siren",
      featured: true,
      title: "SIREN: emergency vehicle navigation",
      tagline: "Traffic forecasting and a route advisor for ambulances, police cars and fire trucks",
      category: "Deep learning",
      context: "Team project · CS4085 Deep Learning · Fall 2026",
      team: "Omar (siren detector), Osama Abutaha (camera and fusion), Ahmad Baabod (traffic predictor), Albaraa Mashaab (route advisor)",
      role: "Smart route advisor: model evaluation, forecasting module, NetworkX routing and the Streamlit app",
      stack: ["Python", "PyTorch", "Graph neural networks", "NetworkX", "Streamlit"],
      image: "assets/img/siren.webp",
      imageAlt: "Streamlit app showing recorded speeds and the MTGNN forecast for two sensors",
      repo: "https://github.com/AhmadBaabod/SIREN",
      repoNote: "Team repository (my part is in smart_route_advisor/)",
      summary: "My part forecasts traffic speeds on the METR-LA sensor network and uses them to recommend the fastest emergency route across a road graph.",
      sections: [
        { h: "Model selection", p: "Four trained models (LSTM, T-GCN, T-GCN v2 and MTGNN) were evaluated on one protocol. MTGNN was selected by validation MAE (2.744 mph) and then confirmed on the test set." },
        { h: "Results", list: [
          "MTGNN test MAE: 2.690 / 3.052 / 3.491 mph at 15 / 30 / 60 minutes.",
          "Forecast speeds feed a NetworkX graph built from road distances between sensors, which recommends the fastest route.",
          "A Streamlit app lets you pick origin and destination sensors, the horizon and a historical window."
        ] },
        { h: "Limits", p: "It's a sensor-network demonstration on historical METR-LA data, not live traffic or GPS navigation." }
      ]
    },
    {
      id: "energy",
      featured: true,
      title: "Campus energy prediction",
      tagline: "Kaggle regression for the Effat University ML Challenge",
      category: "Machine learning",
      context: "Competition · Effat ML Challenge on Kaggle · Fall 2026",
      team: "Team of two",
      role: "Data cleaning, model comparison, tuning and submission",
      stack: ["Python", "pandas", "scikit-learn", "XGBoost"],
      image: "assets/img/energy.webp",
      imageAlt: "Top 10 XGBoost feature importances",
      repo: "https://github.com/baraa12345/effat-ml-campus-energy",
      summary: "Predict daily campus energy use (kWh) from building and weather data, scored by RMSE, using classical ML only.",
      sections: [
        { h: "Approach", p: "Capped impossible outliers instead of dropping rows, imputed missing values inside the pipeline, and compared Linear, Ridge, Random Forest and XGBoost with 5-fold cross-validation on training data only." },
        { h: "Results", list: [
          "Linear / Ridge: CV RMSE 188.17. Random Forest: 190.90.",
          "XGBoost: 162.06, tuned to 160.96 (depth 3, learning rate 0.03, 600 trees).",
          "Biggest drivers: equipment load, operating hours, AC system type and building type."
        ] }
      ]
    },
    {
      id: "rk-methods",
      featured: true,
      title: "Runge–Kutta methods compared",
      tagline: "An interactive study of RK2, RK3 and RK4 on an ODE",
      category: "Numerical methods",
      context: "Group project · MATH 310 Numerical Analysis · Fall 2026",
      team: "Osama Abutaha, Ahmad Baabod, Albaraa Mashaab",
      role: "RK3 implementation, hand checks of the first two steps, the efficiency analysis and the presentation slides",
      stack: ["JavaScript", "SVG", "Numerical methods"],
      image: "assets/img/rk.webp",
      imageAlt: "Slide comparing correct digits for RK2, RK3 and RK4 at 120 evaluations",
      repo: "https://github.com/baraa12345/rk-methods-comparison",
      summary: "Solves y′ = −3y + 6x, y(0) = 1 exactly and with three Runge–Kutta methods, then compares accuracy, convergence order and cost.",
      sections: [
        { h: "Results", list: [
          "Endpoint errors at h = 0.1: 4.81×10⁻³ (RK2), 3.56×10⁻⁴ (RK3), 2.16×10⁻⁵ (RK4).",
          "Observed orders 2.09, 3.09 and 4.09 match theory.",
          "For the same 120 function evaluations, RK4 is about 480× more accurate than RK2."
        ] },
        { h: "The deck", p: "The presentation computes every number live in the browser, so the slides are also the implementation. You can switch step sizes and see the errors change." }
      ]
    },
    {
      id: "sp500",
      title: "S&P 500 direction prediction",
      tagline: "Next-day market direction from technical indicators and headline knowledge features",
      category: "AI agents",
      context: "Team project · CS3081 Artificial Intelligence · Spring 2026",
      team: "Omar Abdulkarim, Al Baraa Mashaab, Saleh Al Sayed, Mohammed Abdulaal, Thamer Ahmad",
      role: "Team member (the report does not split the work by person)",
      stack: ["Python", "scikit-learn", "yfinance", "Streamlit"],
      repo: "https://github.com/MrThamer01/sp500-market-direction-predictor",
      repoNote: "Team repository",
      summary: "Predicts whether the S&P 500 will close up or down tomorrow, combining 26 technical features with 9 structured features extracted from headlines.",
      sections: [
        { h: "Approach", p: "A HistGradientBoostingClassifier trained with chronology-safe splits, shown through a Streamlit dashboard with predictions, confidence and charts." },
        { h: "Findings", p: "Across 53 rolling windows, the headline features gave small positive gains only when news coverage was adequate, and the bootstrap confidence intervals still overlapped zero, so the effect is not yet conclusive." }
      ]
    },
    {
      id: "health-risk",
      title: "Multi-disease health risk prediction",
      tagline: "One system for sleep disorder, diabetes and heart disease risk",
      category: "Machine learning",
      context: "Team project · Fall 2025",
      team: "Ahmad Baabod, Osama Abutaha, Albaraa Mashaab, Omar Abdulkarim",
      role: "Diabetes model: data cleaning, fixing invalid zero-glucose values, missing values, SMOTE balancing, and training Random Forest, Logistic Regression and XGBoost",
      stack: ["Python", "scikit-learn", "XGBoost", "SMOTE"],
      summary: "Combines lifestyle and clinical indicators from three datasets to predict sleep disorder, diabetes and heart disease risk.",
      sections: [
        { h: "My part", p: "I handled the diabetes dataset: removing duplicates, fixing invalid entries such as zero glucose, handling missing values, balancing the classes with SMOTE, and training and comparing Random Forest, Logistic Regression and XGBoost." }
      ]
    },
    {
      id: "whatsapp-agent",
      title: "AI WhatsApp sales and support agent",
      tagline: "Campaigns, knowledge-base answers and human handover for an education company",
      category: "AI agents",
      context: "Client project · Fall 2026 · in progress",
      team: "Solo developer, working with the client's team",
      role: "Design and development",
      stack: ["LLM agents", "WhatsApp API", "Supabase", "Vercel"],
      summary: "An AI agent that runs WhatsApp campaigns, answers customers from a product knowledge base, schedules follow-ups, respects opt-outs and hands the conversation to a person when a deal is close.",
      sections: [
        { h: "How it's built", p: "Developed on a separate branch with a staging database and preview deployments, so the client's live site is never touched until changes are approved." }
      ]
    },
    {
      id: "carelite",
      title: "CarElite car marketplace",
      tagline: "Full-stack luxury car inventory with accounts",
      category: "Web",
      context: "Team project · CS2111 Web Development · Fall 2025",
      team: "Team project",
      role: "Team member",
      stack: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
      image: "assets/img/carelite.webp",
      imageAlt: "CarElite home page",
      repo: "https://github.com/baraa12345/carelite-car-marketplace",
      summary: "A database-driven marketplace with a car catalog, detail pages, registration and login with hashed passwords, a user profile, and an add-car form with image upload.",
      sections: []
    },
    {
      id: "fitpulse",
      title: "FitPulse",
      tagline: "Smartwatch activity and calorie tracking: requirements, design and prototype",
      category: "Software engineering",
      context: "Team project · CS3151 Software Engineering · Spring 2026",
      team: "Omar Abdulkarim, Albaraa Mashaab, Faisal Yahya",
      role: "Team member",
      stack: ["Requirements", "Use cases", "HTML", "CSS", "JavaScript"],
      image: "assets/img/fitpulse.webp",
      imageAlt: "Six screens of the FitPulse prototype",
      repo: "https://github.com/baraa12345/fitpulse-activity-tracker",
      summary: "A 35-page software engineering report (market study, personas, requirements, traceability and five use cases) plus a clickable six-screen prototype.",
      sections: []
    },
    {
      id: "atm",
      title: "ATM management system",
      tagline: "A Java Swing banking app built around OOP design",
      category: "Java",
      context: "Team project · CS2312 Object-Oriented Programming · Spring 2025",
      team: "Saleh Alsayed, Omar Abdulkarim, Albaraa Mashaab",
      role: "Team member",
      stack: ["Java", "Swing", "OOP"],
      image: "assets/img/atm.webp",
      imageAlt: "ATM account menu with balances",
      repo: "https://github.com/baraa12345/atm-management-system",
      summary: "Customer login, balances, deposits, withdrawals and transaction history, with an admin panel for creating customers and file-based storage.",
      sections: []
    }
  ],

  // Each skill lists the projects where it was used.
  skills: [
    { name: "Python", group: "Languages", used: ["fraud", "siren", "energy", "sp500", "health-risk"] },
    { name: "Java", group: "Languages", used: ["atm"] },
    { name: "SQL", group: "Languages", used: ["carelite"] },
    { name: "PHP", group: "Languages", used: ["carelite"] },
    { name: "JavaScript", group: "Languages", used: ["rk-methods", "fitpulse", "carelite"] },
    { name: "scikit-learn", group: "ML and data", used: ["fraud", "energy", "sp500", "health-risk"] },
    { name: "XGBoost", group: "ML and data", used: ["fraud", "energy", "health-risk"] },
    { name: "PyTorch", group: "ML and data", used: ["siren"] },
    { name: "Graph neural networks", group: "ML and data", used: ["siren"] },
    { name: "NetworkX", group: "ML and data", used: ["siren"] },
    { name: "pandas", group: "ML and data", used: ["fraud", "energy"] },
    { name: "Numerical methods", group: "ML and data", used: ["rk-methods"] },
    { name: "Streamlit", group: "Tools", used: ["siren", "sp500"] },
    { name: "MySQL", group: "Tools", used: ["carelite"] },
    { name: "Supabase", group: "Tools", used: ["whatsapp-agent"] },
    { name: "Git and GitHub", group: "Tools", used: ["fraud", "siren"] }
  ]
};
