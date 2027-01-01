

# Event Invitation

## Présentation

Event Invitation est une application web de démonstration
permettant de créer des invitations numériques interactives
et personnalisées pour des événements.

Ce projet a été développé par Francis TABORA AFATA,
fondateur de Tabora Dev.

## Fonctionnalités

- Invitation numérique interactive
- Personnalisation nominative
- Animations CSS
- Compte à rebours dynamique
- Génération de QR codes individuels
- Simulation de confirmation de présence (RSVP)
- Interface responsive
- Prise en compte de la réduction des animations

## Technologies

- HTML5
- CSS3
- JavaScript ES6+
- QRCode.js
- Git et GitHub

## Architecture

    event-invitation/
    ├── assets/
    │   ├── images/
    │   ├── fonts/
    │   └── vendor/
    ├── css/
    │   ├── style.css
    │   └── animations.css
    ├── js/
    │   ├── config.js
    │   ├── countdown.js
    │   ├── guests.js
    │   ├── qrcode.js
    │   ├── rsvp.js
    │   └── main.js
    ├── index.html
    ├── .gitignore
    └── README.md

## Exécution locale

1. Ouvrir le projet dans Visual Studio Code.
2. Lancer index.html avec Live Server.
3. Accéder à l'application depuis le navigateur.

## Invitations de démonstration

- index.html?guest=demo-01
- index.html?guest=demo-02
- index.html?guest=demo-03

Toutes les données nominatives sont fictives.

## Limites de la version actuelle

Cette application constitue un Proof of Concept (POC).

- Aucun backend
- Aucune base de données
- Aucun système d'authentification
- Aucune transmission réelle des réponses RSVP
- Aucun contrôle d'accès individuel sécurisé

## Évolutions possibles

- Gestion sécurisée des invités
- Stockage des confirmations
- Tableau de bord administrateur
- Génération automatisée des invitations
- Gestion de plusieurs événements

## Dépendance externe

QRCode.js 1.0.0, distribuée sous licence MIT.

La bibliothèque et sa licence sont disponibles dans
assets/vendor/.

## Auteur

Francis TABORA AFATA

Ingénieur logiciel et fondateur de Tabora Dev.

Portfolio : https://portfolioftab.netlify.app
