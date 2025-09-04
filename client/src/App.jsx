
import './App.scss';
import Home from './Components/Home/Home';
import Login from './Components/Login/Login';
import Register from './Components/Register/Register';
import CondouEmp from './Components/Register/CondouEmp';

import Profil from './Components/Profil/Profil';
import ProfilPublicEntreprise  from './Components/Profil/ProfilPublicEntreprise';
import Inscriptionreussie from './Components/Inscriptionreussie/Inscriptionreussie';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RegisterEmp from './Components/Register/RegisterEmp';
import ProfilCandidat from './Components/Profil/ProfilCandidat';

const router = createBrowserRouter([
  
  {
    path: '/profilCandidat',
    element: < ProfilCandidat/>, // Employee Registration page
  },
  
  {
    path: '/',
    element: <Login />, // Login page
  },
  {
    path: '/login',
    element: <Login />, // Login page
  },
  
  {
    path: '/register',
    element: <Register />, // Registration page
  },
 
  {
    path: '/registerEmp',
    element: <RegisterEmp />, // Employee Registration page
  },
  {
    path: '/home',
    element: <Home />, // Home page
  },
  {
    path: '/Inscriptionreussie',
    element: <Inscriptionreussie />, // Confirmation page after registration
  },
  {
    path: '/CondouEmp',
    element: <CondouEmp />, // Employee Contract page
  },
  {
    path: '/profil',
    element: <Profil />, // Profile page, requires user to be logged in
  },
  {
    path: '/ProfilPublicEntreprise/:idu', // Ajout du paramètre :id
    element: <ProfilPublicEntreprise />,
  }

]);

function App() {
  return (
    <>
      <RouterProvider router={router} />

    </>
  );
}

export default App;
