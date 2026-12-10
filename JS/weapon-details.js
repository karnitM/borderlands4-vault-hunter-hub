// Display a default message when information is missing
function getValue(value) {
    return value || "Not available";
}

// Convert database text into a list
function getList(value) {
    if (!value) {
        return ["Not available"];
    }

    return value.split(";").map(function (item) {
        return item.trim();
    }).filter(Boolean);
}

function displayList(elementId, items) {
    const container = document.getElementById(elementId);
    container.replaceChildren();

    const list = document.createElement("ul");

    items.forEach(function (item) {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        list.appendChild(listItem);
    });

    container.appendChild(list);
}

// Display all available weapon elements
function displayElements(container, value) {
    container.replaceChildren();

    const elements = String(value || "").split(",").map(function (element) {
        return element.trim();
    }).filter(Boolean);

    if (elements.length === 0) {
        container.textContent = "Not available";
        return;
    }

    elements.forEach(function (element) {
        const image = document.createElement("img");

        image.src = "Images/elements/" + element.toLowerCase() + ".svg";
        image.alt = element;
        image.title = element;
        image.className = "element-icon";

        container.appendChild(image);
    });
}

function displayWeapon(weapon) {
    document.getElementById("weapon-name").textContent = weapon.name;
    document.getElementById("red-text").textContent = getValue(weapon.red_text);

    const weaponSubtitle = document.getElementById("weapon-subtitle");

    weaponSubtitle.textContent =
        `${getValue(weapon.rarity)} | ${getValue(weapon.weapon_type)} | ${getValue(weapon.manufacturer)}`;

    weaponSubtitle.className =
        `weapon-subtitle ${getValue(weapon.rarity).toLowerCase()}`;

    const weaponImage = document.getElementById("weapon-image");

    weaponImage.onerror = function () {
        weaponImage.hidden = true;
    };

    weaponImage.src = weapon.image || "";
    weaponImage.alt = weapon.name;
    weaponImage.hidden = !weapon.image;

    document.getElementById("weapon-type").textContent = getValue(weapon.weapon_type);
    document.getElementById("weapon-manufacturer").textContent = getValue(weapon.manufacturer);
    document.getElementById("weapon-rarity").textContent = getValue(weapon.rarity);
    displayElements(document.getElementById("weapon-element"), weapon.element);

    document.getElementById("weapon-ability").textContent = getValue(weapon.ability);

    document.getElementById("weapon-damage").textContent = getValue(weapon.damage);
    document.getElementById("weapon-accuracy").textContent = getValue(weapon.accuracy);
    document.getElementById("weapon-handling").textContent = getValue(weapon.handling);
    document.getElementById("weapon-reload").textContent = getValue(weapon.reload_speed);
    document.getElementById("weapon-fire-rate").textContent = getValue(weapon.fire_rate);
    document.getElementById("weapon-magazine").textContent = getValue(weapon.magazine);

    displayList("weapon-variants", getList(weapon.variants));
    displayList("weapon-parts", getList(weapon.parts));

    document.getElementById("weapon-source").textContent = getValue(weapon.source);
    document.getElementById("weapon-location").textContent = getValue(weapon.location);
    document.getElementById("weapon-farming").textContent = getValue(weapon.farming);

    displayList("weapon-notes", getList(weapon.notes));

    document.title = `${weapon.name} - Borderlands 4 Vault Hunter Hub`;
}

function showWeaponNotFound() {
    document.querySelector(".weapon-details").innerHTML = `
        <a href="weapons.html" class="back-link">
            &larr; Back to Weapons
        </a>
        <h2>Weapon not found</h2>
        <p>The requested weapon could not be found.</p>
    `;
}

async function loadWeaponDetails() {
    const params = new URLSearchParams(window.location.search);
    const weaponId = params.get("id");

    try {
        const response = await fetch("/api/weapons");

        if (!response.ok) {
            throw new Error("Failed to load weapons");
        }

        const databaseWeapons = await response.json();

        // Find the requested weapon using its database ID or original name link
        const databaseWeapon = databaseWeapons.find(function (weapon) {
            return String(weapon.id) === weaponId ||
                weapon.name.toLowerCase().replace(/\s+/g, "-") === weaponId;
        });

        if (!databaseWeapon) {
            showWeaponNotFound();
            return;
        }

        // Display weapon information directly from MySQL
        displayWeapon(databaseWeapon);

    } catch (error) {
        console.error("Error loading weapon details:", error);

        document.querySelector(".weapon-details").innerHTML = `
            <a href="weapons.html" class="back-link">
                &larr; Back to Weapons
            </a>
            <h2>Could not load weapon</h2>
            <p>Please try again later.</p>
        `;
    }
}

loadWeaponDetails();