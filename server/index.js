// Importation des modules nécessaires
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const multer = require('multer');
// Initialisation de l'application Express
const app = express();
// Middlewares
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173', // URL de votre app React
  credentials: true, // Autorise les cookies/sessions
}));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(session({
  secret: 'votre_clé_secrète',  // Assurez-vous que c'est une clé unique et secrète
  resave: false,                // Ne pas resauvegarder la session à chaque requête si rien ne change
  saveUninitialized: false,     // Ne pas sauvegarder les sessions non initialisées
  cookie: {
    secure: false,              // Mettre true en production avec HTTPS
    maxAge: 1000 * 60 * 60 * 24, // Durée de vie du cookie (24 heures ici)
  },
}));
// Lancement du serveur
app.listen(3002, () => {
  console.log('Server is running on port 3002');
});

// Connexion à la base de données MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Remplacez par votre nom d'utilisateur MySQL
  password: '0000', // Remplacez par votre mot de passe
  database: 'emploi', // Nom de votre base de données
  multipleStatements: true, // Pour exécuter plusieurs requêtes si nécessaire
});

db.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à la base de données :', err);
  } else {
    console.log('Connecté à la base de données MySQL.');
  }
});

// Routes


// **Inscription candidat** 
// **Inscription candidat** 
app.post('/register', (req, res) => {
  const { 
    Email, 
    Username, 
    Password, 
    Tel, 
    Adresse, 
    dateNaissance,   
    niveauEducation,   
    cv,   
    linkedin  
  } = req.body;

  // Affichage des informations récupérées pour le candidat
  console.log("Informations récupérées du candidat :");
  console.log(`Email: ${Email}`);
  console.log(`Username: ${Username}`);
  console.log(`Password: ${Password}`);
  console.log(`Tel: ${Tel}`);
  console.log(`Adresse: ${Adresse}`);
  console.log(`dateNaissance: ${dateNaissance}`);
  console.log(`niveauEducation: ${niveauEducation}`);
  console.log(`cv: ${cv}`);
  console.log(`linkedin: ${linkedin}`);

  const SQL = `
    INSERT INTO user (
      username, 
      password, 
      email, 
      tel, 
      adresse, 
      nom_entreprise, 
      description_entreprise, 
      role, 
      secteur_activite, 
      taille_entreprise, 
      site_web, 
      image, 
      date_naissance,  
      niveau_education, 
      cv, 
      linkedin
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const values = [
    Username,  
    Password, 
    Email, 
    Tel,  
    Adresse,  
    null, 
    null, 
    'candidat', 
    null, 
    null, 
    null, 
    null,
    dateNaissance,  
    niveauEducation,  
    cv,  
    linkedin 
  ];

  db.query(SQL, values, (err, result) => {
    if (err) {
      console.error("Erreur lors de l'insertion de l'utilisateur :", err);
      return res.status(500).send({ error: "Erreur lors de l'insertion de l'utilisateur" });
    }

    // Récupérer l'ID de l'utilisateur ajouté
    const userId = result.insertId; // Assurez-vous que `result.insertId` est défini ici
    console.log(`ID de l'utilisateur ajouté : ${userId}`);

    // Insérer dans la table 'candidat'
    const SQLCandidat = `
      INSERT INTO candidat (
        idu, 
        username, 
        password, 
        email, 
        tel, 
        adresse, 
        date_naissance, 
        niveau_education, 
        cv, 
        linkedin
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const candidatValues = [
      userId, 
      Username,
      Password,
      Email,
      Tel,
      Adresse,
      dateNaissance, 
      niveauEducation, 
      cv, 
      linkedin
    ];

    console.log("Insertion dans la table 'candidat' en cours...");
    db.query(SQLCandidat, candidatValues, (err) => {
      if (err) {
        console.error("Erreur lors de l'insertion dans la table 'candidat' :", err);
        return res.status(500).send({
          error: "Erreur lors de l'insertion dans la table 'candidat'",
        });
      }

      console.log("Candidat ajouté avec succès dans la table 'candidat' !");
      res.send({
        message: "Candidat ajouté avec succès dans les tables 'user' et 'candidat' !",
      });
    });
  });
});


// **Inscription employeur avec nouveaux champs**
// **Inscription employeur**
// **Inscription employeur**


app.post('/registerEmp', (req, res) => {
  const { Email, Username, Password, Tel, Adresse, NomEntreprise, DescriptionEntreprise, SecteurActivite, TailleEntreprise, SiteWeb, Image } = req.body;

  // Afficher les informations dans la console pour vérifier
  console.log("Informations récupérées de l'employeur :");
  console.log(`Email: ${Email}`);
  console.log(`Username: ${Username}`);
  console.log(`Password: ${Password}`);
  console.log(`Tel: ${Tel}`);
  console.log(`Adresse: ${Adresse}`);
  console.log(`NomEntreprise: ${NomEntreprise}`);
  console.log(`DescriptionEntreprise: ${DescriptionEntreprise}`);
  console.log(`SecteurActivite: ${SecteurActivite}`);
  console.log(`TailleEntreprise: ${TailleEntreprise}`);
  console.log(`SiteWeb: ${SiteWeb}`);

  const SQLUser = `INSERT INTO user 
     (username, password, email, tel, adresse, nom_entreprise, description_entreprise, role, secteur_activite, taille_entreprise, site_web, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const userValues = [Username, Password, Email, Tel, Adresse, NomEntreprise, DescriptionEntreprise, 'employeur', SecteurActivite, TailleEntreprise, SiteWeb, null];

  // Insertion dans la table user
  db.query(SQLUser, userValues, (err, result) => {
    if (err) {
      console.error("Erreur lors de l'insertion dans la table 'user' :", err);
      return res.status(500).send({ error: "Erreur lors de l'insertion dans la table 'user'" });
    }

    console.log("Employeur ajouté avec succès dans la table 'user' !");
    
    // Récupérer l'ID de l'utilisateur ajouté
    const userId = result.insertId;
    console.log(`ID de l'utilisateur ajouté : ${userId}`);

    // Insérer dans la table 'employeur'
    const SQLEmployeur = `
      INSERT INTO employeur 
      (idu, username, password, email, tel, adresse, nom_entreprise, description_entreprise, secteur_activite, taille_entreprise, site_web) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const employeurValues = [
      userId, // ID de l'utilisateur inséré
      Username,
      Password,
      Email,
      Tel,
      Adresse,
      NomEntreprise,
      DescriptionEntreprise,
      SecteurActivite,
      TailleEntreprise,
      SiteWeb,
    ];

    console.log("Insertion dans la table 'employeur' en cours...");
    db.query(SQLEmployeur, employeurValues, (err) => {
      if (err) {
        console.error("Erreur lors de l'insertion dans la table 'employeur' :", err);
        return res.status(500).send({
          error: "Erreur lors de l'insertion dans la table 'employeur'",
        });
      }

      console.log("Employeur ajouté avec succès dans la table 'employeur' !");
      res.send({
        message: "Employeur ajouté avec succès dans les tables 'user' et 'employeur' !",
      });
    });
  });
});


// **Connexion utilisateur**
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ success: false, message: "Email et mot de passe sont requis" });
  }

  const SQL = 'SELECT * FROM user WHERE email = ?';

  db.query(SQL, [email], (err, results) => {
    if (err) {
      console.error("Erreur lors de la récupération des données :", err);
      return res.status(500).send({ message: "Erreur serveur" });
    }

    if (results.length > 0) {
      const user = results[0];

      if (password === user.password) {
        const token = jwt.sign(
          { idu: user.idu, email: user.email, role: user.role },
          'votre_clé_secrète', // Changez pour une clé sécurisée
          { expiresIn: '1h' }
        );

        // Enregistrer dans la session
        req.session.user = user;
        req.session.idu = user.idu; // Stocke l'ID utilisateur dans la session
        const userId = req.session.idu; // Récupérer l'idu de la session ou de la requête

        console.log('Stooooooooop',userId);


        res.cookie('token', token, { httpOnly: true, secure: false }); // Changez `secure` en production
        res.send({ success: true, message: "Connexion réussie", token });
      } else {
        res.status(401).send({ success: false, message: "Mot de passe incorrect" });
      }
    } else {
      res.status(404).send({ success: false, message: "Utilisateur non trouvé" });
    }
  });
});







// **Déconnexion**
app.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).send({ message: "Erreur lors de la déconnexion" });
    } else {
      res.clearCookie('connect.sid');
      res.clearCookie('token');
      res.send({ success: true, message: "Déconnexion réussie" });
    }
  });
});

// **Vérification d'authentification**
app.get('/check-auth', (req, res) => {
  const isAuthenticated = !!(req.session?.user || req.cookies?.token);
  res.send({ isAuthenticated });
});

// **Profil utilisateur**
app.get('/profil', (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(403).send({ success: false, message: "Accès interdit" });
  }

  jwt.verify(token, 'votre_clé_secrète', (err, decoded) => {
    if (err) {
      return res.status(401).send({ success: false, message: "Token invalide" });
    }

    const SQL = 'SELECT username, email, role FROM user WHERE idu = ?';

    db.query(SQL, [decoded.idu], (err, results) => {
      if (err) {
        return res.status(500).send({ success: false, message: "Erreur serveur" });
      }

      if (results.length > 0) {
        res.send({ success: true, user: results[0] });
      } else {
        res.status(404).send({ success: false, message: "Utilisateur non trouvé" });
      }
    });
  });
});









const path = require('path');
const fs = require('fs');

// Vérifier si le dossier existe, sinon le créer
const uploadDir = path.join(__dirname, 'imagesapplication');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuration de multer pour l'upload des fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // Dossier où les fichiers seront stockés
  },
  filename: (req, file, cb) => {
    // Utiliser un nom de fichier unique, ici avec un timestamp
    const fileExtension = path.extname(file.originalname);
    const filename = `${Date.now()}${fileExtension}`;
    cb(null, filename); // Nom du fichier avec l'extension
  }
});

const upload = multer({ storage });

// Route pour mettre à jour le profil employeur
app.post('/updateProfilEmployeur', upload.fields([{ name: 'logo', maxCount: 1 }, { name: 'banniere', maxCount: 1 }]), (req, res) => {
  // Extraction des données envoyées par le frontend
  const { idu, secteurActivite, tailleEntreprise, adresseComplete, siteWeb, lienLinkedIn, descriptionEntreprise } = req.body;

  // Récupération des fichiers uploadés
  const logo = req.files['logo'] ? req.files['logo'][0].path : null;
  const banniere = req.files['banniere'] ? req.files['banniere'][0].path : null;

  // Affichage des informations dans la console pour débogage
  console.log('Données reçues :');
  console.log('ID Utilisateur:', idu);
  console.log('Secteur d\'activité:', secteurActivite);
  console.log('Taille de l\'entreprise:', tailleEntreprise);
  console.log('Adresse complète:', adresseComplete);
  console.log('Site Web:', siteWeb);
  console.log('Lien LinkedIn:', lienLinkedIn);
  console.log('Description de l\'entreprise:', descriptionEntreprise);
  console.log('Logo Path:', logo);
  console.log('Banniere Path:', banniere);

  // Insertion dans la base de données
  const query = `
    INSERT INTO employeur (idu, secteur_activite, taille_entreprise, adresse_complete, site_web, lien_linkedin, description_entreprise, logo, banniere)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    idu,
    secteurActivite,
    tailleEntreprise,
    adresseComplete,
    siteWeb,
    lienLinkedIn,
    descriptionEntreprise,
    logo,
    banniere,
  ];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Erreur lors de l\'insertion des données dans la base :', err);
      res.status(500).send('Erreur lors de l\'enregistrement du profil employeur.');
    } else {
      console.log('Profil employeur enregistré avec succès.');
      res.status(200).send('Profil employeur mis à jour avec succès.');
    }
  });
});


