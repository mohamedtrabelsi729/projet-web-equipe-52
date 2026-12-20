
const btnMenu = document.getElementById("btnMenu");
const menuListe = document.getElementById("menuListe");

if (btnMenu && menuListe) {
  btnMenu.addEventListener("click", function () {
    menuListe.classList.toggle("ouvert");
  });
}


const formulaire = document.getElementById("formContact");


 
function definirEtatChamp(element, estValide) {
  if (!element) {
    return;
  }
  element.classList.remove("champ-valide", "champ-invalide");
  if (estValide) {
    element.classList.add("champ-valide");
  } else {
    element.classList.add("champ-invalide");
  }
}


function verifierNom() {
  const champNom = document.getElementById("nom");
  const champPrenom = document.getElementById("prenom");
  const erreurNom = document.getElementById("erreurNom");
  const erreurPrenom = document.getElementById("erreurPrenom");

  const valeurNom = champNom.value.trim();
  const valeurPrenom = champPrenom.value.trim();
  const motifLettres = /^[A-Za-zÀ-ÖØ-öø-ÿ\s-]+$/;

  let nomValide = true;
  let prenomValide = true;

  if (valeurNom.length < 3 || !motifLettres.test(valeurNom)) {
    erreurNom.textContent = "Le nom doit contenir au moins 3 lettres (sans chiffres).";
    definirEtatChamp(champNom, false);
    nomValide = false;
  } else {
    erreurNom.textContent = "";
    definirEtatChamp(champNom, true);
  }

  if (valeurPrenom.length < 3 || !motifLettres.test(valeurPrenom)) {
    erreurPrenom.textContent = "Le prénom doit contenir au moins 3 lettres (sans chiffres).";
    definirEtatChamp(champPrenom, false);
    prenomValide = false;
  } else {
    erreurPrenom.textContent = "";
    definirEtatChamp(champPrenom, true);
  }

  return nomValide && prenomValide;
}


function verifierEmail() {
  const champEmail = document.getElementById("email");
  const erreurEmail = document.getElementById("erreurEmail");
  const email = champEmail.value.trim();

  const posArobase = email.indexOf("@");
  const posPoint = email.lastIndexOf(".");

  if (
    posArobase < 1 ||
    posPoint < posArobase + 2 ||
    posPoint >= email.length - 1 ||
    email.indexOf(" ") !== -1
  ) {
    erreurEmail.textContent = "Veuillez saisir une adresse e-mail valide (exemple@site.com).";
    definirEtatChamp(champEmail, false);
    return false;
  }

  erreurEmail.textContent = "";
  definirEtatChamp(champEmail, true);
  return true;
}


function verifierTelephone() {
  const champTel = document.getElementById("telephone");
  const erreurTel = document.getElementById("erreurTelephone");
  const tel = champTel.value.trim();
  const motifHuitChiffres = /^[0-9]{8}$/;

  if (!motifHuitChiffres.test(tel)) {
    erreurTel.textContent = "Le téléphone doit contenir exactement 8 chiffres.";
    definirEtatChamp(champTel, false);
    return false;
  }

  erreurTel.textContent = "";
  definirEtatChamp(champTel, true);
  return true;
}


function verifierDate() {
  const champDate = document.getElementById("dateNaissance");
  const erreurDate = document.getElementById("erreurDate");
  const valeur = champDate.value;

  if (valeur === "") {
    erreurDate.textContent = "Veuillez indiquer votre date de naissance.";
    definirEtatChamp(champDate, false);
    return false;
  }

  const aujourdhui = new Date();
  aujourdhui.setHours(0, 0, 0, 0);
  const dateSaisie = new Date(valeur + "T00:00:00");

  if (dateSaisie > aujourdhui) {
    erreurDate.textContent = "La date de naissance ne peut pas être dans le futur.";
    definirEtatChamp(champDate, false);
    return false;
  }

  erreurDate.textContent = "";
  definirEtatChamp(champDate, true);
  return true;
}


function verifierGenre() {
  const choixGenre = document.getElementsByName("genre");
  const erreurGenre = document.getElementById("erreurGenre");
  const groupeGenre = document.getElementById("groupeGenre");

  for (let i = 0; i < choixGenre.length; i++) {
    if (choixGenre[i].checked) {
      erreurGenre.textContent = "";
      definirEtatChamp(groupeGenre, true);
      return true;
    }
  }

  erreurGenre.textContent = "Veuillez sélectionner un genre.";
  definirEtatChamp(groupeGenre, false);
  return false;
}


