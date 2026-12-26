/* ===== Convertisseur d'unités ===== */

/* ----- Données ----- */
// Longueur et masse : chaque unité indique sa valeur dans l'unité de base
// (le mètre et le gramme). Exemple : 1 km = 1000 m.
// La température n'a pas de facteur, car elle se calcule avec des formules.
const unites = {
  longueur: {
    mm: { nom: "Millimètre (mm)", facteur: 0.001 },
    cm: { nom: "Centimètre (cm)", facteur: 0.01 },
    m: { nom: "Mètre (m)", facteur: 1 },
    km: { nom: "Kilomètre (km)", facteur: 1000 },
    po: { nom: "Pouce (po)", facteur: 0.0254 },
    mi: { nom: "Mile (mi)", facteur: 1609.344 }
  },
  masse: {
    mg: { nom: "Milligramme (mg)", facteur: 0.001 },
    g: { nom: "Gramme (g)", facteur: 1 },
    kg: { nom: "Kilogramme (kg)", facteur: 1000 },
    t: { nom: "Tonne (t)", facteur: 1000000 },
    lb: { nom: "Livre (lb)", facteur: 453.59237 }
  },
  temperature: {
    "°C": { nom: "Celsius (°C)" },
    "°F": { nom: "Fahrenheit (°F)" },
    "K": { nom: "Kelvin (K)" }
  }
};

const formulaire = document.querySelector("#formulaire");
const categorie = document.querySelector("#categorie");
const champValeur = document.querySelector("#valeur");
const uniteDepart = document.querySelector("#unite-depart");
const uniteArrivee = document.querySelector("#unite-arrivee");
const boutonInverser = document.querySelector("#inverser");
const erreur = document.querySelector("#erreur");
const resultat = document.querySelector("#resultat");


/* ----- Remplir les deux listes selon la catégorie ----- */
function remplirUnites() {
  const unitesCategorie = unites[categorie.value];

  uniteDepart.innerHTML = "";
  uniteArrivee.innerHTML = "";

  for (const symbole in unitesCategorie) {
    const nom = unitesCategorie[symbole].nom;
    uniteDepart.append(new Option(nom, symbole));
    uniteArrivee.append(new Option(nom, symbole));
  }

  // Par défaut, on choisit deux unités différentes
  uniteArrivee.selectedIndex = 1;
}


/* ----- Calculs ----- */
function convertirTemperature(valeur, depart, arrivee) {
  // Étape 1 : tout ramener en Celsius
  let celsius = valeur;
  if (depart === "°F") celsius = (valeur - 32) * 5 / 9;
  if (depart === "K") celsius = valeur - 273.15;

  // Étape 2 : passer de Celsius à l'unité d'arrivée
  if (arrivee === "°F") return celsius * 9 / 5 + 32;
  if (arrivee === "K") return celsius + 273.15;
  return celsius;
}

function convertir(valeur, depart, arrivee) {
  if (categorie.value === "temperature") {
    return convertirTemperature(valeur, depart, arrivee);
  }
  // On passe par l'unité de base : départ -> base -> arrivée
  const unitesCategorie = unites[categorie.value];
  return valeur * unitesCategorie[depart].facteur / unitesCategorie[arrivee].facteur;
}

// Arrondi à 6 chiffres significatifs pour les petits nombres,
// à 3 décimales pour les autres. Format français : 1 234,5
function formater(nombre) {
  const options = Math.abs(nombre) < 1
    ? { maximumSignificantDigits: 6 }
    : { maximumFractionDigits: 3 };
  return nombre.toLocaleString("fr-FR", options);
}


/* ----- Vérification de la saisie ----- */
// Renvoie le message d'erreur, ou un texte vide si tout va bien
function verifierSaisie(saisie, valeur) {
  if (saisie === "") return "Entrez une valeur à convertir.";
  if (!Number.isFinite(valeur)) return "Entrez un nombre, par exemple 12,5.";
  if (valeur < 0 && categorie.value !== "temperature") return "Entrez une valeur positive.";
  return "";
}


/* ----- Affichage du résultat ----- */
function afficherResultat() {
  const saisie = champValeur.value.trim();
  const valeur = Number(saisie.replace(",", ".")); // accepte 1,5 et 1.5

  erreur.textContent = verifierSaisie(saisie, valeur);

  if (erreur.textContent !== "") {
    resultat.textContent = "–";
    return;
  }

  const depart = uniteDepart.value;
  const arrivee = uniteArrivee.value;
  const valeurConvertie = convertir(valeur, depart, arrivee);

  resultat.textContent =
    formater(valeur) + " " + depart + " = " + formater(valeurConvertie) + " " + arrivee;
}


/* ----- Événements ----- */
categorie.addEventListener("change", () => {
  remplirUnites();
  afficherResultat();
});

champValeur.addEventListener("input", afficherResultat);
uniteDepart.addEventListener("change", afficherResultat);
uniteArrivee.addEventListener("change", afficherResultat);

boutonInverser.addEventListener("click", () => {
  const ancienDepart = uniteDepart.value;
  uniteDepart.value = uniteArrivee.value;
  uniteArrivee.value = ancienDepart;
  afficherResultat();
});

// La touche Entrée ne doit pas recharger la page
formulaire.addEventListener("submit", (evenement) => evenement.preventDefault());


/* ----- Premier affichage ----- */
remplirUnites();
afficherResultat();
