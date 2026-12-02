
/* =================================
   EMMA STORE — APP.JS
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // MENU MOBILE
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        // Fechar menu ao clicar em um link
        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Fechar menu ao clicar fora dele
        document.addEventListener("click", event => {
            const clickedInsideMenu = navigation.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                navigation.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    // LINK ATIVO NA NAVEGAÇÃO
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    // ANIMAÇÃO DE ENTRADA DAS SEÇÕES
    const animatedElements = document.querySelectorAll(
        ".category-card, .feature-item, .product-content, .intelligence-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        animatedElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });

    }


    // ANO AUTOMÁTICO NO RODAPÉ
    const footerYear = document.querySelector(".footer-bottom span");

    if (footerYear) {
        footerYear.textContent =
            `© ${new Date().getFullYear()} Emma Store. Todos os direitos reservados.`;
    }


    console.log("Emma Store carregada com sucesso! ✦");

});
