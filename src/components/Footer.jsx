import Container from "./common/Container";
import logo from "../assets/logoNamermb.png";

export default function Footer() {
	return (
		<footer className="border-t border-line py-10">
			<Container className="flex flex-col items-center gap-6 text-sm text-muted md:flex-row md:justify-between">
				<img src={logo} alt="Bénédicte Manin" className="h-16 w-auto" />
				<p>© {new Date().getFullYear()} Bénédicte Manin, naturopathe</p>
				<p>
					Site réalisé par{" "}
					<a href="https://julesbourin.com" className="underline underline-offset-4 hover:text-primary">
						Jules Bourin
					</a>
				</p>
			</Container>
		</footer>
	);
}
