/* ===== Pierre–Feuille–Ciseaux ===== */

/* ----- Règles du jeu ----- */
const coups = ["pierre", "feuille", "ciseaux"];
const POINTS_POUR_GAGNER = 5;

const emojis = {
  pierre: "✊",
  feuille: "✋",
  ciseaux: "✌️"
};

// Chaque coup est associé au coup qu'il bat
const bat = {
  pierre: "ciseaux",
  feuille: "pierre",
  ciseaux: "feuille"
};

/* ----- État de la partie ----- */
let scoreJoueur = 0;
let scoreOrdinateur = 0;

/* ----- Éléments de la page ----- */
const affichageScoreJoueur = document.querySelector("#score-joueur");
const affichageScoreOrdinateur = document.querySelector("#score-ordinateur");
const mainJoueur = document.querySelector("#main-joueur");
const mainOrdinateur = document.querySelector("#main-ordinateur");
const message = document.querySelector("#message");
const boutonsCoup = document.querySelectorAll("[data-coup]");
const boutonRejouer = document.querySelector("#rejouer");
const listeManches = document.querySelector("#liste-manches");


/* ----- Logique ----- */
function choisirCoupOrdinateur() {
  // Math.random() donne un nombre entre 0 et 1 (1 exclu) -> indice 0, 1 ou 2
  const indice = Math.floor(Math.random() * coups.length);
  return coups[indice];
}

function trouverResultat(coupJoueur, coupOrdinateur) {
  if (coupJoueur === coupOrdinateur) return "Égalité";
  if (bat[coupJoueur] === coupOrdinateur) return "Gagné";
  return "Perdu";
}

function jouerManche(coupJoueur) {
  const coupOrdinateur = choisirCoupOrdinateur();
  const resultat = trouverResultat(coupJoueur, coupOrdinateur);

  if (resultat === "Gagné") scoreJoueur++;
  if (resultat === "Perdu") scoreOrdinateur++;

  afficherMain(mainJoueur, emojis[coupJoueur]);
  afficherMain(mainOrdinateur, emojis[coupOrdinateur]);
  afficherScores();
  message.textContent = resultat + " ! " + coupJoueur + " contre " + coupOrdinateur + ".";

  ajouterHistorique(coupJoueur, coupOrdinateur, resultat);
  verifierFinDePartie();
}


/* ----- Affichage ----- */
function afficherScores() {
  affichageScoreJoueur.textContent = scoreJoueur;
  affichageScoreOrdinateur.textContent = scoreOrdinateur;
}

function afficherMain(element, emoji) {
  element.textContent = emoji;
  // On retire la classe puis on la remet pour relancer l'animation.
  // Lire offsetWidth oblige le navigateur à prendre en compte le retrait.
  element.classList.remove("animee");
  element.offsetWidth;
  element.classList.add("animee");
}

function ajouterHistorique(coupJoueur, coupOrdinateur, resultat) {
  const ligne = document.createElement("li");
  ligne.textContent =
    emojis[coupJoueur] + " contre " + emojis[coupOrdinateur] + " : " + resultat.toLowerCase();
  listeManches.append(ligne);
}

function activerBoutons(actifs) {
  boutonsCoup.forEach((bouton) => {
    bouton.disabled = !actifs;
  });
}


/* ----- Fin de partie et réinitialisation ----- */
function verifierFinDePartie() {
  if (scoreJoueur < POINTS_POUR_GAGNER && scoreOrdinateur < POINTS_POUR_GAGNER) {
    return; // la partie continue
  }

  message.textContent = scoreJoueur > scoreOrdinateur
    ? "Bravo, vous gagnez la partie !"
    : "L'ordinateur gagne la partie.";
  activerBoutons(false);
  boutonRejouer.textContent = "Rejouer";
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  afficherScores();
  mainJoueur.textContent = "❔";
  mainOrdinateur.textContent = "❔";
  message.textContent = "Choisissez votre coup.";
  listeManches.innerHTML = "";
  activerBoutons(true);
  boutonRejouer.textContent = "Réinitialiser";
}


/* ----- Événements ----- */
boutonsCoup.forEach((bouton) => {
  bouton.addEventListener("click", () => jouerManche(bouton.dataset.coup));
});

boutonRejouer.addEventListener("click", reinitialiser);
