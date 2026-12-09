import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const NAV = [
	["À propos", "#firstSection"],
	["La naturopathie", "#whatIsIt"],
	["Accompagnements", "#MonAccompagnement"],
	["Tarifs", "#Prestation"],
];

describe("App", () => {
	beforeEach(() => render(<App />));

	it("affiche le nom et la promesse dans le hero", () => {
		expect(
			screen.getByRole("heading", { level: 1, name: "Bénédicte Manin" })
		).toBeInTheDocument();
		expect(screen.getByText(/La santé naturellement/)).toBeInTheDocument();
	});

	it.each(NAV)("le lien de nav « %s » pointe vers %s", (label, href) => {
		const nav = screen.getByRole("navigation", { name: "Navigation principale" });
		expect(within(nav).getByRole("link", { name: label })).toHaveAttribute(
			"href",
			href
		);
	});

	it("a les ancres cibles présentes dans la page", () => {
		for (const id of ["firstSection", "whatIsIt", "MonAccompagnement", "Prestation", "Contact"]) {
			expect(document.getElementById(id)).not.toBeNull();
		}
	});

	it("propose des boutons « Prendre rendez-vous » vers #Contact", () => {
		const links = screen.getAllByRole("link", { name: "Prendre rendez-vous" });
		expect(links.length).toBeGreaterThan(0);
		links.forEach((l) => expect(l).toHaveAttribute("href", "#Contact"));
	});

	it("affiche le téléphone et l'email cliquables", () => {
		expect(
			screen.getAllByRole("link", { name: /06 09 89 45 10/ })[0]
		).toHaveAttribute("href", "tel:+33609894510");
		expect(
			screen.getByRole("link", { name: /benedicte\.manin\.naturo@gmail\.com/ })
		).toHaveAttribute("href", "mailto:benedicte.manin.naturo@gmail.com");
	});
});

describe("Menu mobile", () => {
	it("s'ouvre et se ferme avec le bouton burger", async () => {
		const user = userEvent.setup();
		render(<App />);
		const toggle = screen.getByRole("button", { name: "Ouvrir le menu" });
		expect(toggle).toHaveAttribute("aria-expanded", "false");

		await user.click(toggle);
		expect(
			screen.getByRole("button", { name: "Fermer le menu" })
		).toHaveAttribute("aria-expanded", "true");

		await user.click(screen.getByRole("button", { name: "Fermer le menu" }));
		expect(
			screen.getByRole("button", { name: "Ouvrir le menu" })
		).toHaveAttribute("aria-expanded", "false");
	});
});

describe("Accompagnements", () => {
	it("affiche la réflexologie par défaut et change d'onglet au clic", async () => {
		const user = userEvent.setup();
		render(<App />);
		const tablist = screen.getByRole("tablist", { name: "Accompagnements" });
		const tabs = within(tablist).getAllByRole("tab");
		expect(tabs).toHaveLength(4);
		expect(tabs[0]).toHaveAttribute("aria-selected", "true");

		await user.click(within(tablist).getByRole("tab", { name: /Fleurs de Bach/ }));
		expect(
			within(tablist).getByRole("tab", { name: /Fleurs de Bach/ })
		).toHaveAttribute("aria-selected", "true");
		expect(screen.getByRole("tabpanel")).toHaveTextContent("Dr Edouard Bach");
	});
});

describe("Tarifs", () => {
	beforeEach(() => render(<App />));

	it.each([
		["Bilan de vitalité", "75 €"],
		["Séance de suivi", "60 €"],
		["Forfait 3 séances", "175 €"],
		["Massage 1h", "70 €"],
		["Drainage 1h10", "80 €"],
		["Séance 1h", "55 €"],
	])("affiche « %s » à %s", (label, price) => {
		const rows = within(document.getElementById("Prestation")).getAllByRole("listitem");
		expect(
			rows.some((li) => li.textContent.includes(label) && li.textContent.endsWith(price))
		).toBe(true);
	});
});
