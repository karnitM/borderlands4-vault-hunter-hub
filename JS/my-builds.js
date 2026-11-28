/* BORDERLANDS 4 - MY BUILDS */

// Images for each Vault Hunter
const hunterImages = {
    Vex: "Images/hunters/vex.png",
    Rafa: "Images/hunters/rafa.png",
    Amon: "Images/hunters/amon.png",
    Harlowe: "Images/hunters/harlowe.png",
    C4SH: "Images/hunters/c4sh.png",
    Loveless: "Images/hunters/loveless.png"
};

// Retrieve builds belonging to the logged-in user
async function loadMyBuilds() {
    const buildsContainer = document.getElementById("saved-builds-list");

    if (!buildsContainer) {
        return;
    }

    try {
        const response = await fetch("/api/my-builds", {
            credentials: "same-origin",
            cache: "no-store"
        });

        if (response.status === 401) {
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Could not retrieve saved builds");
        }

        const builds = await response.json();

        buildsContainer.replaceChildren();

        if (builds.length === 0) {
            const message = document.createElement("p");
            message.textContent = "You have not created any builds yet.";
            buildsContainer.appendChild(message);
            return;
        }

        // Create a card for every saved build
        builds.forEach(function(build) {
            const card = document.createElement("article");
            card.className = "build-card";

            // Vault Hunter image
            const image = document.createElement("img");
            image.src = hunterImages[build.vault_hunter] || "";
            image.alt = build.vault_hunter + " character artwork";

            // Build name
            const name = document.createElement("h3");
            name.textContent = build.build_name;

            // Vault Hunter
            const hunter = document.createElement("p");
            hunter.className = "build-type";
            hunter.textContent = "Vault Hunter: " + build.vault_hunter;

            // Main weapon
            const weapon = document.createElement("p");
            weapon.textContent = "Main Weapon: " + build.main_weapon;

            // Build description
            const description = document.createElement("p");
            description.textContent = build.description;

            // Add content to build card
            card.appendChild(image);
            card.appendChild(name);
            card.appendChild(hunter);
            card.appendChild(weapon);
            card.appendChild(description);

            const actions = document.createElement("div");
            actions.className = "build-actions";

            // EDIT BUILD BUTTON
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "edit-build-button";
            editButton.textContent = "Edit Build";

            editButton.addEventListener("click", function() {
                window.location.href = "edit-build.html?id=" + build.id;
            });

            // DELETE BUILD BUTTON
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-build-button";
            deleteButton.textContent = "Delete Build";

            deleteButton.addEventListener("click", async function() {
                const confirmed = confirm(
                    "Are you sure you want to delete '" +
                    build.build_name + "'?"
                );

                if (!confirmed) {
                    return;
                }

                try {
                    deleteButton.disabled = true;

                    const response = await fetch(
                        "/api/builds/" + build.id,
                        {
                            method: "DELETE",
                            credentials: "same-origin"
                        }
                    );

                    const result = await response.json();

                    if (!response.ok) {
                        throw new Error(
                            result.error || "Failed to delete build"
                        );
                    }

                    alert("Build deleted successfully!");

                    // Refresh builds from MySQL
                    await loadMyBuilds();

                } catch (error) {
                    console.error("Error deleting build:", error);

                    alert(error.message);

                    deleteButton.disabled = false;
                }
            });

            actions.appendChild(editButton);
            actions.appendChild(deleteButton);
            card.appendChild(actions);

            // Display build card
            buildsContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading builds:", error);

        buildsContainer.replaceChildren();

        const message = document.createElement("p");
        message.textContent = "Unable to load your builds.";
        buildsContainer.appendChild(message);
    }
}

// Load builds when the page opens
loadMyBuilds();