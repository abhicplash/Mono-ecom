# MONO. — Modern E-commerce Website

A modern, responsive e-commerce application built with React, featuring a minimalist shopping experience, Firebase authentication and Redux-powered shopping cart management.

## Overview

**MONO.** is a modern e-commerce frontend project designed to provide a clean and seamless online shopping experience. Users can explore products, view product details, create accounts, log in and manage their shopping cart.

## Features

- **Modern UI:** Minimalist and responsive design.
- **Home Page:** Attractive landing page for the store.
- **Product Collection:** Browse available products.
- **Product Details:** View individual product information.
- **Shopping Cart:** Manage cart items and quantities.
- **Firebase Authentication:** User registration and login.
- **Authentication State:** Maintain login state across page refreshes.
- **Protected Routes:** Restrict access to selected pages.
- **Responsive Design:** Optimized for desktop, tablet and mobile devices.

## Tech Stack

| Technology              | Purpose                 |
| ----------------------- | ----------------------- |
| React.js                | Frontend development    |
| JavaScript              | Application logic       |
| React Router DOM        | Client-side routing     |
| Redux Toolkit           | State management        |
| Firebase Authentication | User authentication     |
| Lucide React            | Icons                   |
| CSS3                    | Styling                 |
| Vite                    | Development environment |

## Project Structure

```text
src/
├── components/
│   ├── Header/
│   ├── Navbar/
│   ├── Footer/
│   └── ProtectedRoute/
│
├── context/
│   └── AuthContext.jsx
│
├── firebase/
│   └── firebase.js
│
├── pages/
│   ├── Home/
│   ├── Products/
│   ├── ProductDetails/
│   ├── About/
│   ├── Cart/
│   ├── Login/
│   └── Register/
│
├── redux/
│   └── cartSlice.js
│
├── App.jsx
└── main.jsx
```

_Adjust the Redux folder structure above if your actual project uses a different location._

## Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd mono-ecommerce
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Firebase

Create a Firebase project and enable Email/Password Authentication.

Configure your Firebase credentials in the Firebase configuration file. For a public repository, use environment variables rather than committing credentials.

### 5. Start the development server

```bash
npm run dev
```

Open the local development URL displayed in your terminal.

## Application Pages

- `/` — Home
- `/products` — Product Collection
- `/products/:id` — Product Details
- `/about` — About
- `/cart` — Shopping Cart
- `/login` — Login
- `/register` — Create Account

## Future Improvements

- [ ] Complete Redux Toolkit cart functionality.
- [ ] User profile management.
- [ ] Product search and filtering.
- [ ] Wishlist functionality.
- [ ] Checkout and payment integration.
- [ ] Order history.
- [ ] Firestore database integration.
- [ ] Admin dashboard.

## Learning Objectives

This project demonstrates practical frontend development concepts, including:

- React functional components and Hooks.
- State management with Redux Toolkit.
- Context API.
- Asynchronous API handling.
- Firebase Authentication.
- React Router and protected routes.
- Component-based architecture.
- Responsive web design.

## Author

**Abhilash CP**

Frontend Developer

---

_MONO. — Simple shopping. Better experience._
