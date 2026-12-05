# FloraDesk

**Smart Nursery Inventory Management System**

FloraDesk est une application web pensée pour les pépiniéristes qui en ont assez des cahiers et des feuilles volantes. Elle permet de suivre son stock de plantes, de repérer en un coup d'œil ce qui est bientôt épuisé, et de consulter la météo de sa ville pour savoir s'il vaut mieux arroser ou attendre.

Tout fonctionne directement dans le navigateur : pas de serveur à configurer, pas de base de données à installer.

---

## Description du projet

Dans beaucoup de pépinières, l'inventaire se fait encore sur papier. Résultat : erreurs de comptage, ruptures de stock découvertes trop tard, et aucune vision globale de ce qu'on possède vraiment.

FloraDesk répond à ce problème avec une interface simple, organisée en trois espaces :

- un **tableau de bord** qui résume l'état du stock,
- un **inventaire** pour gérer chaque plante,
- une page **météo** avec des conseils d'arrosage.

Le projet a été réalisé dans un cadre académique, en JavaScript natif, sans framework.

---

## Fonctionnalités

### Tableau de bord
- Nombre de catégories de plantes (références)
- Quantité totale en stock
- Valeur totale de l'inventaire (en MAD)
- Nombre de plantes en stock critique
- Répartition des plantes par catégorie (en pourcentage)

### Gestion de l'inventaire
- Affichage des plantes sous forme de cartes (photo, nom, catégorie, quantité, prix)
- Ajout, modification et suppression d'une plante (avec confirmation avant suppression)
- Validation des champs du formulaire (nom, prix, catégorie, quantité)
- Recherche par nom en temps réel
- Filtre par catégorie : Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale
- Tri par nom (A-Z / Z-A), prix (croissant / décroissant) ou quantité
- Badge « Critique » lorsque la quantité est inférieure ou égale à 5, « En stock » sinon

### Météo et conseils de jardinage
- Recherche d'une ville et affichage de la météo actuelle : température, humidité, vent, conditions
- Conseil adapté au temps :
  - pluie → éviter d'arroser,
  - forte chaleur (≥ 30 °C) → arroser tôt le matin ou en soirée,
  - froid (≤ 5 °C) → protéger les plantes sensibles,
  - sinon → vérifier l'humidité du sol.

### Interface
- Design responsive (ordinateur, tablette, mobile)
- Menu latéral qui se replie sur petit écran
- Persistance des données entre deux visites grâce au LocalStorage

---

## Technologies utilisées

| **HTML5** | Structure de l'application |
| **Tailwind CSS** (via CDN) | Design moderne et responsive |
| **JavaScript (Vanilla JS, modules ES)** | Logique et interactivité |
| **JSON** | Données initiales de l'inventaire (`plants.json`) |
| **LocalStorage** | Sauvegarde locale des plantes |
| **API [Open-Meteo](https://open-meteo.com/)** | Géocodage des villes et météo en temps réel (sans clé API) |
| **Font Awesome** (via CDN) | Icônes |
| **Git & GitHub** | Gestion de versions |

---

## Structure du projet

```
floradesk/
├── index.html      # Page principale (dashboard, inventaire, météo)
├── style.css       # Styles complémentaires
├── app.js          # Point d'entrée : navigation, événements, formulaire
├── inventory.js    # CRUD, recherche, filtre et tri des plantes
├── ui.js           # Affichage : cartes, KPI, statistiques, météo, conseils
├── weather.js      # Appels à l'API Open-Meteo
└── plants.json     # Données de départ
```

---

## Instructions de lancement

### Prérequis
- Un navigateur récent (Chrome, Firefox, Edge, Safari)
- Une connexion internet (Tailwind, Font Awesome, les images et l'API météo sont chargés en ligne)
- Un petit serveur local, car le projet utilise des modules ES et charge `plants.json` avec `fetch()`

> ⚠️ **Ouvrir `index.html` en double-cliquant ne fonctionnera pas.** Les navigateurs bloquent les modules et les requêtes `fetch` sur les fichiers ouverts en `file://`. Il faut passer par un serveur local, ce qui prend 30 secondes.

### 1. Récupérer le projet

```bash
git clone https://github.com/<votre-utilisateur>/floradesk.git
cd floradesk
```

### 2. Lancer un serveur local (au choix)

**VS Code + Live Server**
1. Installer l'extension *Live Server*
2. Clic droit sur `index.html` → **Open with Live Server**


### 3. Utiliser l'application

1. Au premier lancement, les plantes de `plants.json` sont chargées puis enregistrées dans le LocalStorage.
2. Naviguez entre **Tableau de bord**, **Plantes** et **Météo** avec le menu latéral.
3. Dans **Météo**, saisissez une ville et cliquez sur **Chercher**.

### Réinitialiser les données

Les modifications sont conservées dans le navigateur. Pour repartir des données d'origine, ouvrez la console du navigateur (F12) et exécutez :

```js
localStorage.removeItem("plantes")
```

puis rechargez la page.

---

## Pistes d'amélioration

- Notifications lorsqu'une plante passe en stock critique
- Export de l'inventaire (CSV / PDF)

---

## Auteur

Projet réalisé par **<Mustapha OUGUIMI>** dans le cadre de <formation Déveleppement web / Youcode>.

*FloraDesk – Growing Smarter, Managing Better.*
![Dashboard](/screenshot/image.png)
![plantes](/screenshot/image-1.png)
![Méteo](/screenshot/image-2.png)
![aside mobile](/screenshot/image-4.png)
![dashboard mobile](/screenshot/image-5.png)
![plantes mobile](/screenshot/image-6.png)
![Méteo mobile](/screenshot/image-7.png)