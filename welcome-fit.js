const welcomeHeadings = document.querySelectorAll(".beranda1 h2");
const maxWelcomeFontSize = 40;

function fitWelcomeHeadings() {
    welcomeHeadings.forEach((heading) => {
        heading.style.fontSize = `${maxWelcomeFontSize}px`;
        const availableWidth = heading.clientWidth;
        const textWidth = heading.scrollWidth;

        if (availableWidth > 0 && textWidth > availableWidth) {
            const fittedFontSize = maxWelcomeFontSize * availableWidth / textWidth - 0.5;
            heading.style.fontSize = `${fittedFontSize}px`;
        }
    });
}

fitWelcomeHeadings();
window.addEventListener("resize", fitWelcomeHeadings);
document.fonts.ready.then(fitWelcomeHeadings);
