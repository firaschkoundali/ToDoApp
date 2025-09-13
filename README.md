# 🎨 TodoApp - Application de Gestion de Tâches Moderne

Une application de gestion de tâches moderne et élégante construite avec Angular 20, Ionic 8 et Firebase, offrant une expérience utilisateur exceptionnelle avec des couleurs vives et un mode sombre.

## ✨ Fonctionnalités

### 🎯 Gestion des Tâches
- ✅ **Création et modification** de tâches avec titre, description et priorité
- 📅 **Dates d'échéance** pour une meilleure organisation
- 🏷️ **Système de priorités** (Haute, Moyenne, Faible) avec codes couleur
- 🔍 **Recherche et filtrage** avancés (Toutes, En cours, Terminées)
- 🗑️ **Suppression** avec confirmation

### 🎨 Design Moderne
- 🌈 **Couleurs vives et modernes** avec dégradés attrayants
- 🌙 **Mode sombre** avec basculement en un clic
- 📱 **Design responsive** optimisé pour mobile et desktop
- ✨ **Animations fluides** et transitions élégantes
- 🎭 **Interface utilisateur intuitive** avec des cartes modernes

### 🔐 Authentification
- 👤 **Inscription et connexion** sécurisées
- 🔒 **Authentification Firebase** avec persistance de session
- 🚪 **Déconnexion** sécurisée
- 🔄 **Restauration automatique** de session au rafraîchissement

### 🚀 Performance
- ⚡ **Chargement rapide** avec lazy loading
- 🔄 **Synchronisation temps réel** avec Firestore
- 📦 **Bundle optimisé** pour des performances maximales
- 🎯 **Injection context** optimisée pour Angular 20

## 🛠️ Technologies Utilisées

### Frontend
- **Angular 20** - Framework principal
- **Ionic 8** - UI Components et navigation
- **TypeScript** - Langage de programmation
- **SCSS** - Préprocesseur CSS
- **RxJS** - Programmation réactive

### Backend & Services
- **Firebase Authentication** - Gestion des utilisateurs
- **Cloud Firestore** - Base de données NoSQL
- **Firebase Hosting** - Hébergement (optionnel)

### Outils de Développement
- **Angular CLI** - Outils de développement
- **Ionic CLI** - Outils Ionic
- **Firebase CLI** - Outils Firebase
- **ESLint** - Linting du code

## 🚀 Installation et Configuration

### Prérequis
- Node.js (version 18 ou supérieure)
- npm ou yarn
- Compte Firebase

### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/todo-app.git
cd todo-app
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configuration Firebase
1. Créez un projet sur [Firebase Console](https://console.firebase.google.com/)
2. Activez Authentication et Firestore
3. Copiez la configuration Firebase dans `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "votre-api-key",
    authDomain: "votre-projet.firebaseapp.com",
    projectId: "votre-projet-id",
    storageBucket: "votre-projet.appspot.com",
    messagingSenderId: "votre-sender-id",
    appId: "votre-app-id"
  }
};
```

### 4. Déployer les règles Firestore
```bash
firebase init firestore
firebase deploy --only firestore:rules
```

### 5. Lancer l'application
```bash
# Mode développement
npm start

# Build de production
npm run build
```

## 🎨 Thème et Personnalisation

### Couleurs Principales
- **Violet vibrant** (#8B5CF6) - Couleur primaire
- **Bleu électrique** (#06B6D4) - Couleur secondaire
- **Rose vif** (#EC4899) - Couleur tertiaire
- **Vert émeraude** (#10B981) - Succès
- **Ambre** (#F59E0B) - Avertissement
- **Rouge** (#EF4444) - Danger

### Mode Sombre
Le mode sombre s'active automatiquement selon les préférences système ou manuellement via le bouton dans l'interface.

### Personnalisation
Modifiez `src/theme/variables.scss` pour personnaliser les couleurs et le thème.

## 📱 Captures d'Écran

### Écran de Connexion
- Design moderne avec dégradés
- Animations fluides
- Interface intuitive

### Liste des Tâches
- Cartes élégantes avec ombres
- Codes couleur pour les priorités
- Recherche et filtrage avancés

### Mode Sombre
- Interface adaptée pour une utilisation nocturne
- Contraste optimisé
- Couleurs apaisantes

## 🏗️ Architecture du Projet

```
src/
├── app/
│   ├── components/
│   │   └── auth-loading/          # Composant de chargement
│   ├── guards/
│   │   └── auth.guard.ts          # Guard d'authentification
│   ├── pages/
│   │   ├── login/                 # Page de connexion
│   │   ├── register/              # Page d'inscription
│   │   ├── todo-list/             # Liste des tâches
│   │   └── add-todo/              # Ajout/édition de tâche
│   ├── services/
│   │   ├── auth.service.ts        # Service d'authentification
│   │   ├── todo.service.ts        # Service des tâches
│   │   └── theme.service.ts       # Service de thème
│   └── theme/
│       └── variables.scss         # Variables de thème
├── environments/                  # Configuration d'environnement
└── assets/                       # Ressources statiques
```

## 🔧 Scripts Disponibles

```bash
# Développement
npm start                    # Serveur de développement
npm run build               # Build de production
npm run test                # Tests unitaires
npm run lint                # Linting du code

# Firebase
firebase serve              # Serveur Firebase local
firebase deploy             # Déploiement Firebase
```

## 🌟 Fonctionnalités Avancées

### Gestion d'État
- Utilisation de RxJS pour la gestion réactive des données
- Observables pour la synchronisation temps réel
- Gestion optimisée des subscriptions

### Performance
- Lazy loading des composants
- Optimisation des bundles
- Cache intelligent des données

### Sécurité
- Règles Firestore sécurisées
- Validation côté client et serveur
- Gestion sécurisée des tokens d'authentification

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

Développé avec ❤️ par Firas CHKOUNDALI

## 🙏 Remerciements

- [Angular](https://angular.io/) - Framework web
- [Ionic](https://ionicframework.com/) - UI Components
- [Firebase](https://firebase.google.com/) - Backend as a Service
- [Ionicons](https://ionic.io/ionicons) - Icônes

---

⭐ N'oubliez pas de donner une étoile si ce projet vous a aidé !