// Route pour ajouter une offre
app.post('/add-offre', (req, res) => {
  // Vérifiez si l'utilisateur est connecté
 

  const { titre, description, salaire, lieu } = req.body;

  if (!titre || !description || !salaire || !lieu) {
    return res.status(400).json({ success: false, message: 'Tous les champs sont requis' });
  }

  const idu = req.session.idu; // ID de l'utilisateur connecté depuis la session

  const query = 'INSERT INTO offre (titre, description, salaire, lieu, idu) VALUES (?, ?, ?, ?, ?)';
  const values = [titre, description, salaire, lieu, idu];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Erreur lors de l\'insertion dans la base de données:', err);
      return res.status(500).json({ success: false, message: 'Erreur interne du serveur' });
    }

    res.status(200).json({ success: true, message: 'Offre ajoutée avec succès' });
  });
});



// Route pour récupérer les offres d'un utilisateur
app.get('/mes-offres',  (req, res) => {
  const idu = req.session.idu; // ID de l'utilisateur connecté depuis la session

  const query = 'SELECT * FROM offre WHERE idu = ?';
  db.query(query, [idu], (err, results) => {
    if (err) {
      return res.status(500).json*({ message: 'Erreur lors de la récupération des offres' });
    }
    res.json(results);
  });
});



