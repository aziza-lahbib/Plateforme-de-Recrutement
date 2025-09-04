import React from 'react';
import { useNavigate } from 'react-router-dom';

const ChoixUtilisateur = () => {
    const navigate = useNavigate();

    const handleChoice = (role) => {
        if (role === 'employeur') {
            navigate('/RegisterEmp');
        } else if (role === 'candidat') {
            navigate('/Register');
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Êtes-vous un employeur ou un candidat ?</h1>
            <div style={styles.buttonsContainer}>
                <button style={styles.button} onClick={() => handleChoice('employeur')}>
                    Employeur
                </button>
                <button style={styles.button} onClick={() => handleChoice('candidat')}>
                    Candidat
                </button>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        textAlign: 'center',
        fontFamily: "'Poppins', sans-serif", // Police moderne
    },
    title: {
        marginBottom: '40px',
        fontSize: '2.5em',
        color: '#0d011390',
        fontWeight: 'bold',
        letterSpacing: '2px', // Espacement des lettres pour un effet moderne
    },
    buttonsContainer: {
        display: 'flex',
        justifyContent: 'center',
        gap: '20px', // Espace entre les boutons
    },
    button: {
        padding: '15px 30px',
        fontSize: '18px',
        color: '#fff',
        backgroundColor: '#007BFF',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)', // Ombre pour un effet 3D
        transition: 'transform 0.3s, background-color 0.3s', // Animation de transformation et changement de couleur
        outline: 'none',
    },
    buttonHover: {
        backgroundColor: '#0056b3',
        transform: 'scale(1.1)', // Agrandissement au survol
    },
};

export default ChoixUtilisateur;
