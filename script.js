// KRUSHIMITRA - MAIN JAVASCRIPT

// --------------------------------
// 1. MOBILE NAVIGATION
// --------------------------------

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        });

    });
}


// --------------------------------
// 2. LANGUAGE SELECTOR
// --------------------------------

const languageSelect = document.getElementById("languageSelect");

if (languageSelect) {

    const savedLanguage = localStorage.getItem("krushiLanguage");

    if (savedLanguage === "en" || savedLanguage === "mr") {
        languageSelect.value = savedLanguage;
    }

    languageSelect.addEventListener("change", event => {

        const language = event.target.value;

        localStorage.setItem("krushiLanguage", language);

        if (language === "mr") {
            alert("मराठी भाषा निवडली आहे. पूर्ण भाषांतर पुढील टप्प्यात जोडले जाईल.");
        } else {
            alert("English language selected.");
        }

    });
}


// --------------------------------
// 3. CROP LIBRARY SEARCH AND FILTER
// --------------------------------

function initializeCropLibrary() {

    const cropGrid = document.getElementById("cropGrid");
    const searchInput = document.getElementById("cropSearch");

    const filterButtons = document.querySelectorAll(
        "#crop-library .filter-btn"
    );

    const noCropMessage = document.getElementById("noCropMessage");

    // Stop if required elements are missing
    if (!cropGrid || !searchInput) {
        return;
    }

    // Only select cards inside Crop Library.
    // Featured crop cards will not be affected.
    const cropCards = Array.from(
        cropGrid.querySelectorAll(".crop-card")
    );

    let selectedCategory = "all";


    function filterCrops() {

        const searchText = searchInput.value
            .toLocaleLowerCase()
            .trim();

        let visibleCount = 0;

        cropCards.forEach(card => {

            const cropName = (
                card.dataset.name || ""
            ).toLocaleLowerCase();

            const cropText = card.textContent.toLocaleLowerCase();

            const cropCategory = card.dataset.category || "";

            // Search matching
            const matchesSearch =
                cropName.includes(searchText) ||
                cropText.includes(searchText);

            // Category matching
            const matchesCategory =
                selectedCategory === "all" ||
                cropCategory === selectedCategory;

            const shouldShow =
                matchesSearch && matchesCategory;

            // Show or hide card
            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }

        });

        // Display message when no crops are found
        if (noCropMessage) {
            noCropMessage.hidden = visibleCount !== 0;
        }

    }


    // Search while typing
    searchInput.addEventListener("input", filterCrops);


    // Category filter buttons
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Remove active class from all buttons
            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            // Add active class to selected button
            button.classList.add("active");

            // Get selected category
            selectedCategory = button.dataset.filter || "all";

            // Apply filter
            filterCrops();

        });

    });


    // Show all crops when page loads
    filterCrops();

    console.log(
        "KrushiMitra Crop Library initialized. Cards:",
        cropCards.length
    );

}


// Initialize after HTML loads
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeCropLibrary
    );

} else {

    initializeCropLibrary();

}


console.log("Welcome to KrushiMitra!");


// ==============================
// PHASE 4 - SMART CROP ADVISOR
// ==============================

const advisorForm = document.getElementById("advisorForm");

