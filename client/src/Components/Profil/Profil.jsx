import React, { useEffect, useState } from 'react';
import Axios from 'axios';
import './Profil.css';
import { FaHome, FaUser, FaEnvelope } from "react-icons/fa";
import f from '../../Components/Register/AssetsRegister/f.jpg';

const Profil = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [employeurInfo, setEmployeurInfo] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    salaire: '',
    lieu: '',
  });
  const [offres, setOffres] = useState([]);
  const [candidatures, setCandidatures] = useState([]);
  const [selectedOffre, setSelectedOffre] = useState(null);

  // Vérification de l'authentification
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await Axios.get('http://localhost:3002/check-auth', {
          withCredentials: true,
        });

        if (response.data.isAuthenticated) {
          setIsAuthenticated(true);
        } else {
          window.location.href = '/login';
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'authentification:', error);
        window.location.href = '/login';
      }
    };

    checkAuth();
  }, []);

  // Déconnexion
  const handleLogout = async () => {
    try {
      await Axios.post('http://localhost:3002/logout', {}, { withCredentials: true });
      window.location.href = '/login';
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  // Voir les informations de l'employeur
  


  const handleVoirInformations = async () => {
    try {
      const response = await Axios.get('http://localhost:3002/employeur-info', {
        withCredentials: true,
      });
      setEmployeurInfo(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des informations:', error);
    }
  };









  // Gestion des champs du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Soumission du formulaire pour ajouter une offre
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post('http://localhost:3002/add-offre', formData, {
        withCredentials: true,
      });

      if (response.data.success) {
        alert('Offre ajoutée avec succès!');
        setShowForm(false);
        setFormData({ titre: '', description: '', salaire: '', lieu: '' });
        fetchOffres();
      } else {
        alert('Erreur lors de l\'ajout de l\'offre');
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'offre:', error);
    }
  };

  // Récupération des offres de l'employeur
  const fetchOffres = async () => {
    try {
      const response = await Axios.get('http://localhost:3002/mes-offres', {
        withCredentials: true,
      });
      setOffres(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des offres:', error);
    }
  };

  // Suppression d'une offre
  const handleSupprimerOffre = async (offreId) => {
    try {
      const response = await Axios.delete(`http://localhost:3002/supprimer-offre/${offreId}`, {
        withCredentials: true,
      });

      if (response.data.success) {
        alert('Offre supprimée avec succès');
        fetchOffres();
      } else {
        alert('Erreur lors de la suppression de l\'offre');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression de l\'offre:', error);
    }
  };

  // Récupération des candidatures pour une offre
  const handleVoirCandidatures = async (idOffre) => {
    try {
      const response = await Axios.get(`http://localhost:3002/candidatures/${idOffre}`, {
        withCredentials: true,
      });
      setCandidatures(response.data);
      setSelectedOffre(idOffre);
    } catch (error) {
      console.error('Erreur lors de la récupération des candidatures:', error);
    }
  };

  // Initialisation des offres
  useEffect(() => {
    if (isAuthenticated) {
      fetchOffres();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }




  const handleAccepterCandidature = async (idCandidature) => {
    try {
      const response = await Axios.post(
        `http://localhost:3002/update-candidature-status`,
        { idCandidature, statut: 'accepté' },
        { withCredentials: true }
      );
      if (response.data.success) {
        alert('Candidature acceptée avec succès!');
        
        // Mise à jour de l'état des candidatures sans avoir besoin de recharger la page
        setCandidatures(prevCandidatures => 
          prevCandidatures.map(candidature => 
            candidature.id_candidature === idCandidature 
              ? { ...candidature, statut_candidature: 'accepté' } // Mettre à jour le statut
              : candidature
          )
        );
      } else {
        alert('Erreur lors de l\'acceptation de la candidature.');
      }
    } catch (error) {
      console.error('Erreur lors de l\'acceptation de la candidature:', error);
    }
  };
  
  const handleRefuserCandidature = async (idCandidature) => {
    try {
      const response = await Axios.post(
        `http://localhost:3002/update-candidature-status`,
        { idCandidature, statut: 'refusé' },
        { withCredentials: true }
      );
      if (response.data.success) {
        alert('Candidature refusée avec succès!');
        
        // Mise à jour de l'état des candidatures sans avoir besoin de recharger la page
        setCandidatures(prevCandidatures => 
          prevCandidatures.map(candidature => 
            candidature.id_candidature === idCandidature 
              ? { ...candidature, statut_candidature: 'refusé' } // Mettre à jour le statut
              : candidature
          )
        );
      } else {
        alert('Erreur lors du refus de la candidature.');
      }
    } catch (error) {
      console.error('Erreur lors du refus de la candidature:', error);
    }
  };
  


  return (


    
      
      <div className="profil-card">
        
<nav className="navbar">
<h2 className="profil-title">Bienvenue sur votre profil</h2>
<div className="logo-container">
    <img src= {f} alt="Logo" className="logo-img" />
  </div>
<ul className="nav-buttons">
      

    
  

      <button className="nav-button" onClick={handleLogout}>Déconnexion</button>

      <button className="nav-button" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Annuler' : 'Publier une offre'}
      </button>
      
      <button className="nav-button" onClick={handleVoirInformations}>
        Mes informations
      </button>



      </ul>
      </nav>



      {showForm && (
        
        <form className="profil-form" onSubmit={handleSubmit}>
          
          <div className="profil-form-group">
            <label className="profil-form-label" htmlFor="titre">Titre:</label>
            <input
              className="profil-form-input"
              type="text"
              id="titre"
              name="titre"
              value={formData.titre}
              onChange={handleInputChange}
              maxLength="50"
              required
            />
          </div>

          <div className="profil-form-group">
            <label className="profil-form-label" htmlFor="description">Description:</label>
            <input
              className="profil-form-input"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="profil-form-group">
            <label className="profil-form-label" htmlFor="salaire">Salaire:</label>
            <input
              className="profil-form-input"
              type="text"
              id="salaire"
              name="salaire"
              value={formData.salaire}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="profil-form-group">
            <label className="profil-form-label" htmlFor="lieu">Lieu:</label>
            <input
              className="profil-form-input"
              type="text"
              id="lieu"
              name="lieu"
              value={formData.lieu}
              onChange={handleInputChange}
              required
            />
          </div>

          <button className="profil-submit-button" type="submit">
            Ajouter l'offre
          </button>
        </form>
      )}

     

      {employeurInfo && (
  <div className="profil-info-card">
    <h3>Mes informations</h3>
    <div className="profil-info-details">
      <p><strong>Nom d'utilisateur:</strong> {employeurInfo.username}</p>
      <p><strong>Email:</strong> {employeurInfo.email}</p>
      <p><strong>Téléphone:</strong> {employeurInfo.tel}</p>
      <p><strong>Adresse:</strong> {employeurInfo.adresse}</p>
      <p><strong>Nom de l'entreprise:</strong> {employeurInfo.nom_entreprise}</p>
      <p><strong>Description de l'entreprise:</strong> {employeurInfo.description_entreprise}</p>
      <p><strong>Secteur d'activité:</strong> {employeurInfo.secteur_activite}</p>
      <p><strong>Taille de l'entreprise:</strong> {employeurInfo.taille_entreprise}</p>
      <p><strong>Site web:</strong> <a href={employeurInfo.site_web} target="_blank" rel="noopener noreferrer">{employeurInfo.site_web}</a></p>
    </div>
  </div>
)}


<h3 class="offres-titre-modern1">Liste des Offres</h3>

      {offres.length > 0 && (
        <table className="profil-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Description</th>
              <th>Salaire</th>
              <th>Lieu</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {offres.map((offre) => (
              <tr key={offre.id_offre}>
                <td>{offre.titre}</td>
                <td>{offre.description}</td>
                <td>{offre.salaire}</td>
                <td>{offre.lieu}</td>
                <td>
  <div className="profil-buttons-container">
    <button
      className="profil-button-refuser"
      onClick={() => handleSupprimerOffre(offre.id_offre)}
    >
      Supprimer
    </button>
    <button
      className="profil-button-accepter"
      onClick={() => handleVoirCandidatures(offre.id_offre)}
    >
      Voir les candidatures
    </button>
  </div>
</td>

              </tr>
            ))}
          </tbody>
        </table>
      )}

{selectedOffre && candidatures.length > 0 && (
  <div className="candidatures-container">
    <h3>Candidatures pour l'offre : {selectedOffre.id_offre} </h3>
    <ul className="candidatures-list">
      {candidatures.map((candidature) => (
        <li className="candidatures-item" key={candidature.id_candidature}>
          <div>
            <strong>{candidature.username}</strong> - 
            <span className={`statut ${candidature.statut_candidature === 'accepté' || candidature.statut_candidature === 'refusé' ? 'statut-gras' : ''}`}>
              {candidature.statut_candidature}
            </span>
          </div>
          <div>
            <a
              href={`http://localhost:3002/cv/${candidature.id_candidature}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Voir CV
            </a>
          </div>
          <div>
            <a
              href={`http://localhost:3002/lettre/${candidature.id_candidature}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Voir Lettre de Motivation
            </a>
          </div>
          <div>
            <button
              className="profil-button-accepter"
              onClick={() => handleAccepterCandidature(candidature.id_candidature)}
            >
            Accepter
            </button>
            <button
              className="profil-button-refuser"
              onClick={() => handleRefuserCandidature(candidature.id_candidature)}
            >
              Refuser 
            </button>
          </div>
        </li>
      ))}
    </ul>
  </div>
)}




    </div>
  
   
  );
};

export default Profil;
