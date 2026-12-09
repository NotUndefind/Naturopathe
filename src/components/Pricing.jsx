import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import Button from "./common/Button";
import { prestations } from "../data/prestations";

export default function Pricing() {
	return (
		<section id="Prestation" aria-labelledby="tarifs-title" className="bg-primary py-20 text-white md:py-28">
			<Container>
				<SectionHeading id="tarifs-title">Tarifs</SectionHeading>

				<div className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
					{prestations.map((p) => (
						<div key={p.title}>
							<h3 className="text-2xl text-accent">{p.title}</h3>
							{p.note && <p className="mt-1 text-sm text-white/70">{p.note}</p>}
							<ul className="mt-5">
								{p.items.map((it) => (
									<li
										key={it.label}
										className="flex items-baseline gap-4 border-b border-white/15 py-3"
									>
										<span>
											{it.label}
											{it.detail && (
												<span className="ml-2 text-sm text-white/65">{it.detail}</span>
											)}
										</span>
										<span className="ml-auto text-lg font-semibold tabular-nums">{it.price}</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className="mt-16">
					<Button href="#Contact" variant="gold">
						Prendre rendez-vous
					</Button>
				</div>
			</Container>
		</section>
	);
}
