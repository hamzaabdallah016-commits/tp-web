/* ===== Restaurant Sel & Zitoun ===== */

/* ----- 1. Menu hamburger (mobile) ----- */
const boutonMenu = document.querySelector("#bouton-menu");
const menu = document.querySelector("#menu");

function changerMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  boutonMenu.setAttribute("aria-expanded", ouvert);
  boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
}

boutonMenu.addEventListener("click", () => {
  const estOuvert = menu.classList.contains("ouvert");
  changerMenu(!estOuvert);
});

// Le menu se ferme quand on choisit un lien
menu.addEventListener("click", () => changerMenu(false));


/* ----- 2. Validation de la réservation ----- */
const formulaire = document.querySelector("#formulaire-reservation");
const confirmation = document.querySelector("#confirmation");

// Affiche le message d'erreur sous un champ (texte vide = pas d'erreur)
function afficherErreur(idChamp, texte) {
  document.querySelector("#erreur-" + idChamp).textContent = texte;
}

// Renvoie un texte vide si la date est correcte, sinon le message d'erreur
function verifierDate(texteDate) {
  if (texteDate === "") return "Choisissez une date.";

  const dateChoisie = new Date(texteDate + "T00:00");
  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0); // on compare les jours, pas les heures

  if (dateChoisie < aujourdhui) return "Choisissez une date à venir.";
  if (dateChoisie.getDay() === 1) return "Le restaurant est fermé le lundi.";
  return "";
}

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault(); // empêche le rechargement de la page

  const nom = formulaire.nom.value.trim();
  const date = formulaire.date.value;
  const personnes = Number(formulaire.personnes.value);

  const personnesValides = Number.isInteger(personnes) && personnes >= 1 && personnes <= 12;

  const erreurNom = nom.length >= 2 ? "" : "Entrez votre nom (2 caractères minimum).";
  const erreurDate = verifierDate(date);
  const erreurPersonnes = personnesValides ? "" : "Entrez un nombre entre 1 et 12.";

  afficherErreur("nom", erreurNom);
  afficherErreur("date", erreurDate);
  afficherErreur("personnes", erreurPersonnes);

  if (erreurNom === "" && erreurDate === "" && erreurPersonnes === "") {
    const dateLisible = new Date(date + "T00:00").toLocaleDateString("fr-FR");
    // Pas de serveur dans ce TP : la réservation est validée mais pas envoyée
    confirmation.textContent =
      "Merci " + nom + ", demande valide pour le " + dateLisible +
      ", " + personnes + " pers. (démonstration, sans envoi).";
    formulaire.reset();
  } else {
    confirmation.textContent = "";
  }
});