// Route pour récupérer les offres avec le nom de l'entreprise
// Route pour récupérer les offres avec le nom de l'entreprise
app.get('/offres', (req, res) => {
  const sqlQuery = `
    SELECT offre.id_offre, offre.titre, offre.description, offre.salaire, offre.lieu,offre.idu, employeur.nom_entreprise 
    FROM offre
    JOIN employeur ON offre.idu = employeur.idu
  `;

  db.query(sqlQuery, (err, result) => {
    if (err) {
      console.error('Erreur lors de la récupération des offres:', err);
      res.status(500).send('Erreur lors de la récupération des offres');
    } else {
      res.json(result); // Retourne les résultats sous forme de JSON
    }
  });
});



// Exemple de route pour récupérer les informations de l'employeur
app.get('/employeur-info', (req, res) => {
  const userId = req.session.idu; // Récupérer l'idu de la session ou de la requête
  const query = 'SELECT * FROM employeur WHERE idu = ?';
  
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Erreur serveur');
    }
    res.json(result[0]);
  });
});



// Route pour supprimer une offre
app.delete('/supprimer-offre/:id', (req, res) => {
  const offreId = req.params.id;

  const query = 'DELETE FROM offre WHERE id_offre = ?';

  // Exécuter la requête pour supprimer l'offre
  db.query(query, [offreId], (err, result) => {
    if (err) {
      console.error('Erreur lors de la suppression de l\'offre:', err);
      return res.status(500).json({ success: false, message: 'Erreur serveur' });
    }

    if (result.affectedRows > 0) {
      res.json({ success: true, message: 'Offre supprimée avec succès' });
    } else {
      res.status(404).json({ success: false, message: 'Offre non trouvée' });
    }
  });
});

