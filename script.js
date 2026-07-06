const header = document.querySelector(".site-header");

const syncHeaderElevation = () => {
	header?.setAttribute("data-elevated", String(window.scrollY > 12));
};

syncHeaderElevation();
window.addEventListener("scroll", syncHeaderElevation, { passive: true });
