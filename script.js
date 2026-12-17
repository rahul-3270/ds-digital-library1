/* ================= LOGIN ================= */

function togglePassword() {
    const password = document.getElementById("password");
    if (!password) return;
    password.type = password.type === "password" ? "text" : "password";
}

function forgotPassword() {
    alert("Please contact your faculty or administrator to reset your password.");
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const registerNumber = document.getElementById("registerNumber").value.trim();
        const password = document.getElementById("password").value.trim();

        if (registerNumber === "24102A030028" && password === "1234") {
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Register Number or Password!");
        }
    });
}

/* ================= DASHBOARD NAVIGATION ================= */

function showSection(sectionId, clickedButton) {
    const sections = document.querySelectorAll(".page-section");
    sections.forEach(function (section) {
        section.classList.remove("active-section");
    });

    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add("active-section");
    }

    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(function (item) {
        item.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });

    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
        sidebar.classList.remove("open");
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
        sidebar.classList.toggle("open");
    }
}

/* ================= MODULES & RESOURCES ================= */

function openModule(number) {
    showSection("modules");
    alert("Module " + number + " selected. Detailed module content can be added here.");
}

function startModule(number) {
    alert("Opening Module " + number + "...");
}

function resourceMessage(name) {
    alert(name + " will be added to your Resources section.");
}

/* ================= AI ================= */

function askAI() {
    const input = document.getElementById("aiQuestion");
    if (!input) return;

    const question = input.value.trim();
    if (question === "") {
        alert("Please enter your question.");
        return;
    }

    const log = document.getElementById("aiChatLog");
    if (log) {
        const userMsg = document.createElement("div");
        userMsg.className = "ai-message";
        userMsg.innerHTML = "<strong>👤 GANTA RAHUL</strong><p></p>";
        userMsg.querySelector("p").textContent = question;
        log.appendChild(userMsg);

        const botMsg = document.createElement("div");
        botMsg.className = "ai-message";
        botMsg.innerHTML = "<strong>🤖 AI Assistant</strong><p></p>";
        botMsg.querySelector("p").textContent =
            "Received your question: \"" + question + "\". AI integration can be connected here.";
        log.appendChild(botMsg);
    } else {
        alert(
            "AI Assistant received your question:\n\n" +
            question +
            "\n\nAI integration can be connected here."
        );
    }

    input.value = "";
}

/* ================= LOGOUT ================= */

function logout() {
    const confirmLogout = confirm("Are you sure you want to logout?");
    if (confirmLogout) {
        window.location.href = "index.html";
    }
}

/* ================= SHARED DATA: HACKATHONS, PROJECTS, SKILLS, CAREER ================= */

const TARGET_HACKATHONS = [
    {
        tag: "National · Govt. of India",
        name: "Smart India Hackathon",
        desc: "Solve problem statements from ministries and industry.",
        url: "https://www.sih.gov.in/"
    },
    {
        tag: "Global · Google",
        name: "Google Solution Challenge",
        desc: "Build for the UN Sustainable Development Goals with Google tech.",
        url: "https://developers.google.com/community/gdsc-solution-challenge"
    },
    {
        tag: "Global · Major League Hacking",
        name: "MLH hackathons",
        desc: "Weekend hackathons held online and on campuses all year.",
        url: "https://mlh.io/seasons"
    },
    {
        tag: "Global · Devpost",
        name: "Devpost listings",
        desc: "Cloud, AI and data hackathons, many run by AWS, Azure and Google.",
        url: "https://devpost.com/hackathons"
    },
    {
        tag: "Global · HackerEarth",
        name: "HackerEarth challenges",
        desc: "Company-hosted hackathons and hiring challenges.",
        url: "https://www.hackerearth.com/challenges/hackathon/"
    },
    {
        tag: "India · Unstop",
        name: "Unstop hackathons",
        desc: "College and corporate hackathons across India, including Flipkart GRiD.",
        url: "https://unstop.com/hackathons"
    }
];

