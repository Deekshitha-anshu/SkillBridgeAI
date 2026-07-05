const profileForm = document.getElementById("profileForm");
const roadmapList = document.getElementById("roadmapList");
const projectsGrid = document.getElementById("projectsGrid");
const opportunitiesGrid = document.getElementById("opportunitiesGrid");
const resourcesGrid = document.getElementById("resourcesGrid");
const weeklyPlanList = document.getElementById("weeklyPlanList");
const newsGrid = document.getElementById("newsGrid");

const summarySection = document.getElementById("summarySection");
const welcomeText = document.getElementById("welcomeText");
const summaryText = document.getElementById("summaryText");

const careerData = {
  "Web Development": {
    roadmap: [
      "Week 1–2: Learn HTML, CSS layout, Flexbox and responsive design.",
      "Week 3–4: Master JavaScript basics, functions, arrays, objects and DOM.",
      "Week 5–6: Learn Fetch API, async/await and build API-based mini apps.",
      "Week 7–8: Learn React basics, components, props and state.",
      "Week 9–10: Build and deploy a portfolio + full frontend project."
    ],
    projects: [
      {
        title: "Weather Dashboard",
        desc: "Build a weather app using a public API to practice fetch, UI cards and search.",
        tag: "Beginner"
      },
      {
        title: "Task Manager App",
        desc: "Create a productivity app with add/edit/delete tasks and localStorage.",
        tag: "Intermediate"
      },
      {
        title: "Student Opportunity Portal",
        desc: "Build a platform to list internships, hackathons and resources for students.",
        tag: "Portfolio Project"
      }
    ],
    opportunities: [
      {
        title: "Frontend Internship",
        desc: "Remote internship for HTML, CSS, JavaScript and React learners.",
        extra: "Apply in the next 2–3 weeks.",
        tag: "Internship"
      },
      {
        title: "UI/UX + Web Hackathon",
        desc: "Student hackathon focused on solving real-world web problems.",
        extra: "Build a web app prototype in 24–48 hours.",
        tag: "Hackathon"
      },
      {
        title: "Frontend Coding Challenge",
        desc: "Mini coding event with JavaScript and UI tasks.",
        extra: "Good for portfolio and practice.",
        tag: "Contest"
      }
    ],
    resources: [
      {
        title: "JavaScript Fundamentals",
        desc: "Learn variables, loops, functions, DOM and event handling."
      },
      {
        title: "Responsive Web Design",
        desc: "Understand mobile-first design, media queries and layout systems."
      },
      {
        title: "React Basics",
        desc: "Start with components, JSX, props, state and hooks."
      }
    ],
    weeklyPlan: [
      "Complete JavaScript arrays, objects and functions.",
      "Build one mini app using Fetch API.",
      "Practice 5–10 DOM problems.",
      "Improve your GitHub README and portfolio.",
      "Apply to 2 frontend internships or register for a hackathon."
    ]
  },

  "Java Developer": {
    roadmap: [
      "Week 1–2: Strengthen Java basics, OOP concepts, classes and collections.",
      "Week 3–4: Practice arrays, strings, recursion and problem solving.",
      "Week 5–6: Learn JDBC and basic database integration.",
      "Week 7–8: Learn Spring Boot basics and REST APIs.",
      "Week 9–10: Build a Java mini project and deploy/document it."
    ],
    projects: [
      {
        title: "Student Record Manager",
        desc: "Java CRUD app for managing student data with menu-driven operations.",
        tag: "Beginner"
      },
      {
        title: "Banking Console App",
        desc: "Build account operations like deposit, withdraw and transaction history.",
        tag: "Intermediate"
      },
      {
        title: "Placement Prep Backend API",
        desc: "Create a Spring Boot REST API for questions, companies and preparation topics.",
        tag: "Advanced"
      }
    ],
    opportunities: [
      {
        title: "Java Backend Internship",
        desc: "Entry-level internship for Java, SQL and backend fundamentals.",
        extra: "Good for 2nd/3rd year students.",
        tag: "Internship"
      },
      {
        title: "Backend API Hackathon",
        desc: "Build APIs and solve practical student problems using Java.",
        extra: "Team-based event.",
        tag: "Hackathon"
      },
      {
        title: "Coding Contest - DSA Focus",
        desc: "Practice Java-based DSA problems and timed rounds.",
        extra: "Helpful for placements.",
        tag: "Contest"
      }
    ],
    resources: [
      {
        title: "Java OOP + Collections",
        desc: "Learn classes, inheritance, polymorphism, HashMap, Set and List."
      },
      {
        title: "DSA with Java",
        desc: "Practice arrays, strings, linked lists, trees and sorting."
      },
      {
        title: "Spring Boot Basics",
        desc: "Understand REST APIs, controllers, services and project structure."
      }
    ],
    weeklyPlan: [
      "Solve 10 Java DSA questions.",
      "Revise OOP concepts and collection framework.",
      "Build one small Java mini project.",
      "Practice SQL basics and joins.",
      "Apply to backend internships or coding events."
    ]
  },

  "AI / ML": {
    roadmap: [
      "Week 1–2: Learn Python basics, NumPy, Pandas and data handling.",
      "Week 3–4: Understand data preprocessing, visualization and EDA.",
      "Week 5–6: Learn machine learning basics: regression, classification and evaluation.",
      "Week 7–8: Build a simple ML model project and explain the results.",
      "Week 9–10: Explore deployment basics or GenAI tools and APIs."
    ],
    projects: [
      {
        title: "Student Performance Predictor",
        desc: "Predict student scores using a simple ML model and visualize insights.",
        tag: "Beginner"
      },
      {
        title: "Movie Recommendation System",
        desc: "Recommend content using similarity logic or collaborative filtering basics.",
        tag: "Intermediate"
      },
      {
        title: "Resume Skill Analyzer",
        desc: "Analyze skill keywords and suggest missing skills for target roles.",
        tag: "Innovative"
      }
    ],
    opportunities: [
      {
        title: "AI/ML Internship",
        desc: "Internship for Python, ML basics, data cleaning and model building.",
        extra: "Suitable for students with Python knowledge.",
        tag: "Internship"
      },
      {
        title: "Data Science Hackathon",
        desc: "Build a predictive model or dashboard around a real dataset.",
        extra: "Great for teamwork and resume value.",
        tag: "Hackathon"
      },
      {
        title: "Kaggle-style Challenge",
        desc: "Participate in data problem-solving contests.",
        extra: "Helps build practical ML experience.",
        tag: "Contest"
      }
    ],
    resources: [
      {
        title: "Python for Data Science",
        desc: "Learn NumPy, Pandas and basic visualization."
      },
      {
        title: "Machine Learning Foundations",
        desc: "Start with supervised learning, metrics and model evaluation."
      },
      {
        title: "Mini ML Project Guide",
        desc: "Learn dataset selection, cleaning, training and presenting results."
      }
    ],
    weeklyPlan: [
      "Practice Python + Pandas for at least 3 hours.",
      "Explore one dataset and perform basic analysis.",
      "Learn regression/classification basics.",
      "Build a mini notebook project.",
      "Look for one AI/ML internship or challenge."
    ]
  },

  "Data Structures & Placements": {
    roadmap: [
      "Week 1–2: Focus on arrays, strings and two-pointer problems.",
      "Week 3–4: Learn recursion, binary search and linked lists.",
      "Week 5–6: Practice stacks, queues, hashmaps and sliding window.",
      "Week 7–8: Learn trees, heaps, graphs and dynamic programming basics.",
      "Week 9–10: Solve mock interview questions and revise CS fundamentals."
    ],
    projects: [
      {
        title: "DSA Tracker App",
        desc: "Track solved problems, weak topics and revision schedule.",
        tag: "Useful"
      },
      {
        title: "Mock Interview Portal",
        desc: "Create a platform with interview questions and company-wise preparation.",
        tag: "Placement Project"
      },
      {
        title: "Coding Sheet Dashboard",
        desc: "Build a dashboard for daily DSA sheets, notes and progress.",
        tag: "Productivity"
      }
    ],
    opportunities: [
      {
        title: "Placement Prep Contest",
        desc: "Timed DSA contest useful for aptitude and coding rounds.",
        extra: "Practice speed and accuracy.",
        tag: "Contest"
      },
      {
        title: "Interview Prep Bootcamp",
        desc: "Program focused on coding rounds and technical interview prep.",
        extra: "Useful before placements.",
        tag: "Preparation"
      },
      {
        title: "Campus Hiring Challenge",
        desc: "Opportunity to practice company-style test questions.",
        extra: "Great for final-year prep.",
        tag: "Hiring"
      }
    ],
    resources: [
      {
        title: "Arrays & Strings Sheet",
        desc: "Important patterns and interview questions."
      },
      {
        title: "Recursion + Backtracking",
        desc: "Core recursive thinking for interviews."
      },
      {
        title: "Trees / Graphs Basics",
        desc: "Important topics for coding rounds."
      }
    ],
    weeklyPlan: [
      "Solve 15 DSA problems across arrays and strings.",
      "Revise one topic from notes and write key patterns.",
      "Take one mock coding test.",
      "Review time complexity of common problems.",
      "Prepare one HR + one technical interview answer."
    ]
  },

  "Android Development": {
    roadmap: [
      "Week 1–2: Learn Android basics, activities, layouts and intents.",
      "Week 3–4: Understand RecyclerView, fragments and navigation.",
      "Week 5–6: Work with APIs, JSON parsing and local storage.",
      "Week 7–8: Learn Firebase basics and user authentication.",
      "Week 9–10: Build and test a complete Android app."
    ],
    projects: [
      {
        title: "Notes App",
        desc: "Create a notes app with add, edit and delete functionality.",
        tag: "Beginner"
      },
      {
        title: "Expense Tracker App",
        desc: "Track spending and show simple charts or summaries.",
        tag: "Intermediate"
      },
      {
        title: "Campus Event App",
        desc: "Android app for notices, events and registration updates.",
        tag: "Impact Project"
      }
    ],
    opportunities: [
      {
        title: "Android App Internship",
        desc: "Entry-level internship for Android Studio, Java/Kotlin and UI basics.",
        extra: "Great for mobile dev learners.",
        tag: "Internship"
      },
      {
        title: "Mobile App Hackathon",
        desc: "Build an app solving a real-world problem in limited time.",
        extra: "Strong portfolio value.",
        tag: "Hackathon"
      },
      {
        title: "Firebase App Challenge",
        desc: "Create a mobile app with auth and realtime features.",
        extra: "Useful hands-on event.",
        tag: "Challenge"
      }
    ],
    resources: [
      {
        title: "Android Layouts + Activities",
        desc: "Understand screens, navigation and XML layouts."
      },
      {
        title: "RecyclerView + API Integration",
        desc: "Display lists and connect with external APIs."
      },
      {
        title: "Firebase for Android",
        desc: "Authentication, Firestore and hosting basics."
      }
    ],
    weeklyPlan: [
      "Build one simple Android screen and navigation flow.",
      "Practice RecyclerView or form-based UI.",
      "Connect an API and show response in the app.",
      "Revise activity lifecycle and intents.",
      "Search for one app-dev opportunity or challenge."
    ]
  },

  "Cybersecurity": {
    roadmap: [
      "Week 1–2: Learn cybersecurity basics, threats, authentication and encryption concepts.",
      "Week 3–4: Understand networking basics, HTTP, DNS and common vulnerabilities.",
      "Week 5–6: Explore Linux basics, commands and security tools.",
      "Week 7–8: Learn web security concepts like XSS, SQL injection and prevention.",
      "Week 9–10: Practice CTF-style challenges and document findings."
    ],
    projects: [
      {
        title: "Password Strength Checker",
        desc: "Build a tool that checks password quality and gives suggestions.",
        tag: "Beginner"
      },
      {
        title: "Phishing Awareness Website",
        desc: "Educate users with examples, detection tips and awareness quizzes.",
        tag: "Impact Project"
      },
      {
        title: "Secure Login Demo",
        desc: "Create a sample secure login system with validation and best practices.",
        tag: "Security Project"
      }
    ],
    opportunities: [
      {
        title: "Cybersecurity Internship",
        desc: "Internship for network basics, Linux and security awareness.",
        extra: "Great starting point for security learners.",
        tag: "Internship"
      },
      {
        title: "Capture The Flag Event",
        desc: "Practice security problem-solving through mini challenges.",
        extra: "Helps build practical skills.",
        tag: "CTF"
      },
      {
        title: "Security Awareness Hackathon",
        desc: "Create tools or awareness solutions around cyber safety.",
        extra: "Good for impactful projects.",
        tag: "Hackathon"
      }
    ],
    resources: [
      {
        title: "Networking Basics",
        desc: "Understand IP, DNS, HTTP, ports and request flow."
      },
      {
        title: "Web Security Fundamentals",
        desc: "Learn common web vulnerabilities and safe coding practices."
      },
      {
        title: "Linux for Security Learners",
        desc: "Use terminal commands and understand the system environment."
      }
    ],
    weeklyPlan: [
      "Learn one cybersecurity concept deeply this week.",
      "Practice Linux commands and terminal navigation.",
      "Read about common web vulnerabilities.",
      "Try one beginner CTF challenge.",
      "Document what you learned in notes or GitHub."
    ]
  }
};

