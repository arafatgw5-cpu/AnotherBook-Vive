import { Children, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
// import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './Components/MainLayout';
import Home from './Components/Home/Home';
import { router } from './Components/Routes/Router';
import { RouterProvider } from 'react-router';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);