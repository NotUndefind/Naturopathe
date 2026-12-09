import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
	beforeEach(() => render(<App />));

	it("affiche le nom et le slogan dans le hero", () => {
		expect(
			screen.getByRole("heading", { level: 1, name: "Bénédicte Manin" })
		).toBeInTheDocument();
		expect(screen.getByText("La santé naturellement")).toBeInTheDocument();
	});

	it.each([
		["A propos de moi", "#firstSection"],
		["La Naturopathie", "#whatIsIt"],
		["Mon accompagnement", "#MonAccompagnement"],
		["Prestations/Tarifs", "#Prestation"],
	])("le lien de nav « %s » pointe vers %s", (label, href) => {
		expect(screen.getByRole("link", { name: label })).toHaveAttribute(
			"href",
			href
		);
	});

	it("a les ancres cibles présentes dans la page", () => {
		for (const id of ["firstSection", "whatIsIt", "MonAccompagnement", "Prestation", "Contact"]) {
			expect(document.getElementById(id)).not.toBeNull();
		}
	});

	it("propose au moins un bouton « Contactez moi » vers #Contact", () => {
		const links = screen.getAllByRole("link", { name: "Contactez moi" });
		expect(links.length).toBeGreaterThan(0);
		links.forEach((l) => expect(l).toHaveAttribute("href", "#Contact"));
	});
});
