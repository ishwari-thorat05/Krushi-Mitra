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