

import React, { useEffect, useState } from 'react';
import Axios from 'axios';

const profilEntreprise = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showForm, setShowForm] = useState(false); // État pour afficher ou masquer le formulaire
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    salaire: '',
    lieu: '',
  });
  const [offres, setOffres] = useState([]); // Pour stocker les offres récupérées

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

  const handleLogout = async () => {
    try {
      await Axios.post('http://localhost:3002/logout', {}, { withCredentials: true });
      window.location.href = '/login';
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios.post('http://localhost:3002/add-offre', {
        ...formData,
      }, {
        withCredentials: true,
      });

      if (response.data.success) {
        alert('Offre ajoutée avec succès!');
        setShowForm(false); // Fermer le formulaire après soumission
        setFormData({ titre: '', description: '', salaire: '', lieu: '' });
      } else {
        alert('Erreur lors de l\'ajout de l\'offre');
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout de l\'offre:', error);
    }
  };

  const handleVoirOffres = async () => {
    try {
      const response = await Axios.get('http://localhost:3002/mes-offres', {
        withCredentials: true,
      });
      setOffres(response.data); // Stocke les offres récupérées dans l'état
    } catch (error) {
      console.error('Erreur lors de la récupération des offres:', error);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div>
      <h2>Bienvenue sur votre profil</h2>
      <button onClick={handleLogout}>Déconnexion</button>
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Annuler' : 'Publier une offre'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
          <div>
            <label>
              Titre:
              <input
                type="text"
                name="titre"
                value={formData.titre}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Description:
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
              ></textarea>
            </label>
          </div>
          <div>
            <label>
              Salaire:
              <input
                type="number"
                name="salaire"
                value={formData.salaire}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>
          <div>
            <label>
              Lieu:
              <input
                type="text"
                name="lieu"
                value={formData.lieu}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>
          <button type="submit">Ajouter l'offre</button>
        </form>
      )}

      <button onClick={handleVoirOffres} style={{ marginTop: '20px' }}>
        Voir mes offres
      </button>

      <div>
        {offres.length > 0 && (
          <table border="1" style={{ marginTop: '20px', width: '100%' }}>
            <thead>
              <tr>
                <th>Titre</th>
                <th>Description</th>
                <th>Salaire</th>
                <th>Lieu</th>
              </tr>
            </thead>
            <tbody>
              {offres.map((offre) => (
                <tr key={offre.id_offre}>
                  <td>{offre.titre}</td>
                  <td>{offre.description}</td>
                  <td>{offre.salaire}</td>
                  <td>{offre.lieu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default profilEntreprise;
