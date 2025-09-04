import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // Pour récupérer les paramètres de l'URL
import Axios from 'axios';
import './ProfilPublicEntreprise.css'; // Importer le fichier CSS

const ProfilPublicEntreprise = () => {
  const { idu } = useParams(); // Récupérer l'ID de l'entreprise depuis l'URL
  const [employeurInfo, setEmployeurInfo] = useState(null);

  useEffect(() => {
    const fetchEmployeurInfo = async () => {
      try {
        const response = await Axios.get(`http://localhost:3002/employeur-infoo/${idu}`, {
          withCredentials: true,
        });
        setEmployeurInfo(response.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des informations:', error);
      }
    };

    fetchEmployeurInfo();
  }, [idu]);

  return (
    <div className="profil-containerR">


      {employeurInfo ? (
        <div className="profil-info-cardR">
          <h3 className='titleeR'>Informations sur l'entreprise</h3>
          <p><strong>Nom :</strong> {employeurInfo.username}</p>
          <p><strong>Email:</strong> {employeurInfo.email}</p>
          <p><strong>Téléphone:</strong> {employeurInfo.tel}</p>
          <p><strong>Adresse:</strong> {employeurInfo.adresse}</p>
          <p><strong>Nom de l'entreprise:</strong> {employeurInfo.nom_entreprise}</p>
          <p><strong>Description de l'entreprise:</strong> {employeurInfo.description_entreprise}</p>
          <p><strong>Secteur d'activité:</strong> {employeurInfo.secteur_activite}</p>
          <p><strong>Taille de l'entreprise:</strong> {employeurInfo.taille_entreprise}</p>
          <p><strong>Site web:</strong> <a href={employeurInfo.site_web} target="_blank" rel="noopener noreferrer">{employeurInfo.site_web}</a></p>
        </div>
      ) : (
        <p>Chargement des informations...</p>
      )}
    </div>
  );
};

export default ProfilPublicEntreprise;