const defaultNews = [
  {
    title: "Build strong projects, not just certificates",
    desc: "A good project with real problem-solving value can improve your internship chances."
  },
  {
    title: "Consistency beats random preparation",
    desc: "Even 1–2 focused hours daily can build strong placement and development skills."
  },
  {
    title: "Keep your GitHub and resume updated",
    desc: "Document projects, add clear READMEs and track your learning progress."
  }
];

function createCard(title, desc, tag = "", extra = "") {
  return `
    <div class="info-card">
      <h3>${title}</h3>
      <p>${desc}</p>
      ${extra ? `<p>${extra}</p>` : ""}
      ${tag ? `<span class="tag">${tag}</span>` : ""}
    </div>
  `;
}

function renderList(listElement, items) {
  listElement.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    listElement.appendChild(li);
  });
}

function renderCards(container, items, type = "normal") {
  container.innerHTML = "";
  items.forEach(item => {
    container.innerHTML += createCard(
      item.title,
      item.desc,
      item.tag || "",
      item.extra || ""
    );
  });
}

function saveProfile(profile) {
  localStorage.setItem("skillbridgeProfile", JSON.stringify(profile));
}

function loadProfile() {
  const saved = localStorage.getItem("skillbridgeProfile");
  if (!saved) return null;
  return JSON.parse(saved);
}

