import reflexologie from "../assets/plant.jpeg";
import fleursDeBach from "../assets/fleurs-de-bach.jpg";
import massage from "../assets/naturo.webp";
import drainage from "../assets/drainage-lymphatique.jpg";

// Source unique des accompagnements (onglets desktop + accordéon mobile)
export const techniques = [
	{
		id: "reflexologie",
		title: "Réflexologie plantaire",
		quote: "« Là où se trouvent les pieds, commence le voyage. » Lao Tseu",
		image: reflexologie,
		body: (
			<>
				<p>
					La réflexologie plantaire est une technique de massage
					millénaire qui procure un moment de profonde relaxation et
					de mieux-être. C’est une méthode douce et naturelle,
					adaptée à tous.
				</p>
				<p>
					Des pressions sur des zones réflexes du pied agissent sur le
					corps pour dénouer des tensions, relancer la force vitale,
					soutenir les capacités d’auto-restauration, améliorer la
					qualité du sommeil et renforcer la circulation d’énergie.
				</p>
				<p>
					La séance commence par un échange afin d’établir votre état
					de santé et d’écarter d’éventuelles contre-indications.
				</p>
				<h4>À quel rythme ?</h4>
				<p>
					En entretien et prévention, une séance par mois ou à chaque
					changement de saison. Pour des troubles fonctionnels
					anciens ou bien installés, 3 à 5 séances espacées de 10
					jours à 3 semaines.
				</p>
			</>
		),
		legal: "Le réflexologue ne pose aucun diagnostic médical, n’intervient dans aucune décision thérapeutique et ne se substitue en aucun cas à une consultation ou à un traitement médical.",
	},
	{
		id: "fleurs-de-bach",
		title: "Fleurs de Bach",
		quote: "Un voyage au cœur de soi.",
		image: fleursDeBach,
		body: (
			<>
				<p>
					Les fleurs de Bach sont des élixirs floraux naturels. Le Dr
					Edouard Bach, médecin anglais convaincu de l’impact des
					émotions sur la santé, élabore 38 élixirs qui nous invitent
					à reprendre contact avec nos états émotionnels gênants,
					figés ou difficiles, pour les accueillir, les apprivoiser et
					cheminer vers une harmonie intérieure.
				</p>
				<h4>Pour qui ?</h4>
				<p>
					Pour toute personne à la recherche d’un équilibre
					émotionnel. C’est une méthode douce et naturelle, adaptée à
					tous.
				</p>
				<h4>Pourquoi ?</h4>
				<p>
					Pour harmoniser des états émotionnels tels que la peur, les
					chocs émotionnels, les incertitudes, les doutes, le
					découragement, la tristesse, la colère, le manque de
					confiance, l’impatience…
				</p>
			</>
		),
	},
	{
		id: "massage",
		title: "Massage relaxant californien",
		image: massage,
		body: (
			<>
				<p>
					Le massage relaxant allie des gestes doux et fluides à des
					mouvements amples et fermes sur l’ensemble du corps. Les
					bienfaits sont immédiats.
				</p>
				<p>
					Ce soin vous invite à vous abandonner à une relaxation
					totale : détente du corps et de l’esprit, apaisement et
					soulagement des tensions physiques et émotionnelles du
					quotidien.
				</p>
				<p>
					En naturopathie, il agit en prévention et en hygiénisme pour
					une meilleure vitalité, un ressourcement, une reconnexion à
					soi.
				</p>
			</>
		),
		legal: "Le massage relaxant ne pose aucun diagnostic médical, n’intervient dans aucune décision thérapeutique et ne se substitue en aucun cas à une consultation ou à un traitement médical.",
	},
	{
		id: "drainage",
		title: "Drainage lymphatique manuel",
		image: drainage,
		body: (
			<>
				<p>
					Le drainage lymphatique manuel est une technique de massage
					doux qui stimule la circulation de la lymphe et aide
					l’organisme à évacuer ses toxines. La lymphe, chargée de
					combattre les infections et de nettoyer l’organisme,
					circule dans tout le corps par un réseau de vaisseaux et de
					ganglions.
				</p>
				<h4>Comment se pratique-t-il ?</h4>
				<p>
					Des mouvements lents et rythmés, effectués avec les doigts
					et la paume de la main sur l’ensemble du corps. Un vrai
					moment de détente.
				</p>
				<h4>Les bienfaits</h4>
				<p>
					Circulation lymphatique stimulée, digestion améliorée,
					système immunitaire renforcé, jambes lourdes soulagées,
					douleurs chroniques diminuées. À pratiquer en cure ou à
					chaque changement de saison.
				</p>
			</>
		),
		legal: "Le drainage lymphatique ne pose aucun diagnostic médical, n’intervient dans aucune décision thérapeutique et ne se substitue en aucun cas à une consultation ou à un traitement médical.",
	},
];
