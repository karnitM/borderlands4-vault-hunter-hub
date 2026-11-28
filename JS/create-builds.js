/* BORDERLANDS 4 - CREATE BUILDS */

// Mobile navigation menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

// Create Build form
const buildForm = document.getElementById("create-build-form");
const loginStatus = document.getElementById("login-status");
const saveButton = buildForm.querySelector(".save-build-button");

let isLoggedIn = false;

// Check whether the user is logged in
async function checkLoginStatus() {
    try {
        const response = await fetch("/api/session", {
            credentials: "same-origin",
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Could not check login status");
        }

        const session = await response.json();

        if (!session.loggedIn) {
            alert("You must be logged in to create a build.");

            window.location.replace("login.html");
            return;
        }

        // Allow logged-in users to create builds
        isLoggedIn = true;
        loginStatus.hidden = true;
        buildForm.hidden = false;

    } catch (error) {
        console.error("Login check error:", error);

        loginStatus.textContent =
            "Unable to verify your login. Please refresh the page.";
    }
}

// Save Vault Hunter build to MySQL through the API
buildForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!isLoggedIn) {
        alert("You must be logged in to create a build.");
        window.location.href = "login.html";
        return;
    }

    const build = {
        build_name: document.getElementById("build-name").value.trim(),
        vault_hunter: document.getElementById("vault-hunter").value,
        main_weapon: document.getElementById("build-weapon").value.trim(),
        description: document.getElementById("build-description").value.trim()
    };

    try {
        saveButton.disabled = true;
        saveButton.textContent = "Saving Build...";

        const response = await fetch("/api/builds", {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(build)
        });

        const result = await response.json();

        if (response.status === 401) {
            alert("Your login session has expired. Please log in again.");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error(result.error || "Could not save build");
        }

        alert("Build saved successfully!");

        // Return to the Builds page
        window.location.href = "builds.html";

    } catch (error) {
        console.error("Error saving build:", error);
        alert("Error: " + error.message);

        saveButton.disabled = false;
        saveButton.textContent = "Save Build";
    }
});

// Check login when the page opens
checkLoginStatus();
