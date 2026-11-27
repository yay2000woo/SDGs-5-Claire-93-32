const footer = document.querySelector("footer");
const topnav = document.querySelector(".topnav");
const fadeDistance = 280;
const navFadeDistance = 220;
let navStickyStart = topnav ? topnav.getBoundingClientRect().top + window.scrollY : 0;

if (footer || topnav) {
    let updateScheduled = false;

    const updateScrollEffects = () => {
        updateScheduled = false;

        if (footer) {
            const distanceToFooter = footer.getBoundingClientRect().top - window.innerHeight;
            const opacity = Math.max(0, Math.min(1, distanceToFooter / fadeDistance));
            document.body.style.setProperty("--doll-opacity", opacity.toFixed(3));
        }

        if (topnav) {
            const distanceScrolled = Math.max(0, window.scrollY - navStickyStart);
            const fadeProgress = Math.min(1, distanceScrolled / navFadeDistance);
            const opacity = 1 - fadeProgress * 0.5;
            topnav.style.setProperty("--topnav-background-opacity", opacity.toFixed(3));
        }
    };

    const scheduleUpdate = () => {
        if (!updateScheduled) {
            updateScheduled = true;
            window.requestAnimationFrame(updateScrollEffects);
        }
    };

    const refreshLayout = () => {
        if (topnav && window.scrollY === 0) {
            navStickyStart = topnav.getBoundingClientRect().top;
        }
        scheduleUpdate();
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", refreshLayout);
    window.addEventListener("load", refreshLayout, { once: true });
    updateScrollEffects();
}
