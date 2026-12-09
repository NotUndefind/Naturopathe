import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";

const principes = [
	{
		title: "Remonter à la cause",
		text: "Inspirée des enseignements d’Hippocrate, elle cherche l’origine des déséquilibres et le fonctionnement de votre corps, au-delà des symptômes.",
	},
	{
		title: "Prévenir",
		text: "Elle s’appuie sur les capacités d’autoguérison du corps et sur ce qui vous rend unique, pour une démarche personnalisée.",
	},
	{
		title: "Rendre autonome",
		text: "Éducatrice de santé, elle vous transmet les clés pour devenir acteur de votre bien-être et responsable de votre capital santé.",
	},
	{
		title: "S’appuyer sur la nature",
		text: "Alimentation, hygiène de vie, activité physique, émotions. Ses outils : phytothérapie, gemmothérapie, huiles essentielles, élixirs floraux, réflexologie, massages, respiration, contact avec la nature.",
	},
];

const etapes = [
	{
		title: "Le bilan de vitalité",
		text: "Lors de la première séance, nous retraçons ensemble les moments clés de votre histoire : antécédents, état de santé, habitudes, alimentation, état émotionnel et attentes.",
	},
	{
		title: "Les séances de suivi",
		text: "Je vous accompagne dans votre programme, je soutiens votre motivation et vous transmets des conseils adaptés à votre évolution.",
	},
];

export default function Naturopathy() {
	return (
		<section id="whatIsIt" aria-labelledby="naturo-title" className="bg-nothing py-20 md:py-28">
			<Container>
				<div className="grid gap-10 md:grid-cols-[5fr_7fr] md:gap-20">
					<SectionHeading id="naturo-title">La naturopathie</SectionHeading>
					<div className="max-w-[62ch] space-y-5">
						<p className="text-xl leading-relaxed">
							Reconnue par l’OMS depuis 2001 comme médecine
							traditionnelle, la naturopathie s’intéresse à la
							personne dans sa globalité : dimensions physique,
							psychique, émotionnelle et énergétique.
						</p>
						<p>
							Elle vise à préserver et optimiser votre santé et
							votre qualité de vie, en harmonie avec votre
							environnement. La santé y est entendue comme un
							« état de complet bien-être physique, mental et
							social », et pas seulement comme une absence de
							maladie.
						</p>
					</div>
				</div>

				<dl className="mt-16 grid gap-x-16 gap-y-10 md:mt-20 md:grid-cols-2">
					{principes.map((p) => (
						<div key={p.title} className="border-t border-primary/20 pt-6">
							<dt className="font-display text-2xl">{p.title}</dt>
							<dd className="mt-3 max-w-[52ch] text-primary/85">{p.text}</dd>
						</div>
					))}
				</dl>

				<div className="mt-20 grid gap-10 md:grid-cols-[5fr_7fr] md:gap-20">
					<h3 className="text-3xl">Comment se déroule l’accompagnement</h3>
					<ol className="space-y-8">
						{etapes.map((e, i) => (
							<li key={e.title} className="grid grid-cols-[3rem_1fr] gap-4">
								<span
									aria-hidden="true"
									className="grid h-12 w-12 place-items-center rounded-full border border-gold-deep font-display text-xl text-gold-deep"
								>
									{i + 1}
								</span>
								<div>
									<p className="font-display text-2xl">{e.title}</p>
									<p className="mt-2 max-w-[52ch]">{e.text}</p>
								</div>
							</li>
						))}
					</ol>
				</div>

				<p className="mt-16 max-w-[80ch] border-l-2 border-accent pl-5 text-sm text-muted">
					La naturopathie est complémentaire de la médecine
					conventionnelle et ne dispense pas des soins médicaux. Le
					naturopathe ne pose aucun diagnostic et ne délivre pas de
					prescription. N’arrêtez ou ne modifiez jamais un traitement
					en cours sans l’avis de votre médecin traitant.
				</p>
			</Container>
		</section>
	);
}
