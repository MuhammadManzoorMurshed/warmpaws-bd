import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

import '@fontsource/fredoka/400.css';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';

import '@fontsource/onest/500.css';
import '@fontsource/onest/600.css';
import '@fontsource/onest/400.css';
import '@fontsource/onest/700.css';
import '@fontsource/onest/800.css';
import '@fontsource/onest/900.css';

import { RouterProvider } from 'react-router-dom';
import router from './routes/router.jsx';
import AuthProvider from './providers/auth-provider/AuthProvider.jsx';
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster position='top-center' reverseOrder={false} />
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
