/* BORDERLANDS 4 - USER AUTHENTICATION */

// Update navigation based on login status
async function updateNavigation() {
    const navLinks = document.querySelector(".nav-links");

    if (!navLinks) {
        return;
    }

    try {
        const response = await fetch("/api/session", {
            credentials: "same-origin",
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Could not check login session");
        }

        const session = await response.json();

        // Remove previously generated authentication elements
        navLinks.querySelectorAll(".nav-username, .logout-button, .nav-register, .nav-my-builds").forEach(function (element) {
            element.remove();
        });

        // Find the existing Login link
        let loginLink = Array.from(navLinks.querySelectorAll("a")).find(function (link) {
            return link.getAttribute("href") === "login.html";
        });

        if (session.loggedIn) {
            // Hide Login when the user is logged in
            if (loginLink) {
                loginLink.remove();
            }

            // Show My Builds when the user is logged in
            const myBuildsLink = document.createElement("a");
            myBuildsLink.href = "my-builds.html";
            myBuildsLink.textContent = "My Builds";
            myBuildsLink.className = "nav-my-builds";

            navLinks.appendChild(myBuildsLink);

            // Display the logged-in username
            const welcomeMessage = document.createElement("span");
            welcomeMessage.className = "nav-username";
            welcomeMessage.textContent = "Welcome, " + session.user.name;

            // Create Logout button
            const logoutButton = document.createElement("button");
            logoutButton.type = "button";
            logoutButton.className = "logout-button";
            logoutButton.textContent = "Logout";

            logoutButton.addEventListener("click", async function () {
                try {
                    logoutButton.disabled = true;

                    const response = await fetch("/api/logout", {
                        method: "POST",
                        credentials: "same-origin"
                    });

                    if (!response.ok) {
                        throw new Error("Logout failed");
                    }

                    alert("Logged out successfully!");

                    window.location.href = "login.html";

                } catch (error) {
                    console.error("Logout error:", error);
                    alert("Could not log out. Please try again.");

                    logoutButton.disabled = false;
                }
            });

            // Add username and Logout button
            navLinks.appendChild(welcomeMessage);
            navLinks.appendChild(logoutButton);

        } else {
            // Show Login when the user is logged out
            if (!loginLink) {
                loginLink = document.createElement("a");
                loginLink.href = "login.html";
                loginLink.textContent = "Login";

                navLinks.appendChild(loginLink);
            }

            // Show Register when the user is logged out
            const registerLink = document.createElement("a");
            registerLink.href = "register.html";
            registerLink.textContent = "Register";
            registerLink.className = "nav-register";

            navLinks.appendChild(registerLink);
        }

    } catch (error) {
        console.error("Authentication error:", error);
    }
}

// Check login session when page loads
updateNavigation();