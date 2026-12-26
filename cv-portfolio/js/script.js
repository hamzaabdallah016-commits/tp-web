/* ===== CV / Portfolio ===== */

/* ----- 1. Mode sombre / clair ----- */
const boutonTheme = document.querySelector("#bouton-theme");

function appliquerTheme(theme) {
  const estSombre = theme === "sombre";
  document.body.classList.toggle("sombre", estSombre);
  boutonTheme.textContent = estSombre ? "Mode clair" : "Mode sombre";
}

boutonTheme.addEventListener("click", () => {
  const nouveauTheme = document.body.classList.contains("sombre") ? "clair" : "sombre";
  appliquerTheme(nouveauTheme);
  localStorage.setItem("theme", nouveauTheme);
});

// Au chargement, on reprend le dernier thème choisi
appliquerTheme(localStorage.getItem("theme"));


/* ----- 2. Bouton « retour en haut » ----- */
const boutonHaut = document.querySelector("#bouton-haut");

window.addEventListener("scroll", () => {
  // Le bouton apparaît après 400 pixels de défilement
  boutonHaut.classList.toggle("visible", window.scrollY > 400);
});

boutonHaut.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
});


/* ----- 3. Affichage animé des compétences ----- */
const competences = document.querySelectorAll(".competence");

// L'observateur nous prévient quand un élément entre dans l'écran
const observateur = new IntersectionObserver((elements) => {
  elements.forEach((element) => {
    if (element.isIntersecting) {
      element.target.classList.add("visible");
      observateur.unobserve(element.target);
    }
  });
});

competences.forEach((competence) => {
  competence.classList.add("cachee");
  observateur.observe(competence);
});


/* ----- 4. Validation du formulaire de contact ----- */
const formulaire = document.querySelector("#formulaire-contact");
const confirmation = document.querySelector("#confirmation");

// Affiche le message d'erreur sous un champ (texte vide = pas d'erreur)
function afficherErreur(idChamp, texte) {
  document.querySelector("#erreur-" + idChamp).textContent = texte;
}

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault(); // empêche le rechargement de la page

  const nom = formulaire.nom.value.trim();
  const email = formulaire.email.value.trim();
  const message = formulaire.message.value.trim();

  // Format attendu : texte@texte.texte
  const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nomValide = nom.length >= 2;
  const emailValide = formatEmail.test(email);
  const messageValide = message.length >= 10;

  afficherErreur("nom", nomValide ? "" : "Entrez votre nom (2 caractères minimum).");
  afficherErreur("email", emailValide ? "" : "Entrez un e-mail valide, par exemple nom@mail.com.");
  afficherErreur("message", messageValide ? "" : "Écrivez un message d'au moins 10 caractères.");

  if (nomValide && emailValide && messageValide) {
    // Pas de serveur dans ce TP : le message est validé mais pas envoyé
    confirmation.textContent = "Merci " + nom + ", votre message est valide (démonstration, sans envoi).";
    formulaire.reset();
  } else {
    confirmation.textContent = "";
  }
});
