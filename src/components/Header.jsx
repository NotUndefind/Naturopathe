import { useState } from "react";
import Button from "./common/Button";
import logo from "../assets/logormb.png";

const links = [
	["À propos", "#firstSection"],
	["La naturopathie", "#whatIsIt"],
	["Accompagnements", "#MonAccompagnement"],
	["Tarifs", "#Prestation"],
];

export default function Header() {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	return (
		<header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
			<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 px-5 py-3 md:px-8">
				<a href="#top" className="flex items-center gap-3" onClick={close}>
					<img src={logo} alt="" className="h-11 w-11" />
					<span className="leading-tight">
						<span className="block font-title text-2xl font-semibold leading-none">Bénédicte Manin</span>
						<span className="block text-sm text-muted">Naturopathe</span>
					</span>
				</a>

				<button
					type="button"
					className="-mr-2 grid h-11 w-11 place-items-center rounded-full md:hidden"
					aria-expanded={open}
					aria-controls="menu-principal"
					aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
					onClick={() => setOpen((o) => !o)}
				>
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
						{open ? (
							<path d="M18 6 6 18M6 6l12 12" />
						) : (
							<path d="M4 8h16M4 16h16" />
						)}
					</svg>
				</button>

				<nav
					id="menu-principal"
					aria-label="Navigation principale"
					className={`${open ? "flex" : "hidden"} w-full flex-col gap-1 pb-4 pt-2 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:p-0`}
				>
					{links.map(([label, href]) => (
						<a
							key={href}
							href={href}
							onClick={close}
							className="py-2 text-[0.95rem] text-primary decoration-hover decoration-2 underline-offset-8 hover:underline md:py-0"
						>
							{label}
						</a>
					))}
					<Button href="#Contact" className="mt-3 md:mt-0">
						Prendre rendez-vous
					</Button>
				</nav>
			</div>
		</header>
	);
}