const BUILTIN_PROJECTS = [
    {
        tags: ["HTML", "CSS", "JavaScript"],
        title: "Data Science Lab Manual",
        desc: "Interactive lab manual for 22DS102006 with 5 modules, Python experiments, progress dashboard, quiz, code playground and certificate.",
        actionType: "link",
        url: "dashboard.html"
    },
    {
        tags: ["HTML", "CSS", "JavaScript"],
        title: "Cloud Computing Lab Manual",
        desc: "Companion manual for Cloud Computing with the same workspace: modules, programs, tools, quiz and progress tracking.",
        actionType: "link",
        url: "cloud-dashboard.html"
    },
    {
        tags: ["HTML", "CSS", "Canvas"],
        title: "Learning Cloud portfolio",
        desc: "This website: subjects, hackathons, projects, skill tracks, certificates and a career roadmap in one place.",
        actionType: "link",
        url: "index.html"
    },
    {
        tags: ["JavaScript"],
        title: "Live Clock",
        desc: "Mini project inside the DS manual: a live digital clock with date display.",
        actionType: "tool",
        tool: "clock"
    },
    {
        tags: ["JavaScript", "localStorage"],
        title: "Study Timer",
        desc: "Mini project inside the DS manual: a focus timer that counts completed sessions per day.",
        actionType: "tool",
        tool: "timer"
    },
    {
        tags: ["JavaScript", "localStorage"],
        title: "Lab Progress Tracker",
        desc: "Mini project inside the DS manual: live percentage of experiments completed, per module.",
        actionType: "tool",
        tool: "tracker"
    }
];

const SKILL_TRACKS = [
    {
        id: "cloud",
        title: "Cloud Computing",
        subtitle: "From cloud basics to deploying on AWS.",
        topics: [
            "Cloud concepts: IaaS, PaaS, SaaS",
            "Virtualization and hypervisors",
            "Linux command line basics",
            "Networking: IP, DNS, HTTP, VPC",
            "Cloud storage: S3 / Blob storage",
            "Compute: launch an EC2 virtual machine",
            "Docker containers",
            "Kubernetes basics",
            "Cloud security and IAM"
        ]
    },
    {
        id: "ds",
        title: "Data Science",
        subtitle: "The Python data toolkit from the DS lab.",
        topics: [
            "Python fundamentals",
            "NumPy arrays",
            "Pandas: reading and writing files",
            "Data cleaning and preprocessing",
            "Matplotlib and Seaborn plotting",
            "Statistics: distributions and histograms",
            "Time series analysis",
            "SQLite and REST APIs with Requests"
        ]
    },
    {
        id: "fullstack",
        title: "Full Stack Web",
        subtitle: "What the Full Stack Development role needs.",
        topics: [
            "HTML and semantic markup",
            "CSS layout: flexbox and grid",
            "JavaScript (ES6+)",
            "React",
            "Node.js and Express",
            "REST API design",
            "SQL and MongoDB",
            "Authentication (JWT, OAuth)",
            "Deploying to the cloud"
        ]
    },
    {
        id: "devtools",
        title: "Developer tools",
        subtitle: "Daily tools for any engineering job.",
        topics: [
            "Git and GitHub",
            "VS Code workflow",
            "Jupyter Notebook",
            "Writing unit tests",
            "CI/CD with GitHub Actions",
            "Data structures and algorithms practice"
        ]
    }
];

