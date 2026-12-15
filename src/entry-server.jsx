import { renderToString } from "react-dom/server";
import App from "./App";

// Rendu HTML de la page au build (scripts/prerender.js) : le contenu est
// présent dans index.html sans attendre l'exécution du JavaScript.
export function render() {
	return renderToString(<App />);
}
