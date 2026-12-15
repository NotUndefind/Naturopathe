import { useRef, useState } from "react";
import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import { techniques } from "../data/techniques";

export default function Techniques() {
	const [active, setActive] = useState(0);
	const tabsRef = useRef([]);
	const panelRef = useRef(null);
	const t = techniques[active];

	// Sur mobile, le détail est sous la grille : on l'amène à l'écran après un choix
	const choose = (i) => {
		setActive(i);
		if (window.matchMedia?.("(max-width: 767px)").matches) {
			requestAnimationFrame(() =>
				panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
			);
		}
	};

	// Navigation clavier entre vignettes (flèches, Début, Fin)
	const onKeyDown = (e) => {
		const last = techniques.length - 1;
		const next = {
			ArrowRight: active === last ? 0 : active + 1,
			ArrowDown: active === last ? 0 : active + 1,
			ArrowLeft: active === 0 ? last : active - 1,
			ArrowUp: active === 0 ? last : active - 1,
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
					<p className="max-w-[52ch] self-end text-xl leading-relaxed">
						Quatre soins sont proposés. Choisissez-en un pour
						découvrir son déroulement et ses bienfaits.
					</p>
				</div>

				<div
					role="tablist"
					aria-label="Accompagnements"
					onKeyDown={onKeyDown}
					className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6"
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
								aria-controls="panel-soin"
								tabIndex={selected ? 0 : -1}
								onClick={() => choose(i)}
								className="soin-tile group flex flex-col justify-start text-left"
							>
								<span className="soin-tile__media relative block overflow-hidden rounded-primary">
									<img
										src={item.image}
										alt=""
										className="soin-tile__img aspect-[4/3] w-full object-cover"
									/>
									<span aria-hidden="true" className="soin-tile__veil absolute inset-0 bg-primary" />
								</span>
								<span className="soin-tile__title mt-3 block font-title text-2xl leading-tight md:text-[1.7rem]">
									{item.title}
								</span>
								<span aria-hidden="true" className="soin-tile__bar mt-2 block h-[3px] rounded-full bg-gold-deep" />
							</button>
						);
					})}
				</div>

				<div
					ref={panelRef}
					role="tabpanel"
					id="panel-soin"
					aria-labelledby={`tab-${t.id}`}
					tabIndex={0}
					className="mt-10 grid scroll-mt-24 gap-10 rounded-primary bg-nothing p-8 md:mt-14 md:grid-cols-[1fr_18rem] md:p-12"
				>
					{/* Les 4 textes restent dans le DOM (indexés par Google) ; seul l'actif
					    est affiché. Repasser de display:none à block relance .soin-in. */}
					<div>
						{techniques.map((item, i) => (
							<div
								key={item.id}
								hidden={i !== active}
								className="soin-in max-w-[62ch]"
							>
								<h3 className="text-4xl">{item.title}</h3>
								{item.quote && (
									<p className="mt-4 text-lg font-semibold italic">{item.quote}</p>
								)}
								<div className="soin mt-8">{item.body}</div>
								{item.legal && (
									<p className="mt-10 text-sm text-muted">
										<strong>Mentions légales :</strong>{" "}
										{item.legal.charAt(0).toLowerCase() + item.legal.slice(1)}
									</p>
								)}
							</div>
						))}
					</div>

					{/* Les 4 images restent montées : fondu enchaîné, aucun changement de src */}
					<div className="relative hidden aspect-[3/4] w-full overflow-hidden rounded-primary md:block">
						{techniques.map((item, i) => (
							<img
								key={item.id}
								src={item.image}
								alt=""
								data-active={i === active}
								className="soin-panel-img absolute inset-0 h-full w-full object-cover"
							/>
						))}
					</div>
				</div>
			</Container>
		</section>
	);
}