const CAREER_STAGES = [
    {
        id: "stage1",
        badge: "STAGE 1",
        title: "Internship",
        summary: "Real projects, mentors and first industry experience.",
        role: "Software / Cloud & Data Intern",
        worksAcross: "Codebases · Code Reviews · Agile Sprints",
        experience: "Student / Pre-grad (2 – 6 months)",
        stacks: "Python · JavaScript · Git · SQL",
        description: "An internship bridges classroom fundamentals with production engineering. You work alongside experienced engineers, ship scoped features or data scripts, write clean pull requests, and learn team workflows.",
        responsibilities: [
            "Implement small features and bug fixes in existing repositories",
            "Write Python scripts for data preprocessing, analytics, or automation",
            "Collaborate with mentors through Git branches and pull requests",
            "Document API endpoints, lab experiments, and test results",
            "Participate in daily standups and sprint retrospectives"
        ],
        technologies: {
            "Core": ["Python", "HTML5", "CSS3", "JavaScript", "SQL"],
            "Data & Cloud": ["Pandas", "NumPy", "Linux CLI", "AWS Basics"],
            "Tools": ["Git & GitHub", "VS Code", "Jupyter Notebook", "Postman"]
        }
    },
    {
        id: "stage2",
        badge: "STAGE 2",
        title: "Software Engineer (SE)",
        summary: "Full-time engineering role: design, build, test and ship.",
        role: "Software Engineer",
        worksAcross: "Services · APIs · Automated Testing · Production",
        experience: "0 – 2 years (entry level)",
        stacks: "Java / Node.js / Python · SQL · Cloud",
        description: "A Software Engineer designs reliable backend services, clean interfaces, and automated tests. You take ownership of modules from technical design through deployment and monitoring.",
        responsibilities: [
            "Design modular, maintainable services and clean data models",
            "Build scalable APIs and integrate relational or NoSQL databases",
            "Write unit and integration tests for high code reliability",
            "Debug production issues and optimize query/runtime performance",
            "Collaborate in code reviews and CI/CD release pipelines"
        ],
        technologies: {
            "Languages": ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
            "Backend & Cloud": ["Node.js", "Spring Boot", "Docker", "AWS", "REST"],
            "Testing & Tools": ["Git & GitHub", "JUnit", "PyTest", "Jest", "Jira"]
        }
    },
    {
        id: "stage3",
        badge: "STAGE 3",
        title: "Full Stack Development",
        summary: "Own features end to end, from UI to database to cloud.",
        role: "Full Stack Developer",
        worksAcross: "Frontend · Backend · Database · Cloud",
        experience: "0 – 3 years (entry to mid)",
        stacks: "MERN · MEAN · Java Spring + React",
        description: "A Full Stack Developer builds complete web applications, from the user interface in the browser to the server, APIs and database behind it.\nThey turn product requirements into working features, deploy them to the cloud, and keep them fast, secure and reliable.\nThey work with designers, product managers, QA and other engineers in an agile team.",
        responsibilities: [
            "Build responsive, accessible user interfaces from designs",
            "Design and develop REST or GraphQL APIs and server-side logic",
            "Model databases and write efficient queries",
            "Integrate authentication, payments and third-party services",
            "Write unit and integration tests; take part in code reviews",
            "Deploy with CI/CD to cloud platforms and monitor applications",
            "Fix bugs, improve performance and document the code"
        ],
        technologies: {
            "Frontend": ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Angular", "Tailwind CSS"],
            "Backend": ["Node.js", "Express", "Java Spring Boot", "Python Django / Flask", "REST", "GraphQL"],
            "Databases": ["MySQL", "PostgreSQL", "MongoDB", "Redis"],
            "Cloud & DevOps": ["AWS", "Azure", "Docker", "Kubernetes", "GitHub Actions", "Nginx"],
            "Tools": ["Git & GitHub", "VS Code", "Postman", "Jira", "Figma"],
            "Testing": ["Jest", "Cypress", "JUnit", "PyTest"]
        }
    }
];

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
}

/* ================= HACKATHONS LOGIC ================= */

function getHackathons() {
    try {
        return JSON.parse(localStorage.getItem("ds_hackathons_log") || "[]");
    } catch (e) {
        return [];
    }
}

function saveHackathons(list) {
    localStorage.setItem("ds_hackathons_log", JSON.stringify(list));
}

function toggleHackathonForm() {
    const form = document.getElementById("hackathonFormCard");
    if (form) form.classList.toggle("open");
}

function addHackathonEntry(event) {
    event.preventDefault();
    const name = document.getElementById("hackName").value.trim();
    const date = document.getElementById("hackDate").value;
    const result = document.getElementById("hackResult").value;
    const role = document.getElementById("hackRole").value.trim();
    const link = document.getElementById("hackLink").value.trim();
    const built = document.getElementById("hackBuilt").value.trim();

    if (!name) {
        alert("Please enter the hackathon name.");
        return;
    }

    const list = getHackathons();
    list.unshift({
        id: Date.now(),
        name: name,
        date: date || "Date not set",
        result: result,
        role: role || "Solo / Team Member",
        link: link,
        built: built || "No project summary added."
    });
    saveHackathons(list);

    event.target.reset();
    toggleHackathonForm();
    renderHackathonLog();
}

function deleteHackathonEntry(id) {
    const list = getHackathons().filter(function (item) { return item.id !== id; });
    saveHackathons(list);
    renderHackathonLog();
}

