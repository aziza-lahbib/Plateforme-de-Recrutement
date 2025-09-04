import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import s from '../../Components/Home/HomeAssets/s.mp4';

const Home = () => {
  return (
    <div className="dashboard-container">
      {/* Vidéo en bande */}
      <div className="banner-section">
        <video autoPlay muted loop className="background-video">
          <source src={s} type="video/mp4" />
        </video>
        <div className="overlay-content">
          <h1>Welcome </h1>
          <p>Manage your applications or post job offers easily</p>
          <div className="button-group">
            <Link to="/" className="btn-view">Login   </Link>
            <Link to="/register" className="btn-post">Sign up</Link>
          </div>
        </div>
      </div>
      
      {/* Main Content Section */}
      <div className="main-content">
        <h2>Contenu Principal</h2>
        <p>Voici le contenu principal de la page.</p>
      </div>
    </div>
  );
};

export default Home;
