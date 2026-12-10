const searchInput = document.getElementById("weapon-search");
const typeFilter = document.getElementById("weapon-type-filter");
const rarityFilter = document.getElementById("weapon-rarity-filter");
const manufacturerFilter = document.getElementById("weapon-manufacturer-filter");
const elementFilter = document.getElementById("weapon-element-filter");
const sortFilter = document.getElementById("weapon-sort");
const resetButton = document.getElementById("reset-filters");
const noResults = document.getElementById("no-results");
const weaponCount = document.getElementById("weapon-count");

const tableBody = document.querySelector(".weapons-table tbody");

let weaponRows = [];
let weaponsLoaded = false;

// Convert weapon elements into an array
function getElements(value) {
    return String(value || "").split(",").map(function (element) {
        return element.trim();
    }).filter(Boolean);
}

// Create an icon for each weapon element
function displayElements(container, value) {
    const elements = getElements(value);

    elements.forEach(function (element) {
        const image = document.createElement("img");

        image.src = "Images/elements/" + element.toLowerCase() + ".svg";
        image.alt = element;
        image.title = element;
        image.className = "element-icon";

        container.appendChild(image);
    });
}

// Populate filter options using information from the database
function populateFilter(filter, weapons, field) {
    const values = weapons.flatMap(function (weapon) {
        if (field === "element") {
            return getElements(weapon[field]);
        }

        return [String(weapon[field] || "").trim()];
    });

    const uniqueValues = [...new Set(values.filter(Boolean))];

    uniqueValues.sort(function (a, b) {
        return a.localeCompare(b);
    });

    uniqueValues.forEach(function (value) {
        const option = document.createElement("option");

        option.value = value.toLowerCase();
        option.textContent = value;

        filter.appendChild(option);
    });
}

// Load weapons from the MySQL database through the API
async function loadWeapons() {
    try {
        const response = await fetch("/api/weapons");

        if (!response.ok) {
            throw new Error("Failed to load weapons");
        }

        const weapons = await response.json();

        // Populate manufacturer and element filters
        populateFilter(manufacturerFilter, weapons, "manufacturer");
        populateFilter(elementFilter, weapons, "element");

        // Clear the weapon table
        tableBody.innerHTML = "";

        // Create a table row for each weapon from MySQL
        weapons.forEach(function (weapon) {
            const row = document.createElement("tr");

            const imageCell = document.createElement("td");
            const image = document.createElement("img");
            image.src = weapon.image;
            image.alt = weapon.name;
            image.className = "weapon-image";
            imageCell.appendChild(image);

            const nameCell = document.createElement("td");
            const link = document.createElement("a");
            link.href = "weapon-details.html?id=" + weapon.id;
            link.textContent = weapon.name;
            nameCell.appendChild(link);

            const typeCell = document.createElement("td");
            typeCell.textContent = weapon.weapon_type;

            const manufacturerCell = document.createElement("td");
            manufacturerCell.textContent = weapon.manufacturer;

            const rarityCell = document.createElement("td");
            rarityCell.textContent = weapon.rarity;
            rarityCell.className = String(weapon.rarity || "").toLowerCase().trim();

            const elementCell = document.createElement("td");
            elementCell.dataset.elements = weapon.element || "";
            displayElements(elementCell, weapon.element);

            const sourceCell = document.createElement("td");
            sourceCell.textContent = weapon.source;

            row.appendChild(imageCell);
            row.appendChild(nameCell);
            row.appendChild(typeCell);
            row.appendChild(manufacturerCell);
            row.appendChild(rarityCell);
            row.appendChild(elementCell);
            row.appendChild(sourceCell);

            tableBody.appendChild(row);
        });

        weaponRows = Array.from(tableBody.querySelectorAll("tr"));

        weaponsLoaded = true;

        filterWeapons();

    } catch (error) {
        console.error("Error loading weapons:", error);

        tableBody.innerHTML = "";
        weaponRows = [];
        weaponsLoaded = false;

        weaponCount.textContent = "Weapons unavailable.";

        noResults.textContent = "Could not load weapons from the database.";
        noResults.hidden = false;
    }
}

// Search and filter weapons
function filterWeapons() {
    if (!weaponsLoaded) {
        return;
    }

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedType = typeFilter.value.toLowerCase();
    const selectedRarity = rarityFilter.value.toLowerCase();
    const selectedManufacturer = manufacturerFilter.value.toLowerCase();
    const selectedElement = elementFilter.value.toLowerCase();

    let visibleCount = 0;

    weaponRows.forEach(function (row) {
        const weaponName = row.cells[1].textContent.toLowerCase().trim();
        const weaponType = row.cells[2].textContent.toLowerCase().trim();
        const weaponManufacturer = row.cells[3].textContent.toLowerCase().trim();
        const weaponRarity = row.cells[4].textContent.toLowerCase().trim();
        const weaponElements = getElements(row.cells[5].dataset.elements).map(function (element) {
            return element.toLowerCase();
        });
        const weaponSource = row.cells[6].textContent.toLowerCase().trim();

        const matchesSearch =
            weaponName.includes(searchText) ||
            weaponManufacturer.includes(searchText) ||
            weaponSource.includes(searchText);

        const matchesType =
            selectedType === "all" || weaponType === selectedType;

        const matchesRarity =
            selectedRarity === "all" || weaponRarity === selectedRarity;

        const matchesManufacturer =
            selectedManufacturer === "all" ||
            weaponManufacturer === selectedManufacturer;

        const matchesElement =
            selectedElement === "all" ||
            weaponElements.includes(selectedElement);

        const isVisible =
            matchesSearch &&
            matchesType &&
            matchesRarity &&
            matchesManufacturer &&
            matchesElement;

        row.style.display = isVisible ? "" : "none";

        if (isVisible) {
            visibleCount++;
        }
    });

    weaponCount.textContent =
        "Showing " + visibleCount + " of " + weaponRows.length + " weapons";

    noResults.hidden = visibleCount !== 0;

    sortWeapons();
}

// Sort weapons alphabetically
function sortWeapons() {
    const selectedSort = sortFilter.value;

    const sortedRows = [...weaponRows];

    if (selectedSort === "az") {
        sortedRows.sort(function (a, b) {
            return a.cells[1].textContent.localeCompare(
                b.cells[1].textContent
            );
        });
    }

    if (selectedSort === "za") {
        sortedRows.sort(function (a, b) {
            return b.cells[1].textContent.localeCompare(
                a.cells[1].textContent
            );
        });
    }

    sortedRows.forEach(function (row) {
        tableBody.appendChild(row);
    });
}

// Event listeners
searchInput.addEventListener("input", filterWeapons);
typeFilter.addEventListener("change", filterWeapons);
rarityFilter.addEventListener("change", filterWeapons);
manufacturerFilter.addEventListener("change", filterWeapons);
elementFilter.addEventListener("change", filterWeapons);
sortFilter.addEventListener("change", sortWeapons);

resetButton.addEventListener("click", function () {
    searchInput.value = "";
    typeFilter.value = "all";
    rarityFilter.value = "all";
    manufacturerFilter.value = "all";
    elementFilter.value = "all";
    sortFilter.value = "default";

    filterWeapons();
});

// Load weapons when the page opens
loadWeapons();