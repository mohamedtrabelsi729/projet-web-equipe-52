# Projet web – Equipe [52]

## Thème
Site vitrine et réservation **« EcoCamp Tunisie »** (plateforme d’écotourisme, randonnées guidées et bivouacs responsables en Tunisie).

## Lien du site en ligne
[https://mohamedtrabelsi729.github.io/projet-web-equipe52/](https://mohamedtrabelsi729.github.io/projet-web-equipe-52/)

## Membres de l'équipe

| [Mohamed Trabelsi] | Chef de projet (responsable) |
| [Mohamed Amin Mekni] | Intégrateur HTML |
| [Ahmed Jouini] | Designer CSS |
| [Mohamed Aziz Ayari] | Développeur JavaScript |

## Répartition des tâches
- **[Mohamed Trabelsi]** : page d'accueil (`index.html`), fichier `README.md`, dépôt GitHub et mise en ligne GitHub Pages, fonctions `verifierNom()` et `verifierEmail()`.
- **[Mohamed Amin Mekni]** : pages À propos (`apropos.html`) et Galerie (`galerie.html`), validation W3C, fonctions `verifierTelephone()` et `verifierDate()`.
- **[Ahmed Jouini]** : page Circuits & Tarifs (`services.html`), feuille de style (`css/style.css`), responsive tablette/mobile, animations CSS, fonctions `verifierGenre()` et `verifierInterets()`.
- **[Mohamed Aziz Ayari]** : page Inscription (`contact.html`), page bonus Quiz (`quiz.html`), fichier `js/script.js`, fonctions `verifierMessage()`, `validerFormulaire()`, `afficherDansTableau()`, `viderFormulaire()` et `supprimerLigne()`.

## Fonctionnalités JavaScript
- Validation des champs du formulaire sans `alert()` : `verifierNom()`, `verifierEmail()`, `verifierTelephone()`, `verifierDate()`, `verifierGenre()`, `verifierInterets()`, `verifierMessage()`.
- Gestion globale du formulaire et du tableau dynamique : `validerFormulaire(event)` (opérateur `&`), `afficherDansTableau()` (`insertRow()` / `insertCell()`), `viderFormulaire()` (`reset()`) et `supprimerLigne(event)`.
- Menu responsive mobile (`addEventListener`).

## Bonus réalisés
- **6e page interactive (`quiz.html`)** : mini-quiz « Quelle destination EcoCamp est faite pour vous ? ».
- **Animations CSS** : entrée fluide de la bannière d’accueil (`@keyframes`) et effets au survol (`transform: scale()` et `translateY()`).
- **Animations JavaScript** : compteurs de chiffres animés sur la page d’accueil (`index.html`).
