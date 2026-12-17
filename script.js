
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Close mobile menu automatically when a link is clicked
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

// Arrays of task objects for both official tracks
const dataAnalyticsTasks = [
  {
    number: 1,
    title: "Data Cleaning Basics",
    day: 1,
    description:
      "Clean a messy dataset using Google Sheets or Excel. Identify and fix duplicate rows, blank cells, inconsistent formatting, and incorrect data types.",
    difficulty: "Beginner",
  },
  {
    number: 2,
    title: "Formulas & Pivot Tables",
    day: 4,
    description:
      "Use spreadsheet formulas and Pivot Tables to answer questions and extract useful insights from a dataset.",
    difficulty: "Beginner",
  },
  {
    number: 3,
    title: "Data Visualization",
    day: 8,
    description:
      "Create charts and a simple dashboard that communicate useful insights from a dataset.",
    difficulty: "Beginner → Intermediate",
  },
  {
    number: 4,
    title: "Introduction to SQL",
    day: 11,
    description:
      "Practice basic SQL queries and use them to answer real-world questions about data.",
    difficulty: "Beginner → Intermediate",
  },
  {
    number: 5,
    title: "SQL Joins & Aggregations",
    day: 15,
    description:
      "Use JOIN, GROUP BY and aggregate functions such as COUNT, SUM and AVG to analyze information across multiple tables.",
    difficulty: "Intermediate",
  },
  {
    number: 6,
    title: "Lookup Functions & Data Wrangling",
    day: 19,
    description:
      "Use VLOOKUP or XLOOKUP to combine related datasets and handle data mismatches.",
    difficulty: "Intermediate",
  },
  {
    number: 7,
    title: "Mini Analysis Project",
    day: 22,
    description:
      "Complete a small end-to-end analysis involving data cleaning, formulas, Pivot Tables, charts and recommendations.",
    difficulty: "Intermediate",
  },
  {
    number: 8,
    title: "Capstone Project",
    day: 26,
    description:
      "Complete a larger project combining spreadsheet analysis and SQL using at least two related tables.",
    difficulty: "Intermediate",
  },
];

const webDevelopmentTasks = [
  {
    number: 1,
    title: "Build the TechBridge Homepage",
    day: 1,
    description:
      "Create the first version of the TechBridge website using HTML and CSS.",
    difficulty: "Beginner",
  },
  {
    number: 2,
    title: "Build the TechBridge Programs Experience",
    day: 4,
    description:
      "Create a Programs experience presenting TechBridge's available learning programs.",
    difficulty: "Beginner",
  },
  {
    number: 3,
    title: "Build the Internship Tasks Experience",
    day: 8,
    description:
      "Create an interface that presents the TechBridge internship tasks and helps users understand the internship journey.",
    difficulty: "Beginner → Intermediate",
  },
  {
    number: 4,
    title: "Build an Interactive Internship Roadmap",
    day: 11,
    description:
      "Use JavaScript to allow visitors to switch between the Data Analytics and Web Development internship tracks.",
    difficulty: "Beginner → Intermediate",
  },
  {
    number: 5,
    title: "Build the Intern Registration Experience",
    day: 15,
    description:
      "Create a professional registration and onboarding interface for TechBridge interns.",
    difficulty: "Intermediate",
  },
  {
    number: 6,
    title: "Build the Task Submission System",
    day: 19,
    description:
      "Create an interface through which interns can prepare and submit their task work.",
    difficulty: "Intermediate",
  },
  {
    number: 7,
    title: "Build the Intern Dashboard",
    day: 22,
    description:
      "Create a dashboard where an intern can view their profile, progress, tasks and submissions.",
    difficulty: "Intermediate",
  },
  {
    number: 8,
    title: "Build the Complete TechBridge Internship Platform",
    day: 26,
    description:
      "Combine the different components created during the internship into a complete TechBridge platform.",
    difficulty: "Intermediate",
  },
];

// Track metadata
const trackInfo = {
  "data-analytics": {
    label: "DATA ANALYTICS",
    summary:
      "Master spreadsheet cleaning, formulas, Pivot Tables, data visualization, and SQL across 8 practical tasks in 30 days.",
  },
  "web-development": {
    label: "WEB DEVELOPMENT",
    summary:
      "Build responsive pages, interactive JavaScript features, onboarding flows, and a complete platform across 8 practical tasks in 30 days.",
  },
};

// Variables for active state & DOM elements
let selectedTrack = "data-analytics";

const trackButtons = document.querySelectorAll(".track-btn");
const viewingBanner = document.getElementById("viewingBanner");
const currentTrackName = document.getElementById("currentTrackName");
const currentTrackSummary = document.getElementById("currentTrackSummary");
const roadmapTimeline = document.getElementById("roadmapTimeline");

// Conditional logic for difficulty badge color
function getDifficultyClass(difficulty) {
  if (difficulty === "Beginner") {
    return "level-beginner";
  } else if (difficulty === "Beginner → Intermediate") {
    return "level-beg-int";
  } else {
    return "level-intermediate";
  }
}

// Conditional logic for task status pill
function getTaskStatus(taskNumber) {
  if (taskNumber < 4) {
    return { text: "• Available", className: "status-available" };
  } else if (taskNumber === 4) {
    return { text: "• Current Milestone", className: "status-current" };
  } else {
    return { text: "• Upcoming", className: "status-upcoming" };
  }
}

// Build HTML for a single task card
function createTaskCardHTML(task) {
  const difficultyClass = getDifficultyClass(task.difficulty);
  const status = getTaskStatus(task.number);
  const isCurrent = task.number === 4;
  const formattedNumber = String(task.number).padStart(2, "0");

  return `
    <article class="roadmap-item fade-in">
      <div class="roadmap-marker ${isCurrent ? "marker-current" : ""}">
        <span class="day-chip">Day ${task.day}</span>
      </div>
      <div class="card task-card ${isCurrent ? "task-card-current" : ""}">
        <div class="task-meta-row">
          <div class="task-badges">
            <span class="task-number">Task ${formattedNumber}</span>
            <span class="level-badge ${difficultyClass}">${task.difficulty}</span>
          </div>
          <span class="status-pill ${status.className}">${status.text}</span>
        </div>
        <h3>${task.title}</h3>
        <p class="task-summary">${task.description}</p>
      </div>
    </article>
  `;
}

// Render the selected track into the DOM
function displayTrack(trackKey) {
  selectedTrack = trackKey;

  let activeTasks;
  if (trackKey === "data-analytics") {
    activeTasks = dataAnalyticsTasks;
  } else {
    activeTasks = webDevelopmentTasks;
  }

  const info = trackInfo[trackKey];
  currentTrackName.textContent = info.label;
  currentTrackSummary.textContent = info.summary;

  viewingBanner.classList.remove("theme-analytics", "theme-web");
  if (trackKey === "data-analytics") {
    viewingBanner.classList.add("theme-analytics");
  } else {
    viewingBanner.classList.add("theme-web");
  }

  trackButtons.forEach(function (button) {
    const isSelected = button.dataset.track === trackKey;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  let timelineHTML = "";
  for (let i = 0; i < activeTasks.length; i++) {
    timelineHTML += createTaskCardHTML(activeTasks[i]);
  }
  roadmapTimeline.innerHTML = timelineHTML;
}

// Event listeners for track switching
trackButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosenTrack = button.dataset.track;
    if (chosenTrack !== selectedTrack) {
      displayTrack(chosenTrack);
    }
  });
});

// Initialize only on internship.html (prevents errors on index.html & program.html)
if (roadmapTimeline && viewingBanner) {
  displayTrack(selectedTrack);
}