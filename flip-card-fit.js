const flipCardBacks = document.querySelectorAll(".flip-card-back");
const minimumTextScale = 0.55;
const textScaleStep = 0.05;

function contentOverflows(card) {
    const cardStyle = getComputedStyle(card);
    const availableHeight = card.clientHeight
        - parseFloat(cardStyle.paddingTop)
        - parseFloat(cardStyle.paddingBottom);
    const contentHeight = Array.from(card.children).reduce((height, child) => {
        const style = getComputedStyle(child);
        return height
            + child.getBoundingClientRect().height
            + parseFloat(style.marginTop)
            + parseFloat(style.marginBottom);
    }, 0);

    return contentHeight > availableHeight;
}

function fitFlipCardText() {
    flipCardBacks.forEach((card) => {
        let scale = 1;
        card.style.setProperty("--flip-card-text-scale", scale);

        while (contentOverflows(card) && scale > minimumTextScale) {
            scale = Math.max(minimumTextScale, Number((scale - textScaleStep).toFixed(2)));
            card.style.setProperty("--flip-card-text-scale", scale);
        }
    });
}

fitFlipCardText();
window.addEventListener("resize", fitFlipCardText);
document.fonts.ready.then(fitFlipCardText);
