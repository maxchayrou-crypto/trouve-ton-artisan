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
# Trouve ton artisan

Application web permettant de rechercher et contacter des artisans en Auvergne-Rhône-Alpes.

## Liens

- Site en ligne : https://trouve-ton-artisan-production-49f6ec0c.up.railway.app
- Maquettes Figma : https://www.figma.com/design/rkT4gMKMeHJjKNDcbW25Zz/Trouve-ton-artisan
- Dépôt GitHub : https://github.com/maxchayrou-crypto/trouve-ton-artisan

## Technologies utilisées

- React
- Vite
- Bootstrap
- Sass
- Node.js
- Express
- Sequelize
- MySQL
- Railway
- Git et GitHub

## Prérequis

- Node.js
- MySQL Server et MySQL Workbench
- Git

## Installation en local

Clonez le dépôt :

```bash
git clone https://github.com/maxchayrou-crypto/trouve-ton-artisan.git
cd trouve-ton-artisan
Créez ensuite la base de données dans MySQL Workbench en exécutant, dans cet ordre :
- sql/01-creation.sql
- sql/02-insertion.sql
Installez et lancez l’API :
cd api
npm install
node server.js
Dans un second terminal, installez et lancez le front-end :
cd client
npm install
npm run dev
Le site est ensuite accessible à l’adresse indiquée par Vite, généralement http://localhost:5173.
Sécurité
- Variables sensibles stockées dans .env
- Fichier .env exclu de GitHub
- Requêtes SQL paramétrées avec Sequelize
- Validation des données côté API
- Limitation des requêtes du formulaire de contact
- En-têtes de sécurité avec Helmet
- Limitation de la taille des requêtes JSON
Déploiement
L’application est déployée sur Railway avec une base de données MySQL associée.