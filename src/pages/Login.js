import React, { useState } from 'react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nom, setNom] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError('');
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        alert('Connexion reussie !');
        navigate('/');
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        alert('Compte cree avec succes !');
        navigate('/');
      }
    } catch (err) {
      if (err.code === 'auth/user-not-found') setError('Utilisateur introuvable');
      else if (err.code === 'auth/wrong-password') setError('Mot de passe incorrect');
      else if (err.code === 'auth/email-already-in-use') setError('Email deja utilise');
      else if (err.code === 'auth/weak-password') setError('Mot de passe trop court (6 caracteres minimum)');
      else setError('Une erreur est survenue');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>{isLogin ? 'Connexion' : 'Inscription'}</h1>

        <div className="login-tabs">
          <button
            className={isLogin ? 'tab active' : 'tab'}
            onClick={() => setIsLogin(true)}
          >
            Connexion
          </button>
          <button
            className={!isLogin ? 'tab active' : 'tab'}
            onClick={() => setIsLogin(false)}
          >
            Inscription
          </button>
        </div>

        {error && <p className="error-msg">{error}</p>}

        <div className="login-form">
          {!isLogin && (
            <input
              type="text"
              placeholder="Votre nom complet"
              className="input-field"
              value={nom}
              onChange={e => setNom(e.target.value)}
            />
          )}
          <input
            type="email"
            placeholder="Votre email"
            className="input-field"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Votre mot de passe"
            className="input-field"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button className="btn-submit" onClick={handleSubmit}>
            {isLogin ? 'Se connecter' : "S'inscrire"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
