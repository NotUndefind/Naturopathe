import { useRef, useState } from "react";
import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import { techniques } from "../data/techniques";

export default function Techniques() {
	const [active, setActive] = useState(0);
	const tabsRef = useRef([]);
	const t = techniques[active];

	// Navigation clavier entre onglets (flèches, Début, Fin)
	const onKeyDown = (e) => {
		const last = techniques.length - 1;
		const next = {
			ArrowDown: active === last ? 0 : active + 1,
			ArrowRight: active === last ? 0 : active + 1,
			ArrowUp: active === 0 ? last : active - 1,
			ArrowLeft: active === 0 ? last : active - 1,
			Home: 0,
			End: last,
		}[e.key];
		if (next === undefined) return;
		e.preventDefault();
		setActive(next);
		tabsRef.current[next]?.focus();
	};

	return (
		<section id="MonAccompagnement" aria-labelledby="soins-title" className="py-20 md:py-28">
			<Container>
				<div className="grid gap-6 md:grid-cols-[5fr_7fr] md:gap-20">
					<SectionHeading id="soins-title">Accompagnements</SectionHeading>
					<p className="max-w-[52ch] text-xl leading-relaxed">
						En complément du conseil en naturopathie, je pratique
						quatre techniques manuelles et énergétiques.
					</p>
				</div>

				<div className="mt-14 grid gap-10 md:grid-cols-[17rem_1fr] md:gap-16">
					<div
						role="tablist"
						aria-label="Accompagnements"
						aria-orientation="vertical"
						onKeyDown={onKeyDown}
						className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:p-0"
					>
						{techniques.map((item, i) => {
							const selected = i === active;
							return (
								<button
									key={item.id}
									ref={(el) => (tabsRef.current[i] = el)}
									role="tab"
									id={`tab-${item.id}`}
									aria-selected={selected}
									aria-controls={`panel-${item.id}`}
									tabIndex={selected ? 0 : -1}
									onClick={() => setActive(i)}
									className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-left transition-colors md:whitespace-normal md:rounded-none md:border-0 md:border-l-2 md:py-4 md:pl-5 md:font-display md:text-xl ${
										selected
											? "border-primary bg-primary text-white md:border-gold-deep md:bg-transparent md:text-primary"
											: "border-line text-muted hover:text-primary md:border-line"
									}`}
								>
									{item.title}
								</button>
							);
						})}
					</div>

					<div
						role="tabpanel"
						id={`panel-${t.id}`}
						aria-labelledby={`tab-${t.id}`}
						tabIndex={0}
						className="grid gap-10 lg:grid-cols-[1fr_16rem]"
					>
						<div className="max-w-[62ch]">
							<h3 className="text-3xl md:text-4xl">{t.title}</h3>
							{t.quote && (
								<p className="mt-4 font-display text-xl text-muted">{t.quote}</p>
							)}
							<div className="soin mt-8">{t.body}</div>
							{t.legal && (
								<p className="mt-10 text-sm text-muted">
									Mentions légales : {t.legal.charAt(0).toLowerCase() + t.legal.slice(1)}
								</p>
							)}
						</div>
						<img
							src={t.image}
							alt=""
							loading="lazy"
							className="hidden aspect-[3/4] w-full rounded-[2rem] object-cover lg:block"
						/>
					</div>
				</div>
			</Container>
		</section>
	);
}