if (advisorForm) {
    advisorForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const season = document.getElementById("advisorSeason").value;
        const soil = document.getElementById("advisorSoil").value;
        const water = document.getElementById("advisorWater").value;

        const results = document.getElementById("advisorResults");

        if (!season || !soil || !water) {
            results.textContent = "Please select all three options.";
            return;
        }

        // Preliminary educational crop suggestions
        const cropRules = {
            kharif: {
                black: {
                    low: ["Bajra", "Tur"],
                    moderate: ["Soybean", "Tur"],
                    good: ["Soybean", "Maize"]
                },
                medium: {
                    low: ["Bajra", "Tur"],
                    moderate: ["Maize", "Tur"],
                    good: ["Soybean", "Maize"]
                },
                light: {
                    low: ["Bajra", "Moong"],
                    moderate: ["Groundnut", "Moong"],
                    good: ["Groundnut", "Maize"]
                }
            },

            rabi: {
                black: {
                    low: ["Gram", "Safflower"],
                    moderate: ["Jowar", "Gram"],
                    good: ["Wheat", "Gram"]
                },
                medium: {
                    low: ["Gram", "Safflower"],
                    moderate: ["Gram", "Wheat"],
                    good: ["Wheat", "Vegetables"]
                },
                light: {
                    low: ["Gram", "Safflower"],
                    moderate: ["Gram", "Jowar"],
                    good: ["Wheat", "Vegetables"]
                }
            },

            summer: {
                black: {
                    low: [],
                    moderate: ["Green Gram"],
                    good: ["Green Gram", "Vegetables"]
                },
                medium: {
                    low: [],
                    moderate: ["Green Gram"],
                    good: ["Green Gram", "Fodder Maize"]
                },
                light: {
                    low: [],
                    moderate: ["Green Gram"],
                    good: ["Groundnut", "Vegetables"]
                }
            }
        };

        // Use medium soil as a temporary default
        // when the farmer is unsure about soil type.
        const selectedSoil = soil === "unknown" ? "medium" : soil;

        const suggestedCrops =
            cropRules[season][selectedSoil][water];

        // Clear previous results
        results.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent = "Your Crop Suggestions";
        results.appendChild(heading);

        if (suggestedCrops.length === 0) {
            const message = document.createElement("p");
            message.textContent =
                "With low water availability, summer cultivation may be risky. " +
                "Consider conserving soil moisture and consult a local agriculture expert.";
            results.appendChild(message);
            return;
        }

        const intro = document.createElement("p");
        intro.textContent =
            "Based on your selected conditions, consider these preliminary options:";
        results.appendChild(intro);

        suggestedCrops.forEach(function (crop) {
            const card = document.createElement("div");
            card.className = "suggestion-card";

            const cropName = document.createElement("h4");
            cropName.textContent = "🌱 " + crop;

            const cropDescription = document.createElement("p");
            cropDescription.textContent =
                "Potential option for your selected season and conditions. " +
                "Confirm local suitability before cultivation.";

            card.appendChild(cropName);
            card.appendChild(cropDescription);

            results.appendChild(card);
        });

        const disclaimer = document.createElement("p");
        disclaimer.className = "advisor-note";
        disclaimer.textContent =
            "These are rule-based educational suggestions, not guaranteed " +
            "recommendations. Please verify with KVK Pravara or a local agriculture officer.";

        results.appendChild(disclaimer);
    });
}




document.addEventListener("DOMContentLoaded", function () {

    // Plant Health elements
    const searchInput = document.getElementById("healthSearch");
    const filterButtons = document.querySelectorAll(".health-filter");
    const diseaseCards = document.querySelectorAll(
        "#healthGrid .health-card"
    );
    const noResults = document.getElementById("noHealthMessage");

    const openButton = document.getElementById("openPlantHealth");
    const closeButton = document.getElementById("closePlantHealth");
    const modal = document.getElementById("plant-health");

    let activeCrop = "all";

    // SEARCH AND FILTER
    function updateDiseaseResults() {

        if (!searchInput || !noResults) return;

        const searchValue = searchInput.value
            .toLowerCase()
            .trim();

        let resultCount = 0;

        diseaseCards.forEach(function (card) {

            const cardText = card.innerText.toLowerCase();
            const cropName = card.dataset.crop.toLowerCase();

            const matchesText = cardText.includes(searchValue);

            const matchesCrop =
                activeCrop === "all" ||
                cropName === activeCrop.toLowerCase();

            const isVisible = matchesText && matchesCrop;

            card.hidden = !isVisible;

            if (isVisible) {
                resultCount++;
            }
        });

        noResults.hidden = resultCount !== 0;
    }

    // SEARCH EVENT
    if (searchInput) {
        searchInput.addEventListener("input", updateDiseaseResults);
    }

    // FILTER BUTTON EVENTS
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            activeCrop = button.dataset.filter || "all";

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            updateDiseaseResults();
        });

    });

    // OPEN MODAL
    if (openButton && modal) {

        openButton.addEventListener("click", function (event) {
            event.preventDefault();

            modal.hidden = false;
            document.body.style.overflow = "hidden";
        });

    }

    // CLOSE MODAL
    function closeHealthGuide() {

        if (modal) {
            modal.hidden = true;
            document.body.style.overflow = "";
        }
    }

    if (closeButton) {
        closeButton.addEventListener("click", closeHealthGuide);
    }

    // CLICK OUTSIDE TO CLOSE
    if (modal) {

        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeHealthGuide();
            }
        });

    }

    // ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && modal && !modal.hidden) {
            closeHealthGuide();
        }

    });

    // INITIAL DISPLAY
    updateDiseaseResults();

});