function populateForm(profile) {
  document.getElementById("name").value = profile.name || "";
  document.getElementById("branch").value = profile.branch || "";
  document.getElementById("year").value = profile.year || "";
  document.getElementById("goal").value = profile.goal || "";
  document.getElementById("skills").value = profile.skills || "";
  document.getElementById("hours").value = profile.hours || "";
}

function renderProfileSummary(profile) {
  summarySection.classList.remove("hidden");
  welcomeText.textContent = `Welcome, ${profile.name || "Student"} 👋`;
  summaryText.textContent =
    `You are a ${profile.year} ${profile.branch} student aiming for ${profile.goal}. ` +
    `Current skills: ${profile.skills || "Not specified"}. ` +
    `Available study time: ${profile.hours || "Not specified"} hours/week. ` +
    `Below is your personalized roadmap, projects, resources and opportunity suggestions.`;
}

function generateCareerPlan(profile) {
  const goalData = careerData[profile.goal];

  if (!goalData) {
    alert("Please select a valid career goal.");
    return;
  }

  renderProfileSummary(profile);
  renderList(roadmapList, goalData.roadmap);
  renderCards(projectsGrid, goalData.projects);
  renderCards(opportunitiesGrid, goalData.opportunities);
  renderCards(resourcesGrid, goalData.resources);
  renderList(weeklyPlanList, goalData.weeklyPlan);
  renderCards(newsGrid, defaultNews);

  saveProfile(profile);
}

profileForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const profile = {
    name: document.getElementById("name").value.trim(),
    branch: document.getElementById("branch").value,
    year: document.getElementById("year").value,
    goal: document.getElementById("goal").value,
    skills: document.getElementById("skills").value.trim(),
    hours: document.getElementById("hours").value
  };

  generateCareerPlan(profile);
});

window.addEventListener("DOMContentLoaded", () => {
  const savedProfile = loadProfile();

  if (savedProfile) {
    populateForm(savedProfile);
    generateCareerPlan(savedProfile);
  } else {
    // Default initial homepage content
    renderList(roadmapList, [
      "Fill in your profile to generate a personalized roadmap.",
      "Choose a career goal like Web Development, AI/ML, Java, Placements, Android or Cybersecurity.",
      "Get recommended projects, resources and opportunities based on your goal."
    ]);

    renderCards(projectsGrid, [
      {
        title: "Personalized Project Suggestions",
        desc: "Your project recommendations will appear here after generating your roadmap.",
        tag: "SkillBridge AI"
      }
    ]);

    renderCards(opportunitiesGrid, [
      {
        title: "Internships / Hackathons / Contests",
        desc: "Relevant opportunities will appear here based on your selected career path.",
        tag: "Career Growth"
      }
    ]);

    renderCards(resourcesGrid, [
      {
        title: "Learning Resources",
        desc: "We’ll suggest the right resources based on your chosen goal and skill level.",
        tag: "Learning"
      }
    ]);

    renderList(weeklyPlanList, [
      "Fill your profile and generate a plan.",
      "Follow your weekly action items.",
      "Keep building projects and updating your skills."
    ]);

    renderCards(newsGrid, defaultNews);
  }
});