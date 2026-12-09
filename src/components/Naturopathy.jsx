import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";

// Contenu d'origine : ne pas reformuler (validé par la cliente)
const piliers = [
	<>
		<strong>La naturopathie</strong> s’inspire des enseignements
		d’Hippocrate, elle s’attache à remonter à la cause des déséquilibres
		et à comprendre le fonctionnement de notre corps, au-delà du
		symptomatique.
	</>,
	<>
		<strong>La naturopathie</strong> est préventive, elle s’appuie sur les
		capacités d’autoguérison de notre corps. Elle s’intéresse aux
		spécificités qui nous constituent pour proposer une démarche
		personnalisée.
	</>,
	<>
		<strong>La naturopathie</strong> est éducatrice de santé : elle vous
		transmet les clés pour être acteur de votre bien être et vous guider
		vers l’autonomie : vous devenez responsable de votre capital santé.
	</>,
	<>
		<strong>La naturopathie</strong> se base sur l’alimentation, l’hygiène
		de vie, l’activité physique, l’émotionnel. Ses méthodes de soins sont
		la phytothérapie, la gemmothérapie, les huiles essentielles, les
		élixirs floraux, … associées à des techniques corporelles, la
		réflexologie, les massages bien-être, l’activité physique, les
		exercices respiratoires, le contact avec la nature...
	</>,
];

export default function Naturopathy() {
	return (
		<section id="whatIsIt" aria-labelledby="naturo-title" className="bg-nothing py-20 md:py-28">
			<Container>
				<div className="grid gap-8 md:grid-cols-[5fr_7fr] md:gap-20">
					<div>
						<SectionHeading id="naturo-title">La Naturopathie</SectionHeading>
						<h3 className="mt-3 text-3xl text-muted">Qu'est-ce que c'est ?</h3>
					</div>
					<div className="max-w-[62ch] space-y-4">
						<p className="text-xl leading-relaxed">
							<strong>La naturopathie</strong> est reconnue depuis
							2001 par l’OMS comme médecine traditionnelle.
						</p>
						<p>
							Elle s’intéresse à la personne dans sa globalité,
							dans ses dimensions physique, psychique,
							émotionnelle, énergétique.
						</p>
						<p>
							Elle vise à préserver et optimiser votre santé
							globale, votre qualité de vie en harmonie avec votre
							environnement.
						</p>
						<p>
							Par santé, il faut entendre « état de complet
							bien-être physique, mental et social » et pas
							seulement une absence de maladie.
						</p>
					</div>
				</div>

				<ul className="mt-16 grid gap-x-16 gap-y-10 md:mt-20 md:grid-cols-2">
					{piliers.map((texte, i) => (
						<li key={i} className="border-t border-primary/20 pt-6">
							<p className="max-w-[54ch]">{texte}</p>
						</li>
					))}
				</ul>

				<div className="mt-16 grid gap-8 rounded-primary bg-white p-8 md:mt-20 md:grid-cols-2 md:gap-16 md:p-12">
					<p>
						<strong>La première séance, bilan de vitalité : </strong>
						nous retraçons ensemble les moments clés de votre
						histoire de vie : nous abordons vos antécédents, votre
						état de santé, vos habitudes, votre alimentation, votre
						état émotionnel, vos attentes.
					</p>
					<p>
						<strong>Les consultations de suivi :</strong> je vous
						accompagne dans votre programme, votre motivation et la
						transmission de conseils adaptés.
					</p>
				</div>

				<p className="mt-12 max-w-[80ch] border-l-2 border-accent pl-5 text-sm text-muted">
					La naturopathie est complémentaire de la médecine
					conventionnelle et ne dispense pas des soins médicaux
					conventionnels. Le naturopathe ne pose aucun diagnostic, ne
					délivre pas de prescription. N’arrêtez ou ne modifiez jamais
					un traitement en cours sans l’avis de votre médecin
					traitant.
				</p>
			</Container>
		</section>
	);
}
