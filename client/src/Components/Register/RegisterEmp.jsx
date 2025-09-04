import React, { useState } from 'react';
import './Register.css'; // Import du style spécifique pour la page employeur
import { Link } from 'react-router-dom';
import Axios from 'axios';

const RegisterEmp = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [adresse, setAdresse] = useState('');
  const [tel, setTel] = useState('');
  const [nomEntreprise, setNomEntreprise] = useState('');
  const [descriptionEntreprise, setDescriptionEntreprise] = useState('');
  const [secteurActivite, setSecteurActivite] = useState('');
  const [tailleEntreprise, setTailleEntreprise] = useState('');
  const [ siteWeb, setSiteWeb] = useState('');
  const [image, setImage] = useState('');
  const handleImageChange = (event) => {
    setImage(event.target.files[0]); // Prend le premier fichier sélectionné
  };

  const createUser = () => {
    Axios.post('http://localhost:3002/registerEmp', {
      Email: email,
      Username: username,
      Password: password,
      Tel: tel,
      Adresse: adresse,
      NomEntreprise: nomEntreprise,
      DescriptionEntreprise: descriptionEntreprise,
      Role: 'employeur', // Le rôle est toujours 'employeur' pour cette page
      SecteurActivite :secteurActivite,
      TailleEntreprise: tailleEntreprise,
      SiteWeb : siteWeb,
      Image : image
    }).then(() => {
        console.log('Employer has been created');
        window.location.href = '/Inscriptionreussie'; // Redirection après l'inscription réussie
      })
      .catch((error) => {
        console.error('There was an error creating the employer:', error);
      });
  };

  return (
    <div className="registerEmpPage">
      <div className="container">
        <div className="textDiv">
          <h2 className="pp">Inscription Employeur          </h2>
        </div>

        <div className="formDiv">
          <form className="form">
            <div className="inputDiv">
              <label htmlFor="username">Nom d'utilisateur
              </label>
              <input
                type="text"
                id="username"
                placeholder="Enter Username"
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>

            <div className="inputDiv">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Entrez votre Email"
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="inputDiv">
              <label htmlFor="password">Mot de passe              </label>
              <input
                type="password"
                id="password"
                placeholder="Enter Password"
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="inputDiv">
              <label htmlFor="adresse">Adresse</label>
              <input
                type="text"
                id="adresse"
                placeholder="Enter your Adresse"
                onChange={(event) => setAdresse(event.target.value)}
              />
            </div>

            <div className="inputDiv">
              <label htmlFor="tel">Tel</label>
              <input
                type="text"
                id="tel"
                placeholder="Enter your Tel"
                onChange={(event) => setTel(event.target.value)}
              />
            </div>

            {/* Champs spécifiques à l'employeur */}
            <div className="inputDiv">
              <label htmlFor="nomEntreprise">Nom de l'Entreprise</label>
              <input
                type="text"
                id="nomEntreprise"
                placeholder="Entrez le Nom de l'Entreprise"
                onChange={(event) => setNomEntreprise(event.target.value)}
              />
            </div>

            <div className="inputDiv">
              <label htmlFor="descriptionEntreprise">Description de l'Entreprise
              </label>
              <input
                id="descriptionEntreprise"
                placeholder="Enter Company Description"
                onChange={(event) => setDescriptionEntreprise(event.target.value)}
              />
            </div>

            <div className="inputDiv">
              <label htmlFor="secteurActivite">Secteur</label>
              <input
                id="secteurActivite"
                placeholder="Enter Secteur"
                onChange={(event) => setSecteurActivite(event.target.value)}
              />
            </div>
            <div className="inputDiv">
              <label htmlFor="tailleEntreprise">Taille
              </label>
              <input
                id="tailleEntreprise"
                placeholder="Enter Company Size"
                onChange={(event) => setTailleEntreprise(event.target.value)}
              />
            </div>
            <div className="inputDiv">
              <label htmlFor="siteWeb">Site Web</label>
              <input
                id="siteWeb"
                placeholder="Enter Site Web"
                onChange={(event) => setSiteWeb(event.target.value)}
              />
            </div>
           
            <button type="button" className="btn" onClick={createUser}>
            S'inscrire </button>
          </form>

          <div className="footerDiv">
            <span className="textt">Vous avez déjà un compte ?</span>
            <Link to="/">
              <button className="btnn">Se connecter</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterEmp;