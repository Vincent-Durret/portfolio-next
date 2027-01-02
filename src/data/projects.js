import cpks from "../../public/images/portofolio/website/cpks.webp";
import siesta from "../../public/images/portofolio/website/siesta.webp";
import lanterne from "../../public/images/portofolio/website/derniere-lanterne.webp";
import excellium from "../../public/images/portofolio/website/excellium-nutrition.webp";
import cityweed from "../../public/images/portofolio/website/cityweed-cbd.webp";
import utb from "../../public/images/portofolio/website/utb-stock.webp";

// background / color : couleurs de la marque, utilisées en pleine largeur.
// role : facultatif, ce que j'ai fait sur le projet.
// site / code : liens facultatifs, affichés seulement s'ils sont renseignés.
export const projects = [
  {
    id: "cpks",
    name: "CP&KS",
    type: "Site vitrine",
    tools: "Next.js, Sanity",
    description:
      "Le site d'un cabinet de kinés et d'ostéopathes. On y découvre les soins, les lieux et l'équipe, et on peut prendre rendez-vous dès l'accueil.",
    role: "développement du site, d'après une maquette fournie.",
    image: cpks,
    background: "#d5e8f4",
    color: "#123f63",
    site: "https://www.cpks-le-chesnay.fr/",
  },
  {
    id: "siesta",
    name: "Siesta",
    type: "Application Shopify",
    tools: "publiée sur l'App Store Shopify",
    description:
      "Partir en vacances sans fermer sa boutique en ligne. Le commerçant choisit ses dates, Siesta prévient les visiteurs, affiche la date d'expédition et s'arrête toute seule au retour.",
    role: "conception et développement.",
    image: siesta,
    background: "#ffb27d",
    color: "#1b2c4d",
    site: "https://apps.shopify.com/siesta-vacation-mode",
    siteLabel: "Voir l'application",
  },
  {
    id: "lanterne",
    name: "La Dernière Lanterne",
    type: "Jeu d'aventure 2D",
    tools: "Godot",
    description:
      "Les lanternes du village de Komorebi s'éteignent une à une. À vous de les rallumer : trois donjons, des boss, des quêtes, et un peu de pêche pour souffler. À jouer sur ordinateur. Graphismes : Cute Fantasy, de Kenmi.",
    role: "conception et développement.",
    image: lanterne,
    background: "#1a1826",
    color: "#ffdd75",
    site: "https://garefunkle.itch.io/la-derniere-lanterne",
    siteLabel: "Jouer sur itch.io",
  },
  {
    id: "excellium",
    name: "Excellium Nutrition",
    type: "Boutique en ligne",
    tools: "WordPress, WooCommerce",
    description:
      "Une boutique de compléments alimentaires pour sportifs, avec des filtres de recherche, des points de fidélité et le suivi Mondial Relay.",
    role: "design, développement et photos des produits.",
    image: excellium,
    background: "#fbe9d0",
    color: "#2b1710",
  },
  {
    id: "cityweed",
    name: "City Weed CBD",
    type: "Boutique en ligne",
    tools: "WordPress, WooCommerce",
    description:
      "Une boutique de CBD avec espace client, paiement simplifié et suivi des colis. Le client m'a laissé carte blanche sur le design.",
    role: "design, développement et photos des produits.",
    image: cityweed,
    background: "#14090f",
    color: "#ff8cc0",
    site: "https://cityweed-cbd.com/",
  },
  {
    id: "utb",
    name: "Univers Terrasses Bois",
    type: "Application interne",
    tools: "Vue.js, Firebase",
    description:
      "Le stock d'une entreprise de terrasses en bois, suivi en temps réel. Le patron et les employés ont chacun leurs accès.",
    role: "développement.",
    image: utb,
    background: "#f5a524",
    color: "#1d1303",
    code: "https://github.com/Vincent-Durret/UTB-Stock",
  },
];