function renderHackathonLog() {
    const container = document.getElementById("hackathonLogList");
    if (!container) return;

    const list = getHackathons();
    if (list.length === 0) {
        container.innerHTML =
            '<div class="empty-state">' +
            '<strong>No hackathons logged yet</strong>' +
            '<span>Use “+ Add a hackathon” above to record your first event.</span>' +
            "</div>";
        return;
    }

    container.innerHTML = '<div class="hackathon-log-grid">' +
        list.map(function (item) {
            const safeLink = item.link
                ? '<a class="primary-btn" href="' + escapeHtml(item.link) + '" target="_blank" rel="noopener noreferrer">Open Link →</a>'
                : "";
            return (
                '<div class="log-card">' +
                '<div>' +
                '<span class="meta-pill">' + escapeHtml(item.result) + " · " + escapeHtml(item.date) + "</span>" +
                "<h3>" + escapeHtml(item.name) + "</h3>" +
                '<p><strong>Team / role:</strong> ' + escapeHtml(item.role) + "<br>" + escapeHtml(item.built) + "</p>" +
                "</div>" +
                '<div class="card-footer-row">' +
                safeLink +
                '<button class="secondary-btn" onclick="deleteHackathonEntry(' + item.id + ')">Remove</button>' +
                "</div>" +
                "</div>"
            );
        }).join("") +
        "</div>";
}

function initHackathonsSection() {
    const sec = document.getElementById("hackathons");
    if (!sec) return;

    sec.innerHTML =
        '<div class="page-title">' +
        "<span>🏆 Competitions</span>" +
        "<h1>Hackathons</h1>" +
        "<p>Competitions I am preparing for, and a log of the ones I have taken part in.</p>" +
        "</div>" +
        '<div class="sub-toolbar">' +
        "<div><h2>My participation log</h2><p>Entries are saved in this browser only.</p></div>" +
        '<button class="primary-btn" onclick="toggleHackathonForm()">+ Add a hackathon</button>' +
        "</div>" +
        '<div id="hackathonFormCard" class="form-card">' +
        '<form onsubmit="addHackathonEntry(event)">' +
        '<div class="form-grid">' +
        '<div class="form-field"><label>Hackathon name</label><input id="hackName" type="text" placeholder="e.g. Smart India Hackathon" required></div>' +
        '<div class="form-field"><label>Date</label><input id="hackDate" type="date"></div>' +
        '<div class="form-field"><label>Result</label><select id="hackResult"><option value="Participated">Participated</option><option value="Finalist">Finalist</option><option value="Winner">Winner</option><option value="Runner-up">Runner-up</option></select></div>' +
        '<div class="form-field"><label>Team / role</label><input id="hackRole" type="text" placeholder="e.g. Team Lead / Backend"></div>' +
        '<div class="form-field full"><label>Link (optional)</label><input id="hackLink" type="url" placeholder="https://..."></div>' +
        '<div class="form-field full"><label>What we built</label><textarea id="hackBuilt" placeholder="Describe your prototype, tech stack, and impact..."></textarea></div>' +
        "</div>" +
        '<div class="form-actions">' +
        '<button class="primary-btn" type="submit">Save hackathon</button>' +
        '<button class="secondary-btn" type="button" onclick="toggleHackathonForm()">Cancel</button>' +
        "</div>" +
        '<p class="helper-note">Entries are saved in this browser only.</p>' +
        "</form>" +
        "</div>" +
        '<div id="hackathonLogList"></div>' +
        '<div class="sub-toolbar"><div><h2>Hackathons to target</h2><p>Well-known events for engineering students. Check each site for this year\'s dates.</p></div></div>' +
        '<div class="target-grid">' +
        TARGET_HACKATHONS.map(function (h) {
            return (
                '<div class="target-card">' +
                '<div><span class="meta-pill">' + escapeHtml(h.tag) + "</span>" +
                "<h3>" + escapeHtml(h.name) + "</h3>" +
                "<p>" + escapeHtml(h.desc) + "</p></div>" +
                '<a class="primary-btn" href="' + escapeHtml(h.url) + '" target="_blank" rel="noopener noreferrer">Visit Site →</a>' +
                "</div>"
            );
        }).join("") +
        "</div>";

    renderHackathonLog();
}

/* ================= PROJECTS LOGIC ================= */

function getCustomProjects() {
    try {
        return JSON.parse(localStorage.getItem("ds_custom_projects") || "[]");
    } catch (e) {
        return [];
    }
}

function saveCustomProjects(list) {
    localStorage.setItem("ds_custom_projects", JSON.stringify(list));
}

function toggleProjectForm() {
    const form = document.getElementById("projectFormCard");
    if (form) form.classList.toggle("open");
}

