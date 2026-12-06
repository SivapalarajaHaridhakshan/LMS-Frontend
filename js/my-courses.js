
// ========================================
// LEARNHUB - MY COURSES
// ========================================


// 1. CHECK STUDENT LOGIN
const currentUser = JSON.parse(
    sessionStorage.getItem("learnhubCurrentUser") || "null"
);

if (!currentUser) {
    window.location.replace("login.html");
}


// 2. LOGOUT FUNCTION
function logoutStudent() {
    sessionStorage.removeItem("learnhubCurrentUser");
    window.location.href = "home.html";
}

const sidebarLogout = document.getElementById("sidebarLogout");

if (sidebarLogout) {
    sidebarLogout.addEventListener("click", function (event) {
        event.preventDefault();
        logoutStudent();
    });
}


// 3. DISPLAY STUDENT PROFILE
if (currentUser) {

    const savedProfiles = JSON.parse(
        localStorage.getItem("learnhubProfiles") || "{}"
    );

    const studentName =
        savedProfiles[currentUser.email]?.name ||
        currentUser.name ||
        "Student";

    const nameElement = document.getElementById("studentName");
    const avatarElement = document.getElementById("studentAvatar");

    if (nameElement) {
        nameElement.textContent = studentName;
    }

    if (avatarElement) {

        const initials = studentName
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map(word => word[0].toUpperCase())
            .join("");

        avatarElement.textContent = initials || "S";
    }
}


// 4. GET ENROLLED COURSES
const myCourseGrid = document.getElementById("myCourseGrid");

if (myCourseGrid && currentUser) {

    const courses = JSON.parse(
        localStorage.getItem("learnhubMyCourses") || "[]"
    );

    myCourseGrid.innerHTML = "";


    // 5. DISPLAY EMPTY MESSAGE
    const emptyCourses = document.getElementById("emptyCourses");

    if (emptyCourses) {
        emptyCourses.hidden = courses.length !== 0;
    }


    // 6. DISPLAY COURSE CARDS
    courses.forEach(function (course) {

        // Calculate safe progress percentage
        const progress = Math.min(
            100,
            Math.max(0, Number(course.progress) || 0)
        );

        const completed = progress >= 100;


        // Main Card
        const card = document.createElement("article");
        card.className = "my-course-card";


        // Course Artwork
        const art = document.createElement("div");

        art.className =
            "my-course-art " + (course.art || "art-blue");

        art.textContent = course.icon || "📚";


        // Card Body
        const body = document.createElement("div");
        body.className = "my-course-body";


        // Course Category
        const tag = document.createElement("span");

        tag.className = "tag";
        tag.textContent = course.category || "Course";


        // Course Title
        const title = document.createElement("h3");

        title.textContent = course.title || "Untitled Course";


        // Course Description
        const description = document.createElement("p");

        description.className = "muted";

        description.textContent =
            course.description || "Continue learning and improve your skills.";


        // Course Status
        const status = document.createElement("span");

        status.className = completed
            ? "course-status completed"
            : "course-status";

        status.textContent = completed
            ? "Completed"
            : "In Progress";


        // Progress Label
        const progressLabel = document.createElement("div");

        progressLabel.className = "progress-label";


        const progressText = document.createElement("span");

        progressText.textContent = "Course Progress";


        const percentage = document.createElement("strong");

        percentage.textContent = progress + "%";


        progressLabel.append(
            progressText,
            percentage
        );


        // Progress Bar
        const track = document.createElement("div");

        track.className = "progress-track";


        const bar = document.createElement("span");

        bar.style.width = progress + "%";


        track.appendChild(bar);


        // Continue Learning Button
        const link = document.createElement("a");

        link.className = "btn btn-primary btn-full";

        link.href =
            "course-details.html?course=" +
            encodeURIComponent(course.id);


        link.textContent = completed
            ? "View Course"
            : "Continue Learning";


        // Add Elements to Card
        body.append(
            tag,
            title,
            description,
            status,
            progressLabel,
            track,
            link
        );

        card.append(
            art,
            body
        );

        myCourseGrid.appendChild(card);

    });


    // 7. CALCULATE COURSE STATISTICS
    const completedCount = courses.filter(function (course) {
        return Number(course.progress) >= 100;
    }).length;

    const activeCount = courses.length - completedCount;


    // 8. UPDATE STATISTICS
    const enrolledElement = document.getElementById("enrolledCount");

    const completedElement = document.getElementById("completedCount");

    const activeElement = document.getElementById("activeCount");


    if (enrolledElement) {
        enrolledElement.textContent = courses.length;
    }

    if (completedElement) {
        completedElement.textContent = completedCount;
    }

    if (activeElement) {
        activeElement.textContent = activeCount;
    }

}
