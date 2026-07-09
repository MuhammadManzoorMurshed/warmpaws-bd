# WarmPaws 🐾

## About / Purpose
WarmPaws is a professional and responsive Pet Care & Grooming Services web application. The platform is designed to connect pet owners with specialized grooming services, allowing users to browse services, view detailed slots, pricing, and book sessions. It features Firebase authentication for secure account management, dynamic home page elements, and interactive animations for a premium user experience.

## Live Demo
🔗 **Live Website URL**: `[PASTE_YOUR_LIVE_DEPLOYMENT_URL_HERE]`

## How to use
1. **Browse Services**: Visit the home page or click "Services" in the navbar to explore different grooming services.
2. **View Details**: Click "View Details" on any service card to check price, rating, available slots, and provider information. (Note: Accessing service details requires being logged in).
3. **Book a Service**: From the details page, click "Click To Book The Service", enter your name and email in the dynamic booking form, and click "Book".
4. **Update Profile**: Log in, hover over your profile image in the top right corner, click "Show My Profile", and use the "Update Profile" button to update your profile details.

## Learning Goals
- Implement client-side authentication using Firebase.
- Handle protected routes (Redirect to Login, restore previous location path after login).
- Manage dynamic data loading and display using React Router loaders.
- Apply high-quality transitions and interactive micro-animations using Framer Motion.
- Build clean, responsive components using Tailwind CSS and DaisyUI.

## Technologies Used
- **Frontend Core**: React 19, JavaScript
- **Styling**: Tailwind CSS 4, DaisyUI 5
- **Icons**: React Icons
- **Animations**: Framer Motion 12
- **Authentication**: Firebase Auth (Email/Password & Google Sign-In)
- **Routing**: React Router DOM 7
- **Slider**: Swiper JS

## Folder Structure
```text
src/
├── assets/             # Images and local icon assets
├── components/         # Reusable structural and layout components
│   ├── care-and-vets/  # Care tips and expert vet listing components
│   ├── header/navbar/  # Navigation bar with user status and avatar dropdown
│   ├── hero/           # Hero slider and staggered entry header texts
│   ├── pet-service/    # Pet service card components with hover lift effects
│   └── service-details/# Detailed view of a single service and booking form
├── contexts/           # Authentication contexts
├── firebase/           # Firebase initialization config
├── hooks/              # Custom hooks (e.g., useAuth)
├── layouts/            # Page transition wrapper layouts (Root, Services, Auth)
├── loaders/            # Router data loaders
├── pages/              # Main route pages (Home, Services, MyProfile, NotFound)
├── providers/          # Context provider wrappers (AuthProvider)
└── routes/             # ProtectedRoute and createBrowserRouter configs
```

## How to Run
Follow these steps to run the project locally:

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/MuhammadManzoorMurshed/warmpaws-bd.git
   cd warmpaws-bd
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory and add your Firebase credentials:
   ```env
   VITE_apiKey=YOUR_API_KEY
   VITE_authDomain=YOUR_AUTH_DOMAIN
   VITE_projectId=YOUR_PROJECT_ID
   VITE_storageBucket=YOUR_STORAGE_BUCKET
   VITE_messagingSenderId=YOUR_MESSAGING_SENDER_ID
   VITE_appId=YOUR_APP_ID
   ```
4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

## Topics Covered
- **React Components & Architecture**: Modular component design and prop management.
- **Routing & Navigation**: Client-side routing, query parameters, dynamic IDs, and loader hooks.
- **State Management**: React Context API for global authentication state.
- **Firebase Integration**: Firebase authentication and social logins.
- **Modern CSS & Layouts**: Grid, Flexbox, responsive layouts, and DaisyUI components.
- **Interactive Animations**: Staggered text entrances, scroll reveals, hover lifts, and mode-switching slide transitions.
