const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const links = document.querySelectorAll("nav a");

menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuButton.textContent = isOpen ? "✕" : "☰";

});

links.forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";

    });

});

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            links.forEach(link => {

                const active =
                    link.getAttribute("href") ===
                    "#" + entry.target.id;

                link.classList.toggle("active", active);

                if (active) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }

            });

        }

    });

}, {
    rootMargin: "-20% 0px -60% 0px"
});

sections.forEach(section => observer.observe(section));
