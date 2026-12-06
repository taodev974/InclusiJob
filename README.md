# 🚀 InclusiJob

Application web d'aide à la rédaction d'offres d'emploi plus inclusives.

Née lors du HIAckathon Inclusif Bordeaux et poursuivie comme projet personnel.

## Aperçu

<h3>Page d'accueil</h3>
<p align="center">
  <img src="docs/accueil.png" width="900" alt="Accueil InclusiJob">
</p>
 
<h3>Dashboard des résultats</h3>
<p align="center">
<img src="docs/dashboard.png" width="900" alt="Dashboard InclusiJob">
</p>

---

## Présentation

InclusiJob est une application web d'aide à la rédaction d'offres d'emploi plus inclusives.

Né lors du **HIAckathon Inclusif Bordeaux**, le projet a ensuite été poursuivi comme projet personnel afin d'explorer les enjeux du recrutement inclusif, de l'expérience utilisateur et de l'intelligence artificielle appliquée aux ressources humaines.

L'application analyse automatiquement une offre d'emploi, détecte certaines formulations potentiellement excluantes et propose des recommandations pour améliorer l'accessibilité et l'inclusivité du texte.

---

## Fonctionnalités

### 📄 Analyse d'une offre d'emploi

L'utilisateur colle une offre d'emploi dans l'application.

Le moteur d'analyse détecte automatiquement plusieurs formulations susceptibles de limiter la diversité des candidatures :

- Jeune équipe dynamique
- Disponible immédiatement
- Langue maternelle française
- Français sans accent
- Résistance au stress
- Délais serrés
- Et d'autres critères configurables

---

### 📊 Score d'inclusivité

InclusiJob calcule un score compris entre 0 et 100 afin d'évaluer le niveau global d'inclusivité de l'offre.

| Score    | Évaluation      |
| -------- | --------------- |
| 90 - 100 | ✅ Excellent    |
| 70 - 89  | 🟡 À améliorer  |
| < 70     | 🔴 Peu inclusif |

Le score est visualisé à l'aide d'une jauge SVG dynamique.

---

### ⚠️ Détection des points de vigilance

Pour chaque formulation détectée, l'application affiche :

- Le critère identifié
- Le risque potentiel associé
- Son impact sur le score global

---

### 💡 Recommandations d'amélioration

InclusiJob génère des suggestions permettant de reformuler l'offre afin de la rendre plus inclusive.

Exemple :

**Critère détecté**

> Langue maternelle française

**Suggestion**

> Préciser le niveau de maîtrise du français réellement nécessaire pour le poste.

---

### 📱 Interface Responsive

L'interface s'adapte automatiquement :

- Desktop
- Tablette
- Mobile

afin de conserver une expérience utilisateur cohérente sur tous les supports.

---

## Architecture technique

### Frontend

- HTML5
- CSS3
- JavaScript Vanilla
- SVG dynamique

### Backend

- Python
- FastAPI

### Communication

- API REST
- JSON
- Fetch API

---

## Structure du projet

```text
InclusiJob
│
├── backend
│   ├── main.py
│   ├── criteres.json
│   └── requirements.txt
│
├── frontend
│   ├── index.html
│   │
│   ├── css
│   │   ├── variables.css
│   │   ├── base.css
│   │   ├── header.css
│   │   ├── hero.css
│   │   ├── analyse.css
│   │   ├── resultats.css
│   │   └── responsive.css
│   │
│   ├── js
│   │   └── script.js
│   │
│   └── assets
│
└── README.md
```

---

## Fonctionnement

```text
Offre d'emploi
       │
       ▼
Frontend HTML / CSS / JavaScript
       │
       ▼
Requête Fetch
       │
       ▼
API FastAPI
       │
       ▼
Moteur d'analyse
       │
       ▼
Score + Critères + Suggestions
       │
       ▼
Dashboard de résultats
```

---

## Concepts techniques mis en œuvre

### Développement Frontend

- Responsive Design
- Flexbox
- CSS Grid
- Design System
- Architecture CSS modulaire
- SVG dynamique
- Manipulation du DOM

### Développement Backend

- API REST FastAPI
- Routes HTTP POST
- Sérialisation JSON
- Analyse métier basée sur des règles

### Architecture logicielle

- Séparation Frontend / Backend
- Communication asynchrone
- Découplage de l'interface et du moteur métier

### Outils

- Git
- GitHub
- Branches de fonctionnalités
- Versionnement

---

## Évolutions envisagées

### Court terme

- Import PDF
- Import DOCX
- Export PDF du rapport d'analyse
- Animations UI

### Moyen terme

- Historique des analyses
- Comptes utilisateurs
- Statistiques d'inclusivité

### Long terme

- Intégration d'un LLM local (Ollama / Phi)
- Reformulation automatique des offres
- Génération de recommandations contextualisées
- PostgreSQL
- RAG avec pgvector

---

## Objectif

Contribuer à la création d'offres d'emploi plus accessibles, plus inclusives et plus compréhensibles afin d'élargir les opportunités professionnelles au plus grand nombre.

---

## Auteur

**Tony Payet**

Projet initié lors du HIAckathon Inclusif Bordeaux puis poursuivi comme projet personnel d'apprentissage et d'expérimentation autour du développement web, de l'UX/UI et de l'intelligence artificielle.
