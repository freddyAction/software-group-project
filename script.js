const menuButton = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");

menuButton.addEventListener("click", () => {
	const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
	menuButton.setAttribute("aria-expanded", String(!isExpanded));
	menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
	navPanel.classList.toggle("is-open", !isExpanded);
});

navPanel.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => {
		menuButton.setAttribute("aria-expanded", "false");
		menuButton.setAttribute("aria-label", "Open navigation");
		navPanel.classList.remove("is-open");
	});
});

const year = document.querySelector("#current-year");
year.textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12 });

	revealElements.forEach((element) => revealObserver.observe(element));
} else {
	revealElements.forEach((element) => element.classList.add("is-visible"));
}