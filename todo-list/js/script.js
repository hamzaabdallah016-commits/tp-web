/* ===== To-Do List ===== */

const formulaire = document.querySelector("#formulaire-tache");
const champTache = document.querySelector("#nouvelle-tache");
const erreur = document.querySelector("#erreur");
const compteur = document.querySelector("#compteur");
const listeTaches = document.querySelector("#liste-taches");
const listeVide = document.querySelector("#liste-vide");
const boutonsFiltre = document.querySelectorAll("[data-filtre]");

/* ----- Données ----- */
// Chaque tâche est un objet : { texte: "...", terminee: true ou false }
// Au premier lancement, localStorage est vide : on part d'un tableau vide
let taches = JSON.parse(localStorage.getItem("taches")) || [];
let filtreActif = "toutes";


/* ----- Mise à jour : sauvegarde puis affichage ----- */
function mettreAJour() {
  localStorage.setItem("taches", JSON.stringify(taches));
  afficherTaches();
}

function filtrerTaches() {
  if (filtreActif === "actives") {
    return taches.filter((tache) => !tache.terminee);
  }
  if (filtreActif === "terminees") {
    return taches.filter((tache) => tache.terminee);
  }
  return taches;
}

function afficherTaches() {
  const tachesVisibles = filtrerTaches();

  // On vide la liste puis on la reconstruit
  listeTaches.innerHTML = "";
  tachesVisibles.forEach((tache) => {
    listeTaches.append(creerElementTache(tache));
  });

  listeVide.hidden = tachesVisibles.length > 0;

  const restantes = taches.filter((tache) => !tache.terminee).length;
  compteur.textContent = restantes > 1
    ? restantes + " tâches restantes"
    : restantes + " tâche restante";
}


/* ----- Création d'une ligne de la liste ----- */
function creerBouton(texte, classe, action) {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.className = classe;
  bouton.addEventListener("click", action);
  return bouton;
}

function creerElementTache(tache) {
  const ligne = document.createElement("li");
  ligne.className = "tache";
  ligne.classList.toggle("terminee", tache.terminee);

  const caseACocher = document.createElement("input");
  caseACocher.type = "checkbox";
  caseACocher.checked = tache.terminee;
  caseACocher.setAttribute("aria-label", "Terminer : " + tache.texte);
  caseACocher.addEventListener("change", () => {
    tache.terminee = caseACocher.checked;
    mettreAJour();
  });

  // textContent (et non innerHTML) : le texte saisi n'est jamais lu comme du HTML
  const texte = document.createElement("span");
  texte.className = "texte-tache";
  texte.textContent = tache.texte;

  const boutonModifier = creerBouton("Modifier", "modifier", () => {
    modifierTache(tache, texte);
  });

  const boutonSupprimer = creerBouton("Supprimer", "supprimer", () => {
    taches = taches.filter((autreTache) => autreTache !== tache);
    mettreAJour();
  });

  ligne.append(caseACocher, texte, boutonModifier, boutonSupprimer);
  return ligne;
}


/* ----- Modification : le texte devient un champ de saisie ----- */
function modifierTache(tache, texte) {
  const champ = document.createElement("input");
  champ.type = "text";
  champ.maxLength = 100;
  champ.className = "texte-tache";
  champ.value = tache.texte;
  champ.setAttribute("aria-label", "Modifier la tâche");

  texte.replaceWith(champ);
  champ.focus();

  // Entrée fait quitter le champ, et quitter le champ enregistre
  champ.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Enter") {
      champ.blur();
    }
  });

  champ.addEventListener("blur", () => {
    const nouveauTexte = champ.value.trim();
    if (nouveauTexte !== "") {
      tache.texte = nouveauTexte;
    }
    mettreAJour();
  });
}


/* ----- Ajout d'une tâche (bouton ou touche Entrée) ----- */
formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();

  const texte = champTache.value.trim();
  if (texte === "") {
    erreur.textContent = "Écrivez une tâche avant d'ajouter.";
    return;
  }

  erreur.textContent = "";
  taches.push({ texte: texte, terminee: false });
  champTache.value = "";
  mettreAJour();
});


/* ----- Filtres ----- */
boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    filtreActif = bouton.dataset.filtre;
    boutonsFiltre.forEach((autreBouton) => {
      autreBouton.setAttribute("aria-pressed", autreBouton === bouton);
    });
    afficherTaches();
  });
});


/* ----- Premier affichage ----- */
afficherTaches();
