# 🎮 Tic-Tac-Toe React

Mon premier projet React avec architecture modulaire - Un jeu de morpion moderne et interactif.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)

## 📚 Contexte du projet

Ce projet a été réalisé dans le cadre de mon apprentissage de **React** à l'AFPA Saint-Jean-de-Védas. C'est mon premier projet avec React et il m'a permis de découvrir les concepts fondamentaux de cette bibliothèque ainsi que **l'organisation modulaire du code**.

## 🎯 Objectifs pédagogiques

- ✅ Comprendre les **composants React** et leur composition
- ✅ Maîtriser le **useState** pour gérer l'état
- ✅ Apprendre la gestion des **événements**
- ✅ Découvrir le **passage de props** entre composants
- ✅ **Organiser le code** en modules réutilisables
- ✅ Séparer la **logique métier** des composants visuels
- ✅ Utiliser **Tailwind CSS** pour le styling
- ✅ Travailler avec **Vite** comme build tool

## ✨ Fonctionnalités

- 🎯 **Saisie des noms** : Personnalisation des joueurs au démarrage
- 🎨 **Interface moderne** : Design glassmorphism avec effets visuels
- 📜 **Historique des coups** : Navigation dans l'historique de la partie
- 🏆 **Détection du gagnant** : Annonce automatique avec le nom du joueur
- 🔄 **Nouvelle partie** : Recommencer facilement avec de nouveaux joueurs
- 💫 **Animations fluides** : Transitions et effets hover
- 📱 **Responsive** : Compatible mobile et desktop

## 🛠️ Bibliothèques installées

### Dépendances principales
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

### Bibliothèques CSS
```bash
# Tailwind CSS - Framework CSS utility-first
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Icônes
```bash
# Heroicons - Icônes SVG pour React
npm install @heroicons/react
```

### Outils de développement
```json
{
  "@vitejs/plugin-react": "^4.3.4",
  "vite": "^6.0.5",
  "eslint": "^9.17.0"
}
```

## 🚀 Installation et lancement

### 1. Cloner le projet
```bash
git clone <votre-repo-url>
cd tic-tac-toe-react
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Lancer le serveur de développement
```bash
npm run dev
```

### 4. Ouvrir dans le navigateur
```
http://localhost:5173
```

## 🎮 Comment jouer

1. **Démarrage** : Entrez les noms des deux joueurs
2. **Commencer** : Cliquez sur "Start Game"
3. **Jouer** : Les joueurs cliquent à tour de rôle sur les cases
4. **Gagner** : Le premier à aligner 3 symboles gagne !
5. **Historique** : Naviguez dans l'historique des coups
6. **Recommencer** : Utilisez "New Game" pour une nouvelle partie

## 📂 Structure du projet
```
tic-tac-toe-react/
├── src/
│   ├── components/           # Composants React modulaires
│   │   ├── Square.jsx       # Composant case individuelle
│   │   ├── Board.jsx        # Composant plateau de jeu
│   │   ├── PlayerForm.jsx   # Formulaire de saisie des noms
│   │   └── GameHistory.jsx  # Historique des coups
│   ├── utils/               # Fonctions utilitaires
│   │   └── gameLogic.js     # Logique du jeu (détection gagnant)
│   ├── App.jsx              # Composant principal (Game)
│   ├── main.jsx             # Point d'entrée React
│   └── index.css            # Configuration Tailwind
├── public/                  # Assets statiques
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🧩 Architecture des composants

### Hiérarchie des composants
```
App (Game)
├── PlayerForm              # Affiché avant le jeu
│   ├── Input (Player X)
│   └── Input (Player O)
└── [Pendant le jeu]
    ├── Board
    │   └── Square (x9)    # 9 cases du plateau
    ├── GameHistory
    │   └── Button (xN)    # Boutons historique
    └── Button Reset       # Nouvelle partie
