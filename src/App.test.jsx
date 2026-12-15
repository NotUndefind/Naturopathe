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
		["Bilan de vitalité", "80 €"],
		["Séance de suivi", "60 €"],
		["Forfait 3 séances", "180 €"],
		["Massage 1h", "75 €"],
		["Drainage 1h10", "80 €"],
	])("affiche « %s » à %s", (label, price) => {
		const rows = within(document.getElementById("Prestation")).getAllByRole("listitem");
		expect(
			rows.some((li) => li.textContent.includes(label) && li.textContent.endsWith(price))
		).toBe(true);
	});
});

describe("La naturopathie (contenu d'origine conservé)", () => {
	beforeEach(() => render(<App />));
	const section = () => document.getElementById("whatIsIt");

	it("garde le sous-titre « Qu'est-ce que c'est ? »", () => {
		expect(
			within(section()).getByRole("heading", { name: "Qu'est-ce que c'est ?" })
		).toBeInTheDocument();
	});

	it.each([
		"est reconnue depuis 2001 par l’OMS comme médecine traditionnelle.",
		"Elle s’intéresse à la personne dans sa globalité, dans ses dimensions physique, psychique, émotionnelle, énergétique.",
		"Elle vise à préserver et optimiser votre santé globale, votre qualité de vie en harmonie avec votre environnement.",
		"s’inspire des enseignements d’Hippocrate",
		"est préventive, elle s’appuie sur les capacités d’autoguérison de notre corps.",
		"est éducatrice de santé",
		"se base sur l’alimentation, l’hygiène de vie, l’activité physique, l’émotionnel.",
		"nous retraçons ensemble les moments clés de votre histoire de vie",
		"je vous accompagne dans votre programme, votre motivation et la transmission de conseils adaptés.",
		"Le naturopathe ne pose aucun diagnostic, ne délivre pas de prescription.",
	])("contient le texte d'origine « %s »", (txt) => {
		expect(section().textContent.replace(/\s+/g, " ")).toContain(txt);
	});

	it("n'ajoute pas de titres inventés", () => {
		for (const t of ["Remonter à la cause", "Prévenir", "Rendre autonome", "S’appuyer sur la nature"]) {
			expect(within(section()).queryByText(t)).toBeNull();
		}
	});
});

describe("Accompagnements : les 4 soins sont visibles et illustrés", () => {
	it("affiche une vignette avec image chargée immédiatement pour chaque soin", () => {
		render(<App />);
		const tabs = within(screen.getByRole("tablist", { name: "Accompagnements" })).getAllByRole("tab");
		tabs.forEach((tab) => {
			const img = tab.querySelector("img");
			expect(img).not.toBeNull();
			expect(img).not.toHaveAttribute("loading", "lazy");
		});
	});
});

describe("Accompagnements : image du panneau", () => {
	it("contient les 4 images, seule celle du soin choisi est active et identique à sa vignette", async () => {
		const user = userEvent.setup();
		render(<App />);
		const panel = screen.getByRole("tabpanel");
		const imgs = panel.querySelectorAll("img");
		expect(imgs).toHaveLength(4);

		for (const tab of within(screen.getByRole("tablist", { name: "Accompagnements" })).getAllByRole("tab")) {
			await user.click(tab);
			const active = panel.querySelectorAll('img[data-active="true"]');
			expect(active).toHaveLength(1);
			expect(active[0].getAttribute("src")).toBe(tab.querySelector("img").getAttribute("src"));
			expect(active[0].getAttribute("src")).not.toMatch(/\s|%20/);
		}
	});
});

describe("SEO : contenu des 4 soins présent dans la page", () => {
	it("rend le texte de chaque soin dans le DOM, même non sélectionné", () => {
		const { container } = render(<App />);
		const section = container.querySelector("#MonAccompagnement");
		// Un extrait propre à chaque soin : indexable sans clic
		expect(section).toHaveTextContent("zones réflexes du pied");
		expect(section).toHaveTextContent("Dr Edouard Bach");
		expect(section).toHaveTextContent("gestes doux et fluides");
		expect(section).toHaveTextContent("circulation de la lymphe");
		// Un seul soin visible à la fois
		expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
	});
});

describe("Tarifs 2027 par discipline", () => {
	it.each([
		["Réflexologie plantaire", "Forfait 3 séances", "170 €"],
		["Réflexologie plantaire", "Séance 1h", "60 €"],
		["Fleurs de Bach", "Séance 1h", "60 €"],
		["Naturopathie", "Forfait 3 séances", "180 €"],
	])("%s : « %s » à %s", (discipline, label, price) => {
		render(<App />);
		const tarifs = within(document.getElementById("Prestation"));
		const bloc = tarifs.getByRole("heading", { name: discipline }).parentElement;
		const rows = within(bloc).getAllByRole("listitem");
		expect(
			rows.some((li) => li.textContent.includes(label) && li.textContent.endsWith(price))
		).toBe(true);
	});
});
