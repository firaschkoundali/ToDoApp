# 🎨 TodoApp - Modern Task Management Application

A modern and elegant task management application built with Angular 20, Ionic 8, and Firebase, offering an exceptional user experience with vibrant colors and dark mode.

## ✨ Features

### 🎯 Task Management
- ✅ **Create and modify** tasks with title, description, and priority
- 📅 **Due dates** for better organization
- 🏷️ **Priority system** (High, Medium, Low) with color coding
- 🔍 **Advanced search and filtering** (All, Pending, Completed)
- 🗑️ **Delete** with confirmation

### 🎨 Modern Design
- 🌈 **Vibrant and modern colors** with attractive gradients
- 🌙 **Dark mode** with one-click toggle
- 📱 **Responsive design** optimized for mobile and desktop
- ✨ **Smooth animations** and elegant transitions
- 🎭 **Intuitive user interface** with modern cards

### 🔐 Authentication
- 👤 **Secure registration and login**
- 🔒 **Firebase Authentication** with session persistence
- 🚪 **Secure logout**
- 🔄 **Automatic session restoration** on refresh

### 🚀 Performance
- ⚡ **Fast loading** with lazy loading
- 🔄 **Real-time synchronization** with Firestore
- 📦 **Optimized bundle** for maximum performance
- 🎯 **Optimized injection context** for Angular 20

## 🛠️ Technologies Used

### Frontend
- **Angular 20** - Main framework
- **Ionic 8** - UI Components and navigation
- **TypeScript** - Programming language
- **SCSS** - CSS preprocessor
- **RxJS** - Reactive programming

### Backend & Services
- **Firebase Authentication** - User management
- **Cloud Firestore** - NoSQL database
- **Firebase Hosting** - Hosting (optional)

### Development Tools
- **Angular CLI** - Development tools
- **Ionic CLI** - Ionic tools
- **Firebase CLI** - Firebase tools
- **ESLint** - Code linting

## 🚀 Installation and Setup

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn
- Firebase account

### 1. Clone the project
```bash
git clone https://github.com/firaschkoundali/ToDoApp.git
cd todo-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Firebase Configuration
1. Create a project on [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication and Firestore
3. Copy the Firebase configuration into `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "your-api-key",
    authDomain: "your-project.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
  }
};
```

### 4. Deploy Firestore rules
```bash
firebase init firestore
firebase deploy --only firestore:rules
```

### 5. Run the application
```bash
# Development mode
npm start

# Production build
npm run build
```

## 🎨 Theme and Customization

### Main Colors
- **Vibrant Purple** (#8B5CF6) - Primary color
- **Electric Blue** (#06B6D4) - Secondary color
- **Bright Pink** (#EC4899) - Tertiary color
- **Emerald Green** (#10B981) - Success
- **Amber** (#F59E0B) - Warning
- **Red** (#EF4444) - Danger

### Dark Mode
Dark mode activates automatically based on system preferences or manually via the button in the interface.

### Customization
Modify `src/theme/variables.scss` to customize colors and theme.

## 📱 Screenshots

### Login Screen
- Modern design with gradients
- Smooth animations
- Intuitive interface

### Task List
- Elegant cards with shadows
- Color coding for priorities
- Advanced search and filtering

### Dark Mode
- Interface adapted for nighttime use
- Optimized contrast
- Soothing colors

## 🏗️ Project Architecture

```
src/
├── app/
│   ├── components/
│   │   └── auth-loading/          # Loading component
│   ├── guards/
│   │   └── auth.guard.ts          # Authentication guard
│   ├── pages/
│   │   ├── login/                 # Login page
│   │   ├── register/              # Registration page
│   │   ├── todo-list/             # Task list
│   │   └── add-todo/              # Add/edit task
│   ├── services/
│   │   ├── auth.service.ts        # Authentication service
│   │   ├── todo.service.ts        # Task service
│   │   └── theme.service.ts       # Theme service
│   └── theme/
│       └── variables.scss         # Theme variables
├── environments/                  # Environment configuration
└── assets/                       # Static resources
```

## 🔧 Available Scripts

```bash
# Development
npm start                    # Development server
npm run build               # Production build
npm run test                # Unit tests
npm run lint                # Code linting

# Firebase
firebase serve              # Local Firebase server
firebase deploy             # Firebase deployment
```

## 🌟 Advanced Features

### State Management
- Use of RxJS for reactive data management
- Observables for real-time synchronization
- Optimized subscription management

### Performance
- Component lazy loading
- Bundle optimization
- Smart data caching

### Security
- Secure Firestore rules
- Client and server-side validation
- Secure authentication token management

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for more details.

## 👨‍💻 Author

Developed with ❤️ by Firas CHKOUNDALI

## 🙏 Acknowledgments

- [Angular](https://angular.io/) - Web framework
- [Ionic](https://ionicframework.com/) - UI Components
- [Firebase](https://firebase.google.com/) - Backend as a Service
- [Ionicons](https://ionic.io/ionicons) - Icons

---

⭐ Don't forget to give a star if this project helped you!