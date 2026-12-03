# Trouve ton artisan

Plateforme web permettant aux particuliers de rechercher un artisan de la région Auvergne-Rhône-Alpes, consulter sa fiche et lui envoyer une demande de contact.

## Fonctionnalités

- Consultation des catégories d’artisans
- Recherche par nom d’artisan
- Liste des artisans par catégorie
- Mise en avant des artisans du mois
- Fiche détaillée de chaque artisan
- Formulaire de contact
- Pages légales et page 404
- Interface adaptée au mobile, à la tablette et à l’ordinateur

## Technologies utilisées

- Frontend : React, Bootstrap, Sass
- Backend : Node.js, Express, Sequelize
- Base de données : MySQL
- Gestion des dépendances : npm
- Versioning : Git et GitHub

## Prérequis

- Node.js
- MySQL Server
- Un accès à une base MySQL locale

## Installation

### Base de données

Exécuter les scripts dans cet ordre :

1. `sql/01-creation.sql`
2. `sql/02-insertion.sql`

### API

```bash
cd api
npm install