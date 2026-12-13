document.addEventListener("DOMContentLoaded", () => {

    const dialog = document.createElement("dialog");

    dialog.style.cssText = `
        border: none;
        padding: 20px;
        background: #172A29;
        border-radius: 10px;
        max-width: 94vw;
        max-height: 94vh;
        color: white;
        box-sizing: border-box;
    `;

    const close = document.createElement("button");

    close.textContent = "Close ×";
    close.setAttribute("aria-label", "Close photograph");

    close.style.cssText = `
        display: block;
        margin: 0 0 12px auto;
        padding: 8px 14px;
        border: 0;
        border-radius: 5px;
        cursor: pointer;
        background: #F8F7F4;
        color: #173E38;
    `;

    const image = document.createElement("img");

    image.alt = "";

    image.style.cssText = `
        display: block;
        max-width: 85vw;
        max-height: 75vh;
        width: auto;
        height: auto;
        object-fit: contain;
        margin: auto;
    `;

    dialog.append(close, image);
    document.body.append(dialog);

    close.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    document.querySelectorAll("main img").forEach(photo => {

        const link = photo.closest("a");

        if (link) return;

        photo.style.cursor = "zoom-in";
        photo.tabIndex = 0;

        function enlarge() {
            image.src = photo.currentSrc || photo.src;
            image.alt = photo.alt || "Enlarged photograph";
            dialog.showModal();
        }

        photo.addEventListener("click", enlarge);

        photo.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                enlarge();
            }
        });

    });

});
