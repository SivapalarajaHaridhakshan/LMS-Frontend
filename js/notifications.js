
document.addEventListener("DOMContentLoaded", () => {

    const currentUser = JSON.parse(
        sessionStorage.getItem("learnhubCurrentUser") || "null"
    );

    if (!currentUser) {
        window.location.replace("login.html");
        return;
    }

    const notificationList = document.getElementById("notificationList");
    const emptyNotifications = document.getElementById("emptyNotifications");
    const notificationCount = document.getElementById("notificationCount");
    const markAllRead = document.getElementById("markAllRead");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const storageKey =
        "learnhubNotifications_" + currentUser.email;

    let notifications = JSON.parse(
        localStorage.getItem(storageKey) || "null"
    );

    // Add demo notifications only for the first visit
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

    function saveNotifications() {
        localStorage.setItem(
            storageKey,
            JSON.stringify(notifications)
        );
    }

    function renderNotifications() {

        notificationList.innerHTML = "";

        const unreadCount = notifications.filter(
            notification => !notification.read
        ).length;

        notificationCount.textContent =
            `${notifications.length} notifications · ${unreadCount} unread`;

        const filteredNotifications = notifications.filter(notification => {
            if (activeFilter === "unread") return !notification.read;
            if (activeFilter === "read") return notification.read;
            return true;
        });

        emptyNotifications.style.display =
            filteredNotifications.length === 0 ? "block" : "none";

        filteredNotifications.forEach(notification => {

            const card = document.createElement("div");

            card.className =
                `notification-card ${notification.read ? "" : "unread"}`;

            const date = new Date(notification.date);

            card.innerHTML = `
                <div class="notification-icon">
                    ${notification.icon}
                </div>

                <div class="notification-content">
                    <h3>${notification.title}</h3>
                    <p>${notification.message}</p>
                    <span class="notification-date">
                        ${date.toLocaleString()}
                    </span>
                </div>

                <div class="notification-actions">
                    <button class="read-notification">
                        ${notification.read ? "Read" : "Mark read"}
                    </button>

                    <button class="delete-notification">
                        Delete
                    </button>
                </div>
            `;

            card.querySelector(".read-notification").addEventListener(
                "click", () => {
                    notification.read = true;
                    saveNotifications();
                    renderNotifications();
                }
            );

            card.querySelector(".delete-notification").addEventListener(
                "click", () => {
                    notifications = notifications.filter(
                        item => item.id !== notification.id
                    );

                    saveNotifications();
                    renderNotifications();
                }
            );

            notificationList.appendChild(card);
        });
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            activeFilter = button.dataset.filter;

            renderNotifications();
        });
    });

    markAllRead.addEventListener("click", () => {

        notifications.forEach(notification => {
            notification.read = true;
        });

        saveNotifications();
        renderNotifications();
    });

    // Logout
    function logoutStudent() {
        sessionStorage.removeItem("learnhubCurrentUser");
        window.location.href = "login.html";
    }

    document.getElementById("logoutBtn")?.addEventListener(
        "click", logoutStudent
    );

    document.getElementById("sidebarLogout")?.addEventListener(
        "click", logoutStudent
    );

    renderNotifications();

});
