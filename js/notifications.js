


/* =================================
   LEARNHUB - NOTIFICATIONS
================================= */

// 1. CHECK STUDENT LOGIN

const currentUser = JSON.parse(
    sessionStorage.getItem("learnhubCurrentUser") || "null"
);

if (!currentUser || !currentUser.email) {
    window.location.replace("login.html");
}


// 2. INITIALIZE NOTIFICATIONS PAGE

if (currentUser && currentUser.email) {

    const notificationList = document.getElementById("notificationList");
    const emptyNotifications = document.getElementById("emptyNotifications");
    const notificationCount = document.getElementById("notificationCount");
    const markAllRead = document.getElementById("markAllRead");

    const filterButtons = document.querySelectorAll(".filter-btn");

    // Student profile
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
        avatarElement.textContent = studentName
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map(word => word[0].toUpperCase())
            .join("") || "S";
    }


    // 3. NOTIFICATION STORAGE

    const storageKey =
        "learnhubNotifications_" + currentUser.email;

    let notifications;

    try {
        notifications = JSON.parse(
            localStorage.getItem(storageKey) || "null"
        );

        if (!Array.isArray(notifications)) {
            notifications = null;
        }

    } catch (error) {
        notifications = null;
    }


    // 4. CREATE FIRST-TIME DEMO NOTIFICATIONS

    if (!notifications) {

        notifications = [
            {
                id: 1,
                title: "Welcome to LearnHub!",
                message: "Welcome! Start exploring courses and improve your skills.",
                icon: "🎉",
                date: new Date().toISOString(),
                read: false
            },
            {
                id: 2,
                title: "Continue Learning",
                message: "Continue your enrolled courses and complete your lessons.",
                icon: "📚",
                date: new Date().toISOString(),
                read: false
            },
            {
                id: 3,
                title: "Learning Reminder",
                message: "Spend some time today learning something new.",
                icon: "⏰",
                date: new Date().toISOString(),
                read: true
            }
        ];

        saveNotifications();
    }


    let activeFilter = "all";


    // 5. SAVE NOTIFICATIONS

    function saveNotifications() {

        localStorage.setItem(
            storageKey,
            JSON.stringify(notifications)
        );
    }


    // 6. DISPLAY NOTIFICATIONS

    function renderNotifications() {

        notificationList.innerHTML = "";

        const unreadCount = notifications.filter(
            notification => !notification.read
        ).length;

        notificationCount.textContent =
            `${notifications.length} notifications · ${unreadCount} unread`;

        const filteredNotifications = notifications.filter(notification => {

            if (activeFilter === "unread") {
                return !notification.read;
            }

            if (activeFilter === "read") {
                return notification.read;
            }

            return true;
        });


        emptyNotifications.hidden =
            filteredNotifications.length !== 0;


        filteredNotifications.forEach(notification => {

            const card = document.createElement("div");

            card.className =
                `notification-card ${notification.read ? "" : "unread"}`;


            // Notification icon
            const icon = document.createElement("div");

            icon.className = "notification-icon";
            icon.textContent = notification.icon || "📢";


            // Notification content
            const content = document.createElement("div");

            content.className = "notification-content";


            const title = document.createElement("h3");

            title.textContent = notification.title || "Notification";


            const message = document.createElement("p");

            message.textContent = notification.message || "";


            const dateElement = document.createElement("span");

            dateElement.className = "notification-date";

            const date = new Date(notification.date);

            dateElement.textContent = Number.isNaN(date.getTime())
                ? ""
                : date.toLocaleString();


            content.append(
                title,
                message,
                dateElement
            );


            // Notification actions
            const actions = document.createElement("div");

            actions.className = "notification-actions";


            const readButton = document.createElement("button");

            readButton.className = "read-notification";

            readButton.textContent =
                notification.read ? "Read" : "Mark read";


            readButton.addEventListener("click", () => {

                notification.read = true;

                saveNotifications();

                renderNotifications();
            });


            const deleteButton = document.createElement("button");

            deleteButton.className = "delete-notification";

            deleteButton.textContent = "Delete";


            deleteButton.addEventListener("click", () => {

                notifications = notifications.filter(
                    item => item.id !== notification.id
                );

                saveNotifications();

                renderNotifications();
            });


            actions.append(
                readButton,
                deleteButton
            );


            card.append(
                icon,
                content,
                actions
            );

            notificationList.appendChild(card);

        });

    }


    // 7. FILTER NOTIFICATIONS

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            activeFilter = button.dataset.filter;

            renderNotifications();
        });

    });


    // 8. MARK ALL AS READ

    if (markAllRead) {

        markAllRead.addEventListener("click", () => {

            notifications.forEach(notification => {
                notification.read = true;
            });

            saveNotifications();

            renderNotifications();
        });

    }


    // 9. LOGOUT

    function logoutStudent() {

        sessionStorage.removeItem("learnhubCurrentUser");

        window.location.href = "home.html";
    }


    document.getElementById("sidebarLogout")?.addEventListener(
        "click",
        function (event) {
            event.preventDefault();
            logoutStudent();
        }
    );


    // 10. LOAD PAGE

    renderNotifications();

}