```

### Responsabilités des composants

- **App.jsx** : Gestion de l'état global et orchestration
- **PlayerForm.jsx** : Collecte des noms des joueurs
- **Board.jsx** : Affichage du plateau et gestion des clics
- **Square.jsx** : Affichage d'une case individuelle
- **GameHistory.jsx** : Navigation dans l'historique
- **gameLogic.js** : Algorithme de détection du gagnant

## 📖 Ce que j'ai appris

### React Hooks

- **useState** : Gestion de l'état local (joueurs, historique, tour actuel)
- **Gestion d'état multiple** : Plusieurs useState dans un même composant
- **Lifting state up** : Remonter l'état au composant parent

### Concepts React

- **Props** : Transmission de données entre composants parents/enfants
- **Événements** : Gestion des clics avec onClick et onSubmit
- **Rendu conditionnel** : Affichage différent selon l'état (formulaire vs jeu)
- **Listes et keys** : map() pour générer les cases et l'historique
- **Composition** : Construire des interfaces à partir de petits composants

### Architecture et organisation

- **Séparation des responsabilités** : Chaque composant a un rôle unique
- **Modularité** : Code réutilisable et maintenable
- **Séparation logique/présentation** : utils/ pour la logique métier
- **Import/Export ES6** : Organisation en modules

### Tailwind CSS

- **Classes utilitaires** : bg-, text-, p-, m-, flex, grid...
- **Responsive design** : Classes adaptatives
- **Effets** : hover, transition, backdrop-blur
- **Glassmorphism** : Effet verre avec backdrop-blur et opacité

### Heroicons

- Import et utilisation d'icônes SVG React
- Personnalisation avec className

## 🔧 Scripts npm
```bash
npm run dev      # Lancer le serveur de développement
npm run build    # Créer le build de production
npm run preview  # Prévisualiser le build
npm run lint     # Vérifier le code
```

## 🎨 Configuration Tailwind CSS
```js
// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 💡 Améliorations futures possibles

- [ ] Ajouter un compteur de score persistant
- [ ] Implémenter un mode IA (jouer contre l'ordinateur)
- [ ] Ajouter des effets sonores
- [ ] Sauvegarder les parties dans le localStorage
- [ ] Ajouter un mode sombre/clair
- [ ] Créer différents niveaux de difficulté
- [ ] Ajouter des animations de victoire
- [ ] Mode multijoueur en ligne

## 🐛 Problèmes rencontrés et solutions

### Problème 1 : Configuration Tailwind
**Erreur** : Les classes Tailwind ne s'appliquent pas  
**Solution** : Vérifier que tailwind.config.js pointe vers les bons fichiers et que @tailwind est importé dans index.css

### Problème 2 : Heroicons ne s'affichent pas
**Erreur** : Import incorrect  
**Solution** : Utiliser l'import exact depuis @heroicons/react/24/solid

### Problème 3 : Export/Import des composants
**Erreur** : "does not provide an export named 'default'"  
**Solution** : Toujours utiliser `export default function` pour les composants

### Problème 4 : Organisation modulaire
**Défi** : Structurer le code en plusieurs fichiers  
**Solution** : Créer des dossiers components/ et utils/ avec des responsabilités claires

## 📝 Ressources utilisées

- [Documentation officielle React](https://react.dev)
- [Tutoriel Tic-Tac-Toe React](https://react.dev/learn/tutorial-tic-tac-toe)
- [Documentation Tailwind CSS](https://tailwindcss.com)
- [Heroicons](https://heroicons.com)
- [Vite Documentation](https://vite.dev)
- Formation AFPA - Développeur Web et Web Mobile

## 👨‍💻 Auteur

**Emmanuel**  
Étudiant développeur web à l'AFPA Saint-Jean-de-Védas (Promotion 2025)  
En reconversion professionnelle vers le développement web

- 💼 LinkedIn: [Emmanuel Chabrier](https://www.linkedin.com/in/emmanuel-chabrier-160b68197)
- 🐙 GitHub: [@chabriermanu](https://github.com/chabriermanu)
- 📧 Email: [chabrier.emmanuel@hotmail.fr](mailto:chabrier.emmanuel@hotmail.fr)
- 🎓 Formation : DWWM - AFPA Saint-Jean-de-Védas

## 🙏 Remerciements

- **AFPA** pour la formation de qualité
- **Formateurs** pour l'accompagnement pédagogique
- **Tutoriel officiel React** pour le concept de base
- **Communauté React** pour la documentation complète
- **Tailwind Labs** pour le framework CSS

---

⭐ Projet réalisé dans le cadre de ma formation développeur web - AFPA 2025

*"De débutant React à architecte de composants !"* 🚀