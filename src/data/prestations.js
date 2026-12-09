// Grille tarifaire : une entrée par discipline, une ligne par formule
export const prestations = [
	{
		title: "Naturopathie",
		note: "Au cabinet ou en visio",
		items: [
			{ label: "Bilan de vitalité", detail: "Première séance, 1h30", price: "75 €" },
			{ label: "Séance de suivi", detail: "1h", price: "60 €" },
			{ label: "Forfait 3 séances", detail: "Bilan + 2 suivis", price: "175 €" },
		],
	},
	{
		title: "Réflexologie plantaire",
		items: [
			{ label: "Séance 45 min", price: "45 €" },
			{ label: "Séance 1h", price: "60 €" },
			{ label: "Forfait 3 séances", detail: "3 × 1h", price: "165 €" },
		],
	},
	{
		title: "Fleurs de Bach",
		note: "Au cabinet ou en visio",
		items: [{ label: "Séance 1h", price: "55 €" }],
	},
	{
		title: "Massage relaxant californien",
		items: [{ label: "Massage 1h", price: "70 €" }],
	},
	{
		title: "Drainage lymphatique manuel",
		items: [{ label: "Drainage 1h10", price: "80 €" }],
	},
];