function addCustomProject(event) {
    event.preventDefault();
    const title = document.getElementById("projTitle").value.trim();
    const tagsRaw = document.getElementById("projTags").value.trim();
    const desc = document.getElementById("projDesc").value.trim();
    const link = document.getElementById("projLink").value.trim();

    if (!title) {
        alert("Please enter a project title.");
        return;
    }

    const tags = tagsRaw ? tagsRaw.split(",").map(function (t) { return t.trim(); }).filter(Boolean) : ["Project"];
    const list = getCustomProjects();
    list.unshift({
        id: Date.now(),
        title: title,
        tags: tags,
        desc: desc || "Custom engineering project.",
        url: link
    });
    saveCustomProjects(list);
    event.target.reset();
    toggleProjectForm();
    renderCustomProjects();
}

function deleteCustomProject(id) {
    const list = getCustomProjects().filter(function (p) { return p.id !== id; });
    saveCustomProjects(list);
    renderCustomProjects();
}

function renderCustomProjects() {
    const container = document.getElementById("customProjectsList");
    if (!container) return;

    const list = getCustomProjects();
    if (list.length === 0) {
        container.innerHTML =
            '<div class="empty-state"><strong>No extra projects added yet</strong><span>Click “+ Add a project” to add your own builds.</span></div>';
        return;
    }

    container.innerHTML = '<div class="project-grid">' +
        list.map(function (p) {
            const tagsHtml = p.tags.map(function (t) { return "<span>" + escapeHtml(t) + "</span>"; }).join("");
            const openBtn = p.url
                ? '<a class="primary-btn" href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener noreferrer">Open →</a>'
                : "";
            return (
                '<div class="project-card">' +
                '<div><div class="tech-tags">' + tagsHtml + "</div>" +
                "<h3>" + escapeHtml(p.title) + "</h3>" +
                "<p>" + escapeHtml(p.desc) + "</p></div>" +
                '<div class="card-footer-row">' + openBtn +
                '<button class="secondary-btn" onclick="deleteCustomProject(' + p.id + ')">Remove</button></div>' +
                "</div>"
            );
        }).join("") +
        "</div>";
}

function initProjectsSection() {
    const sec = document.getElementById("projects");
    if (!sec) return;

    const cardsHtml = BUILTIN_PROJECTS.map(function (p) {
        const tagsHtml = p.tags.map(function (t) { return "<span>" + escapeHtml(t) + "</span>"; }).join("");
        const actionBtn = p.actionType === "link"
            ? '<a class="primary-btn" href="' + escapeHtml(p.url) + '">Open →</a>'
            : '<button class="primary-btn" onclick="openMiniProject(\'' + p.tool + '\')">Open →</button>';

        return (
            '<div class="project-card">' +
            '<div><div class="tech-tags">' + tagsHtml + "</div>" +
            "<h3>" + escapeHtml(p.title) + "</h3>" +
            "<p>" + escapeHtml(p.desc) + "</p></div>" +
            '<div class="card-footer-row">' + actionBtn + "</div>" +
            "</div>"
        );
    }).join("");

    sec.innerHTML =
        '<div class="page-title">' +
        "<span>🛠️ Portfolio</span>" +
        "<h1>Projects</h1>" +
        "<p>Things I have built, from the lab manual websites to small tools.</p>" +
        "</div>" +
        '<div class="project-grid">' + cardsHtml + "</div>" +
        '<div class="sub-toolbar">' +
        "<div><h2>More projects</h2><p>Saved in this browser.</p></div>" +
        '<button class="primary-btn" onclick="toggleProjectForm()">+ Add a project</button>' +
        "</div>" +
        '<div id="projectFormCard" class="form-card">' +
        '<form onsubmit="addCustomProject(event)">' +
        '<div class="form-grid">' +
        '<div class="form-field"><label>Project title</label><input id="projTitle" type="text" placeholder="e.g. Cloud Cost Calculator" required></div>' +
        '<div class="form-field"><label>Tech tags (comma separated)</label><input id="projTags" type="text" placeholder="HTML, CSS, JavaScript"></div>' +
        '<div class="form-field full"><label>Project link (optional)</label><input id="projLink" type="url" placeholder="https://github.com/..."></div>' +
        '<div class="form-field full"><label>Description</label><textarea id="projDesc" placeholder="What does this project do?"></textarea></div>' +
        "</div>" +
        '<div class="form-actions">' +
        '<button class="primary-btn" type="submit">Save project</button>' +
        '<button class="secondary-btn" type="button" onclick="toggleProjectForm()">Cancel</button>' +
        "</div>" +
        "</form>" +
        "</div>" +
        '<div id="customProjectsList"></div>';

    renderCustomProjects();
}

