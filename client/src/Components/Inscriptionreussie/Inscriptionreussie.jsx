import React from 'react';

const InscriptionReussie = () => {
    return (
        <div className="modal-dialog modal-confirm" style={styles.modal}>
            <div className="modal-content" style={styles.content}>
                <div className="modal-header" style={styles.header}>
                    <div className="icon-box" style={styles.iconBox}>
                        <i className="material-icons" style={styles.icon}>&#xE876;</i>
                    </div>
                    <h4 className="modal-title" style={styles.title}>Inscription réussie !</h4>
                </div>
                <div className="modal-body" style={styles.body}>
                    <p className="text-center">
                        Votre compte a été créé avec succès.
                    </p>
                </div>
                <div className="modal-footer" style={styles.footer}>
                    <a href="/" style={styles.button}>Se connecter</a>
                    <a href="/dashboard" style={styles.link}></a>
                </div>
            </div>
        </div>
    );
};

const styles = {
    modal: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
		width: '100%', // Largeur relative à l'écran

    },
    content: { 
        background: '#fff',
        borderRadius: '8px',
        padding: '20px',
        textAlign: 'center',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    },
    header: {
        borderBottom: '1px solid #eee',
        marginBottom: '15px',
    },
    iconBox: {
        display: 'inline-block',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        background: '#4caf50',
        lineHeight: '50px',
        textAlign: 'center',
        color: '#fff',
        fontSize: '24px',
    },
    icon: {
        fontSize: '36px',
    },
    title: {
        fontSize: '24px',
        margin: '15px 0',
        color: '#4caf50',
    },
    body: {
        fontSize: '16px',
        color: '#555',
    },
    footer: {
        marginTop: '20px',
    },
    button: {
        display: 'inline-block',
        backgroundColor: '#4caf50',
        color: '#fff',
        padding: '10px 20px',
        borderRadius: '5px',
        textDecoration: 'none',
        margin: '100px',
        fontWeight: 'bold',
    },
    link: {
        display: 'inline-block',
        color: '#4caf50',
        textDecoration: 'none',
        fontWeight: 'bold',
        margin: '0 10px',
    },
};

export default InscriptionReussie;
