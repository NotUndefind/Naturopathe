import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Naturopathy from "./components/Naturopathy";
import Techniques from "./components/Techniques";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
	return (
		<>
			<a
				href="#contenu"
				className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
			>
				Aller au contenu
			</a>
			<Header />
			<main id="contenu">
				<Hero />
				<About />
				<Naturopathy />
				<Techniques />
				<Pricing />
				<Contact />
			</main>
			<Footer />
		</>
	);
}
