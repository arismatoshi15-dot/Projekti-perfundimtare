
// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// MBYLLJA E MENYSË PAS KLIKIMIT
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});

// FILTRIMI I DESTINACIONEVE
const filterButtons = document.querySelectorAll(".filter-btn");
const destinationCards = document.querySelectorAll(".destination-card");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

let currentCategory = "all";

function filterDestinations() {
    const searchText = searchInput.value.toLowerCase();
    let visibleCards = 0;

    destinationCards.forEach(function(card) {
        const category = card.dataset.category;
        const cardText = card.innerText.toLowerCase();

        const matchesCategory =
            currentCategory === "all" ||
            category === currentCategory;

        const matchesSearch =
            cardText.includes(searchText);

        if (matchesCategory && matchesSearch) {
            card.style.display = "block";
            visibleCards++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.style.display =
        visibleCards === 0 ? "block" : "none";
}

// BUTONAT E FILTRIMIT
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        filterDestinations();
    });
});

// KERKIMI
searchInput.addEventListener("input", filterDestinations);

// FORMULARI I KONTAKTIT
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Ju lutem plotësoni të gjitha fushat!";
        return;
    }

    formMessage.textContent =
        "Faleminderit " + name + "! Formulari u plotësua me sukses.";

    contactForm.reset();
});

// BUTONI KTHEHU LART
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
