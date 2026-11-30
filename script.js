/* Load the content stored in data.json */
fetch("data.json")
    .then(response => {
        if (!response.ok) throw new Error("Could not load data.json");
        return response.json();
    })
    .then(data => {
        const courses = data.courses;
        const faculty = data.faculty;
        const research = data.research;
        const notices = data.notices;

    /* ==================================
       DYNAMIC COURSE GENERATION
    ================================== */

    const courseContainer =
        document.getElementById("courseContainer");

    function displayCourses() {

        courseContainer.innerHTML = courses.map(course => `

            <div class="card">

                <div class="card-icon">${course.icon}</div>

                <h3>${course.name}</h3>

                <p>${course.description}</p>

            </div>

        `).join("");

    }

    displayCourses();


    /* ==================================
       DYNAMIC FACULTY GENERATION
    ================================== */

    const facultyContainer =
        document.getElementById("facultyContainer");

    function displayFaculty() {

        facultyContainer.innerHTML = faculty.map(member => `

            <div class="faculty-card">

                <img
                    src="${member.image}"
                    alt="${member.name}"
                    onerror="this.onerror=null;this.src='https://placehold.co/125x125/eaf1ff/082b59?text=Faculty';">

                <h3>${member.name}</h3>

                <p>${member.designation}</p>

                <p>${member.department}</p>

                <p>
                    <a href="mailto:${member.email}">
                        ${member.email}
                    </a>
                </p>

            </div>

        `).join("");

    }

    displayFaculty();


    /* ==================================
       DYNAMIC RESEARCH GENERATION
    ================================== */

    const researchContainer =
        document.getElementById("researchContainer");

    function displayResearch() {

        researchContainer.innerHTML = research.map(item => `

            <div class="card">

                <div class="card-icon">${item.icon}</div>

                <h3>${item.name}</h3>

                <p>${item.description}</p>

            </div>

        `).join("");

    }

    displayResearch();


    /* ==================================
       DYNAMIC NOTICE GENERATION
    ================================== */

    const noticeContainer =
        document.getElementById("noticeContainer");

    const searchInput =
        document.getElementById("searchNotice");

    function displayNotices(search = "") {

        const filteredNotices = notices.filter(notice =>

            notice.title.toLowerCase().includes(search.toLowerCase()) ||

            notice.category.toLowerCase().includes(search.toLowerCase())

        );

        if (filteredNotices.length === 0) {

            noticeContainer.innerHTML =
                '<p class="no-result">No announcements found.</p>';

            return;

        }

        noticeContainer.innerHTML = filteredNotices.map(notice => `

            <div class="notice-item">

                <h3>📢 ${notice.title}</h3>

                <small>
                    ${notice.category} | ${notice.date}
                </small>

            </div>

        `).join("");

    }

    displayNotices();

    /* RUNNING ANNOUNCEMENTS - uses the same notices array above */
    function displayRunningNotices() {
        const runningText = document.getElementById("runningNoticeText");

        const announcementText = notices
            .map(notice => "📢 " + notice.title)
            .join("     |     ");

        if (runningText && announcementText) {
            runningText.textContent =
                announcementText + "     |     " + announcementText;
        }
    }

    displayRunningNotices();

    searchInput.addEventListener("input", function() {

        displayNotices(this.value);

    });


    /* ==================================
       USER AND ADMIN LOGIN
    ================================== */

    let currentLoginType = "";

    function openLogin(type) {

        currentLoginType = type;

        document.getElementById("loginTitle").textContent =
            type + " Login";

        document.getElementById("loginMessage").textContent = "";

        document.getElementById("loginMessage").style.color =
            "#1259a5";

        document.getElementById("loginForm").reset();

        document.getElementById("loginModal").style.display =
            "flex";

        document.getElementById("loginEmail").focus();

    }

    function closeLogin() {

        document.getElementById("loginModal").style.display =
            "none";

    }

    // Close popup when clicking outside
    window.addEventListener("click", function(event) {

        const modal = document.getElementById("loginModal");

        if (event.target === modal) {
            closeLogin();
        }

    });

    // Close popup using Escape key
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {
            closeLogin();
        }

    });

    // Login form submission
    document.getElementById("loginForm").addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const email =
                document.getElementById("loginEmail").value;

            const password =
                document.getElementById("loginPassword").value;

            const message =
                document.getElementById("loginMessage");

            /*
              FRONTEND DEMONSTRATION ONLY.

              Connect this form to a secure backend
              for real user/admin authentication.

              Never validate passwords or administrator
              permissions using frontend JavaScript alone.
            */

            if (!email || !password) {

                message.style.color = "red";
                message.textContent =
                    "Please enter your email and password.";

                return;
            }

            message.style.color = "#1259a5";

            message.textContent =
                currentLoginType +
                " login interface is ready. Backend authentication is required.";

        }
    );


    /* ==================================
       CURRENT YEAR
    ================================== */

    document.getElementById("year").textContent =
        new Date().getFullYear();


    /* ==================================
       BACK TO TOP BUTTON
    ================================== */

    const topButton =
        document.getElementById("topButton");

    window.addEventListener("scroll", () => {

        topButton.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* ==================================
       ACTIVE NAVIGATION
    ================================== */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav a");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    );

                });

            }

        });

    }, {
        threshold: 0.25
    });

    sections.forEach(section => {
        observer.observe(section);
    });


    /* ==================================
       WELCOME MESSAGE
    ================================== */

    console.log(
        "Welcome to OUTR School of Computer Sciences Website!"
    );
    })
    .catch(error => {
        console.error("Website data could not be loaded:", error);
    });
