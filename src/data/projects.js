import cpks from "../../public/images/portofolio/website/cpks.webp";
import siesta from "../../public/images/portofolio/website/siesta.webp";
import lanterne from "../../public/images/portofolio/website/derniere-lanterne.webp";
import excellium from "../../public/images/portofolio/website/excellium-nutrition.webp";
import cityweed from "../../public/images/portofolio/website/cityweed-cbd.webp";
import impact from "../../public/images/portofolio/website/impact-cbd-shop.webp";
import utb from "../../public/images/portofolio/website/utb-stock.webp";
import givi from "../../public/images/portofolio/website/givi-agence-digitale.webp";
import traveler from "../../public/images/portofolio/website/traveler.webp";

// background / color : couleurs de la marque, utilisées en pleine largeur.
// site / code : liens facultatifs, affichés seulement s'ils sont renseignés.
export const projects = [
  {
    id: "cpks",
    name: "CP&KS",
    type: "Site vitrine",
    tools: "Next.js, Sanity",
    description:
      "Un cabinet de kinésithérapie et d'ostéopathie au Chesnay. Présentation des soins, du cabinet et de l'équipe, avec prise de rendez-vous.",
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
      "Le commerçant programme ses vacances : une bannière prévient les visiteurs, les fiches produits affichent la date d'expédition, et tout se désactive au retour.",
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
      "Les lanternes d'un village s'éteignent, et un apprenti part chercher la flamme d'origine. Donjons, boss, quêtes, pêche et cycle jour / nuit. À jouer sur ordinateur. Graphismes : pack Cute Fantasy de Kenmi.",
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
      "Compléments alimentaires pour sportifs. Design complet du site, filtres de recherche, points de fidélité, suivi Mondial Relay et photos des produits.",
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
      "Design libre de bout en bout, espace client, paiement simplifié, suivi des colis et shooting photo.",
    image: cityweed,
    background: "#14090f",
    color: "#ff8cc0",
    site: "https://cityweed-cbd.com/",
  },
  {
    id: "impact",
    name: "Impact CBD Shop",
    type: "Boutique en ligne",
    tools: "Shopify",
    description:
      "Un thème sur mesure, parti d'une base Shopify vierge. Espace client, suivi La Poste et tracking Google Ads.",
    image: impact,
    background: "#08780f",
    color: "#ffffff",
  },
  {
    id: "utb",
    name: "Univers Terrasses Bois",
    type: "Application interne",
    tools: "Vue.js, Firebase",
    description:
      "Gestion de stock en temps réel, avec des accès différents pour le patron et les employés.",
    image: utb,
    background: "#f5a524",
    color: "#1d1303",
    code: "https://github.com/Vincent-Durret/UTB-Stock",
  },
  {
    id: "givi",
    name: "GIVI Agence Digitale",
    type: "Site vitrine",
    tools: "Next.js",
    description: "Maquette dessinée par ma compagne, développement par moi.",
    image: givi,
    background: "#6b4f3f",
    color: "#fff3ea",
    code: "https://github.com/Vincent-Durret/givi-agence-digitale-next",
  },
  {
    id: "traveler",
    name: "Traveler",
    type: "Jeu de plateforme",
    tools: "Python, Pygame",
    description:
      "Un ami graphiste a dessiné les personnages et la carte, j'ai programmé le jeu.",
    image: traveler,
    background: "#9be7fb",
    color: "#0c2f2a",
    code: "https://github.com/Vincent-Durret/work-traveler",
  },
];

// Projets sans capture : boutique fermée, ou contribution à un site existant.
export const otherProjects = [
  {
    name: "Cagette",
    description: "Une boutique Shopify, aujourd'hui fermée.",
  },
  {
    name: "Barely",
    description:
      "Mise en place du système de livraison. Le site lui-même n'est pas de moi.",
  },
];