/* ================= MINI PROJECT MODAL (CLOCK, TIMER, TRACKER) ================= */

let clockInterval = null;
let timerInterval = null;
let timerSeconds = 25 * 60;

function ensureMiniModal() {
    let modal = document.getElementById("miniToolModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "miniToolModal";
        modal.className = "mini-tool-modal";
        modal.innerHTML = '<div class="mini-tool-box" id="miniToolContent"></div>';
        modal.addEventListener("click", function (e) {
            if (e.target === modal) closeMiniProject();
        });
        document.body.appendChild(modal);
    }
    return modal;
}

function closeMiniProject() {
    if (clockInterval) { clearInterval(clockInterval); clockInterval = null; }
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    const modal = document.getElementById("miniToolModal");
    if (modal) modal.classList.remove("open");
}

function openMiniProject(tool) {
    const modal = ensureMiniModal();
    const box = document.getElementById("miniToolContent");
    if (clockInterval) clearInterval(clockInterval);
    if (timerInterval) clearInterval(timerInterval);

    if (tool === "clock") {
        box.innerHTML =
            "<h3>🕒 Live Clock</h3>" +
            '<div id="miniClockTime" style="font-size:34px;font-weight:800;color:#155eef;margin:14px 0;"></div>' +
            '<div id="miniClockDate" style="font-size:14px;color:#444;margin-bottom:20px;"></div>' +
            '<button class="primary-btn" onclick="closeMiniProject()">Close</button>';
        function tickClock() {
            const now = new Date();
            const tEl = document.getElementById("miniClockTime");
            const dEl = document.getElementById("miniClockDate");
            if (tEl) tEl.textContent = now.toLocaleTimeString();
            if (dEl) dEl.textContent = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
        }
        tickClock();
        clockInterval = setInterval(tickClock, 1000);
    } else if (tool === "timer") {
        timerSeconds = 25 * 60;
        const todayKey = "ds_timer_sessions_" + new Date().toISOString().slice(0, 10);
        const count = parseInt(localStorage.getItem(todayKey) || "0", 10);
        box.innerHTML =
            "<h3>⏱️ Study Timer</h3>" +
            '<div id="miniTimerDisplay" style="font-size:38px;font-weight:800;color:#e60023;margin:12px 0;">25:00</div>' +
            '<p style="font-size:13px;color:#444;margin-bottom:14px;">Completed sessions today: <strong id="miniTimerCount">' + count + "</strong></p>" +
            '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">' +
            '<button class="primary-btn" onclick="startMiniTimer()">Start</button>' +
            '<button class="secondary-btn" onclick="resetMiniTimer()">Reset</button>' +
            '<button class="secondary-btn" onclick="completeMiniSession()">+1 Done</button>' +
            "</div>" +
            '<button class="secondary-btn" onclick="closeMiniProject()">Close</button>';
    } else if (tool === "tracker") {
        const checked = getCheckedSkills();
        const total = SKILL_TRACKS.reduce(function (sum, t) { return sum + t.topics.length; }, 0);
        const done = Object.keys(checked).filter(function (k) { return checked[k]; }).length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        box.innerHTML =
            "<h3>📈 Lab &amp; Skill Progress Tracker</h3>" +
            '<div style="font-size:36px;font-weight:800;color:#155eef;margin:12px 0;">' + pct + "%</div>" +
            '<p style="font-size:13px;color:#444;margin-bottom:18px;">' + done + " of " + total + " topics completed across 4 tracks.</p>" +
            '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
            '<button class="primary-btn" onclick="closeMiniProject();showSection(\'skills\')">Open Skills Tracker →</button>' +
            '<button class="secondary-btn" onclick="closeMiniProject()">Close</button>' +
            "</div>";
    }

    modal.classList.add("open");
}

function formatTimer(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return m + ":" + s;
}

function startMiniTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(function () {
        if (timerSeconds > 0) {
            timerSeconds--;
            const el = document.getElementById("miniTimerDisplay");
            if (el) el.textContent = formatTimer(timerSeconds);
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            completeMiniSession();
        }
    }, 1000);
}

function resetMiniTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    timerSeconds = 25 * 60;
    const el = document.getElementById("miniTimerDisplay");
    if (el) el.textContent = formatTimer(timerSeconds);
}