const uupload = multer({ dest: 'uploads/' }); // Les CV seront stockés dans le dossier "uploads"

const handleSendApplication = async () => {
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
    });
    alert('Candidature envoyée avec succès !');
    setCandidatures((prev) => [...prev, selectedOffre.id_offre]);
    setShowForm(false);
    setCv(null);
    setLettreMotivation('');
  } catch (error) {
    console.error('Erreur lors de l\'envoi de la candidature:', error); 
    alert('Une erreur est survenue lors de l\'envoi de votre candidature.');
  }
};









//coté candidat

app.post('/candidatures', uupload.single('cv'), (req, res) => {
  const { lettreMotivation, id_offre } = req.body;
  const idu = req.session.idu; // Récupérer l'ID utilisateur de la session

  // Vérification des données reçues
  console.log('Requête reçue:', req.body);
  console.log('Fichier reçu:', req.file);
  console.log('ID utilisateur dans la session:', idu);  // Vérifiez ici si idu est bien présent

  // Vérifier si l'utilisateur est connecté (idu est présent dans la session)
  if (!idu) {
    console.error('Erreur: L\'ID utilisateur est introuvable dans la session');
    return res.status(400).json({ error: 'Vous devez être connecté pour postuler.' });
  }

  // Vérifier si tous les champs sont présents dans la requête
  if (!req.file || !lettreMotivation || !id_offre) {
    console.error('Erreur: Un ou plusieurs champs sont manquants');
    return res.status(400).json({ error: 'Tous les champs sont obligatoires.' });
  }

  // Vérifier si l'ID de l'offre est valide (si nécessaire)
  const queryOffre = 'SELECT * FROM offre WHERE id_offre = ?';
  db.query(queryOffre, [id_offre], (err, result) => {
    if (err) {
      console.error('Erreur lors de la vérification de l\'offre:', err);
      return res.status(500).json({ error: 'Erreur serveur' });
    }
    if (result.length === 0) {
      console.error('Erreur: L\'offre n\'existe pas');
      return res.status(400).json({ error: 'L\'offre spécifiée n\'existe pas.' });
    }

    // Si l'offre existe, récupérer l'id_employeur (idu de l'employeur)
    const id_employeur = result[0].idu;  // L'employeur qui a posté l'offre

    // Insérer la candidature
    const queryCandidature = 'INSERT INTO candidature (id_offre, idu, statut_candidature, cv, lettre) VALUES (?, ?, ?, ?, ?)';
    const valuesCandidature = [id_offre, idu, 'En attente', req.file.path, lettreMotivation];

    db.query(queryCandidature, valuesCandidature, (err, result) => {
      if (err) {
        console.error('Erreur lors de l\'ajout de la candidature:', err);
        return res.status(500).json({ error: 'Erreur serveur' });
      }
      console.log('Candidature ajoutée avec succès pour l\'offre', id_offre);
      res.json({ success: true, message: 'Candidature ajoutée avec succès' });


      
       
    });
  });
});








