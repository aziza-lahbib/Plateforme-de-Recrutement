import React, { useState } from 'react';
import './Register.css'; // Import du style unifié
import { Link } from 'react-router-dom';
import Axios from 'axios';

const Register = () => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [adresse, setAdresse] = useState('');
  const [tel, setTel] = useState('');
  const [dateNaissance, setDateNaissance] = useState('');
  const [niveauEducation, setNiveauEducation] = useState('');
  const [cv, setCv] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const createUser = () => {
    Axios.post('http://localhost:3002/register', {
      Email: email,
      Username: username,
      Password: password,
      Tel: tel,
      Adresse: adresse,
      Role:'candidat',
      dateNaissance:dateNaissance, 
  niveauEducation:niveauEducation, 
  cv : cv,
 linkedin: linkedin, 
    })
      .then(() => {
        console.log('User has been created');
        window.location.href = '/Inscriptionreussie';
      })
      .catch((error) => {
        console.error('There was an error creating the user:', error);
      });
  };

  return (
    <div className='registerPage'>
      <div className='container'>
      <div className='textDiv'>
    <h2 className='pp'>Faites-nous savoir qui vous êtes ! </h2>
</div>


        <div className='formDiv'>
          

          <form className='form'>
            <div className='inputDiv'>
              <label htmlFor='username'></label>
              <input
                type='text'
                id='username'
                placeholder='Entrez votre nom et prénom'
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>

            <div className='inputDiv'>
              <label htmlFor='email'></label>
              <input
                type='email'
                id='email'
                placeholder='Entrez votre Email'
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className='inputDiv'>
              <label htmlFor='password'></label>
              <input
                type='password'
                id='password'
                placeholder='Entrez votre Mot de passe'
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className='inputDiv'>
              <label htmlFor='adresse'></label>
              <input
                type='text'
                id='adresse'
                placeholder='Entrez votre Adresse'
                onChange={(event) => setAdresse(event.target.value)}
              />
            </div>

            <div className='inputDiv'>
              <label htmlFor='tel'></label>
              <input
                type='text'
                id='tel'
                placeholder='Entrez votre Téléphone'
                onChange={(event) => setTel(event.target.value)}
              />
            </div>   
           <div className='inputDiv'>
  <label htmlFor='dateNaissance'></label>
  <input
    type='date'
    id='dateNaissance'
    placeholder='Enter your Date of Birth'
    onChange={(event) => setDateNaissance(event.target.value)}
  />
</div>



<div className='inputDiv'>
  <label htmlFor='niveauEducation'></label>
  <input
    type='text'
    id='niveauEducation'
    placeholder='Entrez votre Niveau d Éducation'
    onChange={(event) => setNiveauEducation(event.target.value)}
  />
</div>



<div className='inputDiv'>
  <label htmlFor='cv'></label>
  <input
    type='file'
    id='cv'
    onChange={(event) => setCv(event.target.files[0]?.name || '')}
  />
</div>

<div className='inputDiv'>
  <label htmlFor='linkedin'></label>
  <input
    type='text'
    id='linkedin'
    placeholder='Entrez l URL de votre Profil LinkedIn'
    onChange={(event) => setLinkedin(event.target.value)}
  />
</div>

            <button type='button' className='btn' onClick={createUser}>
            S'inscrire
            </button>
           
          </form>

          <div className='footerDiv'>
            <span className='textt'>Vous avez un compte ?</span>
            <Link to='/'>
              <button className='btnn'>Se connecter</button>
            </Link>
          </div>
          
         
        </div>
      </div>
    </div>
  );
};

export default Register;
