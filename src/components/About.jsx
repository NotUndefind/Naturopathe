import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import portrait from "../assets/pres.jpeg";

export default function About() {
	return (
		<section id="firstSection" aria-labelledby="about-title" className="py-20 md:py-28">
			<Container className="grid gap-12 md:grid-cols-[5fr_7fr] md:gap-20">
				<img
					src={portrait}
					alt="Portrait de Bénédicte Manin"
					loading="lazy"
					className="aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover object-top md:sticky md:top-28"
				/>

				<div className="max-w-[62ch]">
					<SectionHeading id="about-title">À propos</SectionHeading>
					<div className="mt-8 space-y-5">
						<p className="text-xl leading-relaxed">
							Après plusieurs années dans une activité
							professionnelle diversifiée mais peu épanouissante,
							un déséquilibre s’est installé dans ma santé. J’ai
							compris que notre équilibre de vie naît d’une
							attention globale : physique, psychique et
							émotionnelle.
						</p>
						<p>
							Dès l’enfance, j’ai appris à vivre avec le cycle des
							saisons et des plantes. Convaincue par les remèdes
							naturels, je me suis tournée vers la naturopathie.
							Elle m’a appris à améliorer ma santé de façon
							naturelle, à me connaître et à écouter mes besoins
							pour retrouver vitalité et harmonie.
						</p>
						<p>
							Nous sommes acteurs de notre santé, mais le corps a
							parfois besoin d’un coup de pouce et d’une
							direction. Mon objectif est de vous aider à
							retrouver ou optimiser votre vitalité, à vous
							engager dans votre prévention santé et à vous
							reconnecter à votre propre potentiel
							d’autoguérison.
						</p>
						<p>
							Je vous accompagne de façon personnalisée, dans un
							cadre chaleureux à Chonas-l’Amballan, à 12 minutes
							de Vienne, ou en visio.
						</p>
					</div>
					<p className="mt-10 font-title text-4xl font-semibold text-primary">
						Bénédicte Manin
					</p>
				</div>
			</Container>
		</section>
	);
}