///







//coté employeur 

// Récupérer les candidatures pour une offre donnée
app.get('/candidatures/:idOffre', (req, res) => {
  const idOffre = req.params.idOffre;
  db.query(
    `SELECT c.id_candidature, c.statut_candidature, cand.username, cand.email 
     FROM candidature c
     JOIN candidat cand ON c.idu = cand.idu
     WHERE c.id_offre = ?`,
    [idOffre],
    (err, results) => {
      if (err) {
        console.error('Erreur lors de la récupération des candidatures:', err);
        return res.status(500).json({ error: 'Erreur serveur' });
      }
      res.json(results);
    }
  );

});
// Route pour récupérer un CV
app.get('/cv/:idCandidature', (req, res) => {
  const idCandidature = req.params.idCandidature;

  db.query(
    'SELECT cv FROM candidature WHERE id_candidature = ?',
    [idCandidature],
    (err, results) => {
      if (err) {
        console.error('Erreur lors de la récupération du CV:', err);
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: 'CV introuvable' });
      }

      const cvPath = path.join(__dirname, 'uploads', results[0].cv);
      res.sendFile(cvPath, (err) => {
        if (err) {
          console.error('Erreur lors de lenvoi du fichier CV:', err);
          res.status(500).json({ error: 'Erreur lors de lenvoi du fichier' });
        }
      });
    }
  );
});

// Route pour récupérer une lettre de motivation
app.get('/lettre/:idCandidature', (req, res) => {
  const idCandidature = req.params.idCandidature;

  db.query(
    'SELECT lettre FROM candidature WHERE id_candidature = ?',
    [idCandidature],
    (err, results) => {
      if (err) {
        console.error('Erreur lors de la récupération de la lettre de motivation:', err);
        return res.status(500).json({ error: 'Erreur serveur' });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: 'Lettre de motivation introuvable' });
      }

      res.json({ lettre: results[0].lettre });
    }
  );
});


app.post('/update-candidature-status', async (req, res) => {
  const { idCandidature, statut } = req.body;
  
  try {
    const query = 'UPDATE candidature SET statut_candidature = ? WHERE id_candidature = ?';
    await db.execute(query, [statut, idCandidature]);
    res.json({ success: true });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du statut:', error);
    res.status(500).json({ success: false });
  }
});








app.get('/mes-candidatures', (req, res) => {
  const { idu } = req.session; // Récupérer l'idu de la session de l'utilisateur connecté

  // Exécuter la requête SQL
  db.query(
    `
    SELECT c.id_candidature, o.titre, c.statut_candidature
    FROM candidature c
    JOIN offre o ON c.id_offre = o.id_offre
    WHERE c.idu = ?
    `,
    [idu],
    (error, results) => {
      if (error) {
        console.error('Erreur lors de la récupération des candidatures:', error);
        res.status(500).send('Erreur serveur');
        return;
      }

      // Retourner les résultats au format JSON
      res.json(results);
    }
  );
});



// Route pour récupérer les informations publiques d'un employeur
app.get('/employeur-infoo/:idu', (req, res) => {
  const userId = req.params.idu; // Récupérer l'ID depuis l'URL
  const query = 'SELECT * FROM employeur WHERE idu = ?';
  
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Erreur serveur');
    }
    res.json(result[0]); // Retourner les informations de l'employeur
  });
});



app.get('/candidat-info', (req, res) => {
  const userId = req.session.idu; // Récupérer l'idu de la session ou de la requête
  const query = 'SELECT * FROM candidat WHERE idu = ?';
  
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Erreur serveur');
    }
    res.json(result[0]);
  });
});