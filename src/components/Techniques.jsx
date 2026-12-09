import { useRef, useState } from "react";
import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import { techniques } from "../data/techniques";

export default function Techniques() {
	const [active, setActive] = useState(0);
	const tabsRef = useRef([]);
	const t = techniques[active];

	const select = (i) => setActive(i);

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
		select(next);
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
					className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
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
								onClick={() => select(i)}
								className="group flex flex-col justify-start text-left"
							>
								<span
									className={`block overflow-hidden rounded-primary ring-offset-4 transition ${
										selected ? "ring-2 ring-gold-deep" : "opacity-70 group-hover:opacity-100"
									}`}
								>
									<img
										src={item.image}
										alt=""
										className="aspect-[4/3] w-full object-cover"
									/>
								</span>
								<span
									className={`mt-3 block font-title text-2xl leading-tight md:text-[1.7rem] ${
										selected ? "text-primary" : "text-muted group-hover:text-primary"
									}`}
								>
									{item.title}
								</span>
							</button>
						);
					})}
				</div>

				<div
					role="tabpanel"
					id="panel-soin"
					aria-labelledby={`tab-${t.id}`}
					tabIndex={0}
					className="mt-10 grid gap-10 rounded-primary bg-nothing p-8 md:mt-14 md:grid-cols-[1fr_18rem] md:p-12"
				>
					<div className="max-w-[62ch]">
						<h3 className="text-4xl">{t.title}</h3>
						{t.quote && (
							<p className="mt-4 text-lg font-semibold italic">{t.quote}</p>
						)}
						<div className="soin mt-8">{t.body}</div>
						{t.legal && (
							<p className="mt-10 text-sm text-muted">
								<strong>Mentions légales :</strong>{" "}
								{t.legal.charAt(0).toLowerCase() + t.legal.slice(1)}
							</p>
						)}
					</div>
					<img
						key={t.id}
						src={t.image}
						alt=""
						className="hidden aspect-[3/4] w-full rounded-primary object-cover md:block"
					/>
				</div>
			</Container>
		</section>
	);
}
