document.addEventListener("DOMContentLoaded", function () {
    
    // --- FITUR PROTEKSI LOGIN SINKRONISASI ---
    const page = window.location.pathname.split("/").pop();
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const currentUser = localStorage.getItem("currentUser");

    if (page === "index.html" || page === "") {
        if (!isLoggedIn || isLoggedIn !== "true") {
            window.location.href = "signin.html";
        } else if (currentUser) {
            const badge = document.getElementById("welcomeMessage");
            if (badge) badge.textContent = `Welcome back Dashboard, ${currentUser}!`;
        }
    }

    // --- AUTO HIGHLIGHT NAV-LINKS SAAT DI-SWIPE/SCROLL ---
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";
        
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 160) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((a) => {
            a.classList.remove("active");
            if (a.getAttribute("href") === `#${current}`) {
                a.classList.add("active");
            }
        });
    });
});