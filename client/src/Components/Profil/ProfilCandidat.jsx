import React, { useEffect, useState } from 'react';
import Axios from 'axios';
import './ProfilCandidat.css';
import i from '../../Components/Register/AssetsRegister/i.png';

const ProfilCandidat = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [offres, setOffres] = useState([]);
  const [candidatures, setCandidatures] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedOffre, setSelectedOffre] = useState(null);
  const [cv, setCv] = useState(null);
  const [lettreMotivation, setLettreMotivation] = useState('');
  const [showCandidatures, setShowCandidatures] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [CandidatInfo, setCandidatInfo] = useState(null);

  const handleRetourAuxOffres = () => {
    setShowCandidatures(false);
    setShowForm(false);
  };
  
  // Vérification de l'authentification de l'utilisateur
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
        console.error("Erreur d'authentification:", error);
        window.location.href = '/login';
      }
    };

    checkAuth();
  }, []);

  // Récupérer les offres d'emploi et les candidatures
  useEffect(() => {
    const fetchOffres = async () => {
      try {
        const response = await Axios.get('http://localhost:3002/offres');
        setOffres(response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des offres:', error);
      }
    };

    const fetchCandidatures = async () => {
      try {
        const response = await Axios.get('http://localhost:3002/candidatures', {
          withCredentials: true,
        });
        setCandidatures(response.data.map((c) => c.id_offre));
      } catch (error) {
        console.error('Erreur lors de la récupération des candidatures:', error);
      }
    };

    if (isAuthenticated) {
      fetchOffres();
      fetchCandidatures();
    }
  }, [isAuthenticated]);

  // Gérer l'affichage du formulaire de candidature
  const handlePostuler = (offre) => {
    setSelectedOffre(offre);
    setShowForm(true);
  };

  // Gérer le téléchargement du CV
  const handleCvUpload = (event) => {
    setCv(event.target.files[0]);
  };

  // Envoyer une candidature
  const handleSendApplication = async () => {
    if (!isAuthenticated) {
      alert('Vous devez être connecté pour postuler.');
      window.location.href = '/login';
      return;
    }

    if (!cv || !lettreMotivation || !selectedOffre) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    const formData = new FormData();
    formData.append('cv', cv);
    formData.append('lettreMotivation', lettreMotivation);
    formData.append('id_offre', selectedOffre.id_offre);

    try {
      await Axios.post('http://localhost:3002/candidatures', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        withCredentials: true,
      });
      alert('Candidature envoyée avec succès !');
      setCandidatures((prev) => [...prev, selectedOffre.id_offre]);
      setShowForm(false);
      setCv(null);
      setLettreMotivation('');
    } catch (error) {
      console.error("Erreur lors de l'envoi de la candidature:", error);
      alert("Une erreur est survenue lors de l'envoi de votre candidature.");
    }
  };

  // Déconnexion
  const handleLogout = async () => {
    try {
      await Axios.post('http://localhost:3002/logout', {}, { withCredentials: true });
      window.location.href = '/login';
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  // Récupérer les candidatures
  const handleVoirCandidatures = async () => {
    try {
      const response = await Axios.get('http://localhost:3002/mes-candidatures', {
        withCredentials: true,
      });
      setCandidatures(response.data);
      setShowCandidatures(true); // Permet d'afficher la section des candidatures

    } catch (error) {
      console.error('Erreur lors de la récupération des candidatures:', error);
    }
  };

  // Affichage conditionnel si non authentifié
  if (!isAuthenticated) {
    return null;
  }

  
  const handleVoirProfil = (idu) => {
    navigate(`/ProfilPublicEntreprise/${idu}`); // Redirection vers la page de profil avec l'ID de l'entreprise
  };

  const handleSearch = () => {
    const filteredOffres = offres.filter((offre) =>
      offre.titre.toLowerCase().startsWith(searchTerm.toLowerCase())
    );
    setOffres(filteredOffres);
  };


  
  

  const handleVoirInformations = async () => {
    try {
      const response = await Axios.get('http://localhost:3002/candidat-info', {
        withCredentials: true,
      });
      setCandidatInfo(response.data);
    } catch (error) {
      console.error('Erreur lors de la récupération des informations:', error);
    }
  };



    return (
      <div className="profil-candidat-containerr">



      <nav className="navbar">

        <h2 className='profil-title1'>Bienvenue sur votre profil</h2>
        <div className="logo-container1">
            <img src= {i} alt="Logoo" className="logo-img1" />
          </div>
        <ul className="nav-buttons">
              
        
        <button className="nav-button" onClick={handleLogout}>
          Déconnexion
        </button>
        <button
          className="nav-button"
          onClick={handleVoirCandidatures}
        >
          Voir mes candidatures
        </button>
        
      <button className="nav-button" onClick={handleVoirInformations}>
        Voir mes informations
      </button>

      
      </ul>
      </nav>

      <div className="search-container">

      <input
  type="text"
  placeholder="Rechercher une offre..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>




<button onClick={handleSearch}>Chercher</button>
</div>



      {CandidatInfo && (
        <div className="profil-info-card">
          <h3>Mes Informations </h3>
          <p><strong>Nom et Prénom:</strong> {CandidatInfo.username}</p>
          <p><strong>Email:</strong> {CandidatInfo.email}</p>
          <p><strong>Téléphone:</strong> {CandidatInfo.tel}</p>
          <p><strong>Adresse:</strong> {CandidatInfo.adresse}</p>
        
        </div>
      )}
        
  
        {!showForm && !showCandidatures && (
          <>
          
            <h3 class="offres-titre-modern">Liste des Offres</h3>
            <div className="profil-candidat-offers-gridd">
              {offres.length > 0 ? (
                offres.map((offre) => (
                  
                  <div className="profil-candidat-offer-cardd" key={offre.id_offre}>
                    <h4 class="offre-titre" >{offre.titre}</h4>
                    <p  class="offre-description" >{offre.description}</p>
                    <p class="offre-info" ><strong>Salaire:</strong> {offre.salaire} €</p>
                    <p class="offre-info" ><strong>Lieu:</strong> {offre.lieu}</p>
                    <p class="offre-info" ><strong>Publié par:</strong> 
  <a href={`/ProfilPublicEntreprise/${offre.idu}`}>
    {offre.nom_entreprise}
  </a>
 </p>    
 

                    {candidatures.includes(offre.id_offre) ? (
                      <button disabled>En attente de traitement</button>
                    ) : (
                      <button class="postuler-btn" onClick={() => handlePostuler(offre)}>Postuler maintenant</button>
                    )}
                  </div>
                ))
              ) : (
                <p>Aucune offre disponible pour le moment.</p>
              )}
            </div>
           
          </>
        )}
  
  {showCandidatures && (
  <div  
  
  className="profil-candidat-candidatures">
    <h3>Mes Candidatures</h3>
    
    {candidatures.length > 0 ? (
      <div className="candidatures-cards">
        {candidatures.map((candidature) => (
          <div key={candidature.id_candidature} className="candidature-card">
            <h4>{candidature.titre}</h4>
            <p>
              <strong>Statut:</strong> 
              <span className={`statut ${candidature.statut_candidature === 'accepté' || candidature.statut_candidature === 'refusé' ? 'statut-gras' : ''}`}>
                {candidature.statut_candidature}
              </span>
            </p>
          
          </div>
        ))}
      </div>
    ) : (
      <p>Vous n'avez aucune candidature pour le moment.</p>
    )}
    
    <button className="nav-button" onClick={handleRetourAuxOffres}>Retour aux offres</button>
  </div>
)}

  
        {showForm && (
          <div className="profil-candidat-form1">
            <h3 class="offres-titre-modern2" >Postuler pour: {selectedOffre.titre}</h3>
            <label>Télécharger votre CV:</label>


            
            <input type="file" accept="*" onChange={handleCvUpload} />
  







            <label>Lettre de Motivation:</label>
            <textarea
              value={lettreMotivation}
              onChange={(e) => setLettreMotivation(e.target.value)}
              rows="5"
            ></textarea>
  
            <button className="nav-button" onClick={handleSendApplication}>Envoyer une demande</button>
            <button   className="nav-button" onClick={handleRetourAuxOffres}>Retour aux offres</button>
          </div>
        )}













        
      </div>
    );
  };

export default ProfilCandidat;  