function completeMiniSession() {
    const todayKey = "ds_timer_sessions_" + new Date().toISOString().slice(0, 10);
    const next = parseInt(localStorage.getItem(todayKey) || "0", 10) + 1;
    localStorage.setItem(todayKey, String(next));
    const el = document.getElementById("miniTimerCount");
    if (el) el.textContent = String(next);
}

/* ================= SKILLS LOGIC ================= */

function getCheckedSkills() {
    try {
        return JSON.parse(localStorage.getItem("ds_skills_progress") || "{}");
    } catch (e) {
        return {};
    }
}

function saveCheckedSkills(map) {
    localStorage.setItem("ds_skills_progress", JSON.stringify(map));
}

function toggleSkillTopic(key, isChecked) {
    const map = getCheckedSkills();
    map[key] = isChecked;
    saveCheckedSkills(map);
    updateSkillsUI();
}

function updateSkillsUI() {
    const map = getCheckedSkills();
    let totalTopics = 0;
    let totalDone = 0;
    let certsEarned = 0;

    SKILL_TRACKS.forEach(function (track) {
        let trackDone = 0;
        track.topics.forEach(function (_, idx) {
            totalTopics++;
            const key = track.id + "_" + idx;
            const checked = !!map[key];
            if (checked) {
                trackDone++;
                totalDone++;
            }
            const labelEl = document.getElementById("skill-label-" + key);
            if (labelEl) {
                labelEl.classList.toggle("done", checked);
            }
        });

        const countEl = document.getElementById("track-count-" + track.id);
        if (countEl) countEl.textContent = trackDone + "/" + track.topics.length;

        const barEl = document.getElementById("track-bar-" + track.id);
        if (barEl) barEl.style.width = Math.round((trackDone / track.topics.length) * 100) + "%";

        const certEl = document.getElementById("track-cert-" + track.id);
        const earned = trackDone === track.topics.length;
        if (earned) certsEarned++;
        if (certEl) certEl.classList.toggle("earned", earned);
    });

    const pct = totalTopics ? Math.round((totalDone / totalTopics) * 100) : 0;
    const pctEl = document.getElementById("skillsOverallPct");
    const doneEl = document.getElementById("skillsTopicsCount");
    const certTotalEl = document.getElementById("skillsCertsCount");
    if (pctEl) pctEl.textContent = pct + "%";
    if (doneEl) doneEl.textContent = totalDone + "/" + totalTopics;
    if (certTotalEl) certTotalEl.textContent = String(certsEarned);
}

function initSkillsSection() {
    const sec = document.getElementById("skills");
    if (!sec) return;

    const map = getCheckedSkills();
    const tracksHtml = SKILL_TRACKS.map(function (track) {
        const itemsHtml = track.topics.map(function (topic, idx) {
            const key = track.id + "_" + idx;
            const checkedAttr = map[key] ? " checked" : "";
            return (
                '<label id="skill-label-' + key + '" class="topic-check-item">' +
                '<input type="checkbox"' + checkedAttr + ' onchange="toggleSkillTopic(\'' + key + '\', this.checked)">' +
                "<span>" + escapeHtml(topic) + "</span>" +
                "</label>"
            );
        }).join("");

        return (
            '<div class="skill-track-card">' +
            '<div class="track-header">' +
            "<div><h3>" + escapeHtml(track.title) + "</h3><p>" + escapeHtml(track.subtitle) + "</p></div>" +
            '<span class="track-count" id="track-count-' + track.id + '">0/' + track.topics.length + "</span>" +
            "</div>" +
            '<div class="track-bar"><div class="track-bar-fill" id="track-bar-' + track.id + '"></div></div>' +
            '<div class="topic-checklist">' + itemsHtml + "</div>" +
            '<div class="cert-banner" id="track-cert-' + track.id + '">🏅 Certificate earned for ' + escapeHtml(track.title) + "!</div>" +
            "</div>"
        );
    }).join("");

    sec.innerHTML =
        '<div class="page-title">' +
        "<span>🎯 Skill Tracks &amp; Certificates</span>" +
        "<h1>Skills</h1>" +
        "<p>Learning tracks for cloud, data and full stack work. Tick topics as you finish them; progress is saved in this browser.</p>" +
        "</div>" +
        '<div class="sub-toolbar"><div><h2>Certificates</h2></div></div>' +
        '<div class="stats-grid">' +
        '<div class="stat-card"><div class="stat-icon blue">📊</div><div><h3 id="skillsOverallPct">0%</h3><p>Overall progress</p></div></div>' +
        '<div class="stat-card"><div class="stat-icon green">✅</div><div><h3 id="skillsTopicsCount">0/32</h3><p>Topics completed</p></div></div>' +
        '<div class="stat-card"><div class="stat-icon purple">📚</div><div><h3>' + SKILL_TRACKS.length + '</h3><p>Learning tracks</p></div></div>' +
        '<div class="stat-card"><div class="stat-icon orange">🏅</div><div><h3 id="skillsCertsCount">0</h3><p>Certificates earned</p></div></div>' +
        "</div>" +
        '<div class="skills-tracks-grid">' + tracksHtml + "</div>";

    updateSkillsUI();
}

