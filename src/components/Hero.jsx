import Container from "./common/Container";
import Button from "./common/Button";
import cabinet from "../assets/cab.jpeg";

export default function Hero() {
	return (
		<section id="top" className="overflow-hidden">
			<Container className="grid items-center gap-14 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
				<div>
					<p className="text-muted">
						Naturopathe à Chonas-l’Amballan, près de Vienne
					</p>
					<h1 className="mt-4 text-[clamp(3rem,8vw,5.5rem)] tracking-[-0.01em]">
						Bénédicte Manin
					</h1>
					<p className="mt-6 max-w-[34ch] text-xl leading-relaxed">
						La santé naturellement : un accompagnement global et
						personnalisé pour retrouver vitalité et équilibre.
					</p>
					<div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
						<Button href="#Contact">Prendre rendez-vous</Button>
						<Button href="#Prestation" variant="ghost">
							Voir les tarifs
						</Button>
					</div>
					<p className="mt-10 text-sm text-muted">
						Consultations au cabinet ou en visio
					</p>
				</div>

				<figure className="relative mx-auto w-full max-w-[440px]">
					{/* Anneau doré repris du logo */}
					<svg
						viewBox="0 0 100 100"
						className="absolute -right-[9%] -top-[9%] w-[118%] max-w-none text-accent"
						aria-hidden="true"
					>
						<circle
							className="anneau"
							cx="50"
							cy="50"
							r="49"
							fill="none"
							stroke="currentColor"
							strokeWidth="0.45"
							pathLength="1"
							transform="rotate(-110 50 50)"
						/>
					</svg>
					<img
						src={cabinet}
						alt="Bénédicte Manin dans son cabinet de naturopathie"
						className="relative aspect-square w-full rounded-full object-cover object-[50%_22%]"
					/>
				</figure>
			</Container>
		</section>
	);
}
