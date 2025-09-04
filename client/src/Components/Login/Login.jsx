import React, { useState } from 'react';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import Axios from 'axios';
import video from '../../Components/Login/LoginAssets/bureau.mp4';

const Login = () => {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [userType, setUserType] = useState(''); // Store the selected user type (employeur or candidat)
  const navigateTo = useNavigate();

  const loginUser = async (e) => {
    e.preventDefault();

    if (!userType) {
      alert("Please select a user type.");
      return;
    }

    try {
      // Envoyer les informations de connexion au serveur
      const response = await Axios.post(
        'http://localhost:3002/login',
        {
          email: loginEmail,
          password: loginPassword,
        },
        {
          withCredentials: true, // Nécessaire pour envoyer et recevoir les cookies
        }
      );

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);

        console.log("Connected successfully");

        // Redirection en fonction du type d'utilisateur
        if (userType === 'employeur') {   
          window.location.href = '/Profil'; // Redirection vers le profil de l'employeur
        } else if (userType === 'candidat') {
          window.location.href = '/ProfilCandidat'; // Redirection vers le profil du candidat
        }
      } else {
        console.log("Invalid credentials");
        alert(response.data.message || "Login failed");
      }
    } catch (error) {
      console.error("Error during login:", error.response ? error.response.data : error.message);
      alert(error.response ? error.response.data.message : "An error occurred. Please try again.");
    }
  };

  return (
    <div className='loginPage'>
      <div className="videoContainer">
        <video autoPlay muted loop className="backgroundVideo">
          <source src={video} type="video/mp4" />
        </video>
      </div>
      <div className="container">
        <div className="textDivv">
          <h2 className='titlee'>Connexion </h2>
          <div className="footerDivv">
            <span className="text">Vous n'avez pas de compte ?</span>
            <Link to="/CondouEmp">
              <button className='btnn'>S'inscrire</button>  
            </Link>
          </div>
        </div>

        <div className="formDivv">
          <form className='form' onSubmit={loginUser}>
            <div className="inputDivv"> 
              <label htmlFor="email">Adresse e-mail</label>  
              <input
                type="email"
                id="email"
                placeholder="Enter Email"
                value={loginEmail}
                onChange={(event) => setLoginEmail(event.target.value)}
                required
              /> 
            </div>

            <div className="inputDivv"> 
              <label htmlFor="password">Mot de passe</label>  
              <input
                type="password"
                id="password"
                placeholder="Enter Password"
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                required
              />
            </div>

            <div className="userTypeDivv">
              <label></label>
              <div>
                <input
                  type="radio"
                  id="employeur"
                  name="userType"
                  value="employeur"
                  checked={userType === 'employeur'}
                  onChange={() => setUserType('employeur')}
                />
                <label htmlFor="employeur">Employeur</label>
              </div>
              <div>
                <input
                  type="radio"
                  id="candidat"
                  name="userType"
                  value="candidat"
                  checked={userType === 'candidat'}
                  onChange={() => setUserType('candidat')}
                />
                <label htmlFor="candidat">Candidat</label>
              </div>
            </div>

            <button type='submit' className='btn'> 
              <span>Se connecter</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
