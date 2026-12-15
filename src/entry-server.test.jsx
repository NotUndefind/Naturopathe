import { render } from "./entry-server";

describe("Pré-rendu statique", () => {
	it("produit le HTML complet de la page, soins compris", () => {
		const html = render();
		expect(html).toContain("Bénédicte Manin");
		expect(html).toContain('id="MonAccompagnement"');
		expect(html).toContain("circulation de la lymphe");
	});
});
