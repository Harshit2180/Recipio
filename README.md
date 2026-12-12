# 🍽️ Recipio - Recipe Sharing & Discovery App

Recipio is a modern recipe discovery application built using React Native and Expo. It allows users to explore a variety of delicious recipes, search for their favorite dishes, and follow step-by-step cooking instructions. Users can also save recipes to their favorites and watch YouTube video tutorials to make cooking easier and more enjoyable. The app features secure authentication, email verification, category-based browsing, and customizable color themes for a personalized experience.

---

## ✨ Features

### 👤 Authentication

* Secure signup and login using Clerk
* 6-digit email verification for account security
* Seamless authentication experience

### 🍳 Recipe Discovery

* Browse featured recipes and discover new dishes
* Explore recipes by different categories
* Search recipes by name
* View detailed recipe information and cooking instructions

### ❤️ Favorites

* Add recipes to your favorites
* Access saved recipes anytime from the Favorites tab
* Easily manage your favorite dishes

### 🎥 Cooking Tutorials

* Watch YouTube video tutorials directly from recipe pages
* Follow detailed cooking instructions
* Enjoy an interactive cooking experience

### 🎨 UI & Customization

* Modern and user-friendly mobile interface
* Includes 8 customizable color themes
* Smooth navigation and responsive layouts
* Built with React Native and Expo


## 🛠 Tech Stack

* **Frontend**: React Native, Expo
* **Backend**: Node.js, Express.js
* **Database**: PostgreSQL (Neon)
* **Authentication**: Clerk
* **Video Tutorials**: YouTube
* **Development Tools**: Expo CLI, npm


## 📦 Installation

### 1. Clone the Repository

```bash
git https://github.com/Harshit2180/Recipio
cd Recipio
```

### 2. Backend Setup

```bash
cd Backend
npm install
npm run dev
```

### 3. Mobile App Setup

```bash
cd Mobile
npm install
npx expo start
```

### 🔐 Environment Variables

Create a ".env" file in the **backend** directory and add the following variables:

```bash
PORT=3000
DATABASE_URL=your_neon_db_url
NODE_ENV=development
```

Create another ".env" file in the **mobile** directory and add:

```bash
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```


## 💡 Highlights

* 100% free tools and services. No paid services required
* Secure authentication and email verification
* Easy recipe discovery and management
* Personalized experience with multiple color themes



## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository, make improvements, and submit a pull request.