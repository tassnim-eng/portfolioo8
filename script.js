document.addEventListener("DOMContentLoaded", function () {

    // 1. Menu mobile

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuButton && nav) {

        menuButton.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", isOpen);

            menuButton.textContent = isOpen ? "×" : "☰";

        });

    }


    // 2. Mode sombre / mode clair

    const themeButtons = document.querySelectorAll(".theme-toggle");

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    themeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            document.body.classList.toggle("light-theme");

            const theme = document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

            localStorage.setItem("portfolio-theme", theme);

        });

    });


    // 3. Filtrer les réalisations

    const filterButtons = document.querySelectorAll(".filter-button");

    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            projectCards.forEach(function (card) {

                if (filter === "all" ||
                    card.dataset.category === filter) {

                    card.hidden = false;

                } else {

                    card.hidden = true;

                }

            });

        });

    });


    // 4. Galerie Lightbox

    const lightbox = document.querySelector(".lightbox");

    const lightboxTriggers =
        document.querySelectorAll(".lightbox-trigger");

    const closeButton =
        document.querySelector(".lightbox-close");


    lightboxTriggers.forEach(function (trigger) {

        trigger.addEventListener("click", function () {

            if (lightbox) {

                lightbox.classList.add("open");

                lightbox.setAttribute("aria-hidden", "false");

            }

        });

    });


    function closeLightbox() {

        if (lightbox) {

            lightbox.classList.remove("open");

            lightbox.setAttribute("aria-hidden", "true");

        }

    }


    if (closeButton) {
        closeButton.addEventListener("click", closeLightbox);
    }


    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });


    // 5. Validation du formulaire de contact

    const form = document.querySelector("#contact-form");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.querySelector("#name");

            const email = document.querySelector("#email");

            const subject = document.querySelector("#subject");

            const message = document.querySelector("#message");

            const feedback =
                document.querySelector("#form-feedback");


            // Effacer les anciennes erreurs

            document.querySelectorAll(".error").forEach(function (item) {
                item.textContent = "";
            });

            feedback.textContent = "";

            let valid = true;


            // Vérification du nom

            if (name.value.trim() === "") {

                document.querySelector("#name-error").textContent =
                    "Veuillez saisir votre nom.";

                valid = false;

            }


            // Vérification de l'email

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email.value.trim())) {

                document.querySelector("#email-error").textContent =
                    "Veuillez saisir une adresse e-mail valide.";

                valid = false;

            }


            // Vérification de l'objet

            if (subject.value === "") {

                document.querySelector("#subject-error").textContent =
                    "Veuillez choisir un objet.";

                valid = false;

            }


            // Vérification du message

            if (message.value.trim().length < 20) {

                document.querySelector("#message-error").textContent =
                    "Le message doit contenir au moins 20 caractères.";

                valid = false;

            }


            // Si tout est correct

            if (valid) {

                feedback.textContent =
                    "Merci ! Les champs sont valides.";

                form.reset();

            }

        });

    }

});