function verifierInterets() {
  const casesInterets = document.getElementsByName("interets");
  const erreurInterets = document.getElementById("erreurInterets");
  const groupeInterets = document.getElementById("groupeInterets");

  for (let i = 0; i < casesInterets.length; i++) {
    if (casesInterets[i].checked) {
      erreurInterets.textContent = "";
      definirEtatChamp(groupeInterets, true);
      return true;
    }
  }

  erreurInterets.textContent = "Veuillez cocher au moins un centre d'intérêt.";
  definirEtatChamp(groupeInterets, false);
  return false;
}


function verifierMessage() {
  const champMessage = document.getElementById("message");
  const erreurMessage = document.getElementById("erreurMessage");
  const texte = champMessage.value.trim();

  if (texte.length < 10 || texte.length > 300) {
    erreurMessage.textContent = "Le message doit contenir entre 10 et 300 caractères.";
    definirEtatChamp(champMessage, false);
    return false;
  }

  erreurMessage.textContent = "";
  definirEtatChamp(champMessage, true);
  return true;
}


function validerFormulaire(event) {
  event.preventDefault();

  const messageSucces = document.getElementById("messageSucces");
  const toutEstValide =
    verifierNom() &
    verifierEmail() &
    verifierTelephone() &
    verifierDate() &
    verifierGenre() &
    verifierInterets() &
    verifierMessage();

  if (toutEstValide) {
    afficherDansTableau();
    viderFormulaire();
    messageSucces.textContent = "Inscription enregistrée avec succès dans le tableau ci-dessous.";
  } else {
    messageSucces.textContent = "";
  }
}


function afficherDansTableau() {
  const corpsTableau = document.getElementById("corpsTableau");
  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();
  const telephone = document.getElementById("telephone").value.trim();
  const dateNaissance = document.getElementById("dateNaissance").value;
  const participants = document.getElementById("participants").value || "1";
  const circuit = document.getElementById("circuit").value;
  const message = document.getElementById("message").value.trim();

  let genreSelectionne = "";
  const choixGenre = document.getElementsByName("genre");
  for (let i = 0; i < choixGenre.length; i++) {
    if (choixGenre[i].checked) {
      genreSelectionne = choixGenre[i].value;
    }
  }

  const listeInterets = [];
  const casesInterets = document.getElementsByName("interets");
  for (let i = 0; i < casesInterets.length; i++) {
    if (casesInterets[i].checked) {
      listeInterets.push(casesInterets[i].value);
    }
  }

  const ligne = corpsTableau.insertRow(-1);
  ligne.insertCell(0).textContent = nom + " " + prenom;
  ligne.insertCell(1).textContent = email;
  ligne.insertCell(2).textContent = telephone;
  ligne.insertCell(3).textContent = dateNaissance;
  ligne.insertCell(4).textContent = participants;
  ligne.insertCell(5).textContent = circuit;
  ligne.insertCell(6).textContent = genreSelectionne;
  ligne.insertCell(7).textContent = listeInterets.join(", ");
  ligne.insertCell(8).textContent = message;

  const celluleAction = ligne.insertCell(9);
  const boutonSupprimer = document.createElement("button");
  boutonSupprimer.type = "button";
  boutonSupprimer.textContent = "Supprimer";
  boutonSupprimer.className = "btn-supprimer";
  boutonSupprimer.addEventListener("click", supprimerLigne);
  celluleAction.appendChild(boutonSupprimer);
}


function viderFormulaire() {
  formulaire.reset();

  const idsChamps = [
    "nom",
    "prenom",
    "email",
    "telephone",
    "dateNaissance",
    "groupeGenre",
    "groupeInterets",
    "message"
  ];

  for (let i = 0; i < idsChamps.length; i++) {
    const el = document.getElementById(idsChamps[i]);
    if (el) {
      el.classList.remove("champ-valide", "champ-invalide");
    }
  }

  const idsErreurs = [
    "erreurNom",
    "erreurPrenom",
    "erreurEmail",
    "erreurTelephone",
    "erreurDate",
    "erreurGenre",
    "erreurInterets",
    "erreurMessage"
  ];

  for (let j = 0; j < idsErreurs.length; j++) {
    const spanErreur = document.getElementById(idsErreurs[j]);
    if (spanErreur) {
      spanErreur.textContent = "";
    }
  }
}


