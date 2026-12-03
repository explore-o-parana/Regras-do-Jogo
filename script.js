
/* ==========================================
   EXPLORE O PARANÁ!
   JAVASCRIPT
========================================== */


/* ==========================================
   1. MENU MOBILE
========================================== */

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Fechar menu" : "Abrir menu"
        );
    });

    // Fecha o menu ao clicar em um link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menu");
        });
    });

    // Fecha o menu ao pressionar Escape
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menu");
        }
    });
}


/* ==========================================
   2. ROLAGEM SUAVE
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        if (targetId === "#inicio") {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth"
            });

            return;
        }

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});


/* ==========================================
   3. ANO AUTOMÁTICO NO RODAPÉ
========================================== */

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   4. ANIMAÇÃO DE ENTRADA DOS ELEMENTOS
========================================== */

const revealElements = document.querySelectorAll(
    ".section-heading, .prep-card, .house-card, .place-card"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

/* ==========================================
   5. CONSOLE
========================================== */

console.log(
    "%cExplore o Paraná!",
    "font-size: 22px; font-weight: bold; color: #315c43;"
);

console.log(
    "%cConheça, descubra e explore as maravilhas do Paraná.",
    "font-size: 12px; color: #a47a3c;"
);