/* ================= CAREER LOGIC ================= */

function selectCareerStage(stageId) {
    const stage = CAREER_STAGES.find(function (s) { return s.id === stageId; }) || CAREER_STAGES[2];

    document.querySelectorAll(".stage-card").forEach(function (card) {
        card.classList.toggle("active-stage", card.dataset.stage === stage.id);
    });

    const detailBox = document.getElementById("careerDetailPanel");
    if (!detailBox) return;

    const descHtml = stage.description.split("\n").map(function (line) {
        return "<p>" + escapeHtml(line) + "</p>";
    }).join("");

    const respHtml = stage.responsibilities.map(function (item) {
        return "<li>" + escapeHtml(item) + "</li>";
    }).join("");

    const techGroupsHtml = Object.keys(stage.technologies).map(function (groupName) {
        const chips = stage.technologies[groupName].map(function (t) {
            return "<span>" + escapeHtml(t) + "</span>";
        }).join("");
        return (
            '<div class="tech-group-card">' +
            "<h4>" + escapeHtml(groupName) + "</h4>" +
            '<div class="tech-tags">' + chips + "</div>" +
            "</div>"
        );
    }).join("");

    detailBox.innerHTML =
        '<h2 style="color:#b88600;font-size:24px;">' + escapeHtml(stage.title) + "</h2>" +
        '<div class="career-meta-grid">' +
        '<div class="detail-item"><span>Role</span><strong>' + escapeHtml(stage.role) + "</strong></div>" +
        '<div class="detail-item"><span>Works across</span><strong>' + escapeHtml(stage.worksAcross) + "</strong></div>" +
        '<div class="detail-item"><span>Experience</span><strong>' + escapeHtml(stage.experience) + "</strong></div>" +
        '<div class="detail-item"><span>Common stacks</span><strong>' + escapeHtml(stage.stacks) + "</strong></div>" +
        "</div>" +
        '<div class="career-block">' +
        '<span class="career-num">01</span><h3>Job description</h3>' +
        descHtml +
        "</div>" +
        '<div class="career-block">' +
        '<span class="career-num">02</span><h3>Roles and responsibilities</h3>' +
        "<ul>" + respHtml + "</ul>" +
        "</div>" +
        '<div class="career-block">' +
        '<span class="career-num">03</span><h3>Technologies</h3>' +
        '<div class="tech-stack-groups">' + techGroupsHtml + "</div>" +
        "</div>";
}

function initCareerSection() {
    const sec = document.getElementById("career");
    if (!sec) return;

    const stagesHtml = CAREER_STAGES.map(function (s) {
        return (
            '<button class="stage-card" data-stage="' + s.id + '" onclick="selectCareerStage(\'' + s.id + '\')">' +
            '<span class="stage-badge">' + escapeHtml(s.badge) + "</span>" +
            "<h3>" + escapeHtml(s.title) + "</h3>" +
            "<p>" + escapeHtml(s.summary) + "</p>" +
            "</button>"
        );
    }).join("");

    sec.innerHTML =
        '<div class="page-title">' +
        "<span>🚀 Roadmap</span>" +
        "<h1>Career path</h1>" +
        "<p>The route I am following, one stage at a time. Select a stage to see what it involves.</p>" +
        "</div>" +
        '<div class="career-stages-grid">' + stagesHtml + "</div>" +
        '<div id="careerDetailPanel" class="career-detail-box"></div>';

    selectCareerStage("stage3");
}

document.addEventListener("DOMContentLoaded", function () {
    initHackathonsSection();
    initProjectsSection();
    initSkillsSection();
    initCareerSection();
});