function supprimerLigne(event) {
  const bouton = event.currentTarget;
  const ligne = bouton.parentNode.parentNode;
  ligne.remove();
}


if (formulaire) {
  formulaire.addEventListener("submit", validerFormulaire);
  document.getElementById("nom").addEventListener("blur", verifierNom);
  document.getElementById("prenom").addEventListener("blur", verifierNom);
  document.getElementById("email").addEventListener("blur", verifierEmail);
  document.getElementById("telephone").addEventListener("blur", verifierTelephone);
  document.getElementById("dateNaissance").addEventListener("blur", verifierDate);
  document.getElementById("message").addEventListener("blur", verifierMessage);
}


const sectionStats = document.getElementById("statistiques");

if (sectionStats) {
  const idsCompteurs = ["compteur1", "compteur2", "compteur3", "compteur4"];
  let dejaAnime = false;

  function lancerCompteurs() {
    if (dejaAnime) {
      return;
    }
    dejaAnime = true;

    for (let i = 0; i < idsCompteurs.length; i++) {
      const element = document.getElementById(idsCompteurs[i]);
      if (!element) {
        continue;
      }
      const cible = parseInt(element.getAttribute("data-cible"), 10);
      const etapes = 40;
      const increment = cible / etapes;
      let valeurActuelle = 0;

      const minuteur = setInterval(function () {
        valeurActuelle += increment;
        if (valeurActuelle >= cible) {
          element.textContent = cible;
          clearInterval(minuteur);
        } else {
          element.textContent = Math.floor(valeurActuelle);
        }
      }, 30);
    }
  }

  if ("IntersectionObserver" in window) {
    const observateur = new IntersectionObserver(
      function (entrees) {
        if (entrees[0].isIntersecting) {
          lancerCompteurs();
          observateur.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observateur.observe(sectionStats);
  } else {
    lancerCompteurs();
  }
}


const formQuiz = document.getElementById("formQuiz");
const btnReinitialiserQuiz = document.getElementById("btnReinitialiserQuiz");

if (formQuiz) {
  formQuiz.addEventListener("submit", function (event) {
    event.preventDefault();

    const questions = ["q1", "q2", "q3", "q4"];
    const scores = { foret: 0, desert: 0, mer: 0 };
    const erreurQuiz = document.getElementById("erreurQuiz");
    const blocResultat = document.getElementById("resultatQuiz");
    const titreResultat = document.getElementById("titreResultatQuiz");
    const texteResultat = document.getElementById("texteResultatQuiz");

    for (let i = 0; i < questions.length; i++) {
      const options = document.getElementsByName(questions[i]);
      let repondu = false;

      for (let j = 0; j < options.length; j++) {
        if (options[j].checked) {
          scores[options[j].value] += 1;
          repondu = true;
        }
      }

      if (!repondu) {
        erreurQuiz.textContent = "Merci de répondre aux 4 questions avant de valider.";
        blocResultat.classList.add("cache");
        return;
      }
    }

    erreurQuiz.textContent = "";

    if (scores.desert >= scores.foret && scores.desert >= scores.mer) {
      titreResultat.textContent = "Votre destination : Sahara — Douz & Ksar Ghilane";
      texteResultat.textContent =
        "Vous aimez le calme absolu et les grands espaces. Notre bivouac de 3 jours dans les dunes dorées avec pain de sable et observation des étoiles est fait pour vous.";
    } else if (scores.mer >= scores.foret && scores.mer >= scores.desert) {
      titreResultat.textContent = "Votre destination : Korbous — Cap Bon";
      texteResultat.textContent =
        "Vous recherchez l'air marin et la détente. Partez marcher sur les falaises du Cap Bon, profitez des criques turquoise et des sources thermales naturelles.";
    } else {
      titreResultat.textContent = "Votre destination : Aïn Draham — Kroumirie";
      texteResultat.textContent =
        "Vous aimez les sentiers frais et les paysages verdoyants. Nos deux jours de randonnée et de bivouac sous les chênes-lièges du Nord-Ouest vont vous ressourcer.";
    }

    blocResultat.classList.remove("cache");
  });

  if (btnReinitialiserQuiz) {
    btnReinitialiserQuiz.addEventListener("click", function () {
      formQuiz.reset();
      document.getElementById("erreurQuiz").textContent = "";
      document.getElementById("resultatQuiz").classList.add("cache");
    });
  }
}
