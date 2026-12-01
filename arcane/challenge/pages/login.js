import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    if (res.ok) {
      router.push('/protected');
    } else {
      setError('Access denied: Invalid credentials');
    }
  };

  return (
    <div className="arcane-container">
      <Head>
        <title>Arcane | Council Access</title>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@300;400;700&display=swap" rel="stylesheet" />
      </Head>
      
      <div className="login-card">
        <h1>Council <span className="highlight">Access</span></h1>
        <p className="subtitle">Enter your credentials to access restricted information</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>
          
          <button type="submit" className="login-button">
            Authenticate
          </button>
          
          {error && <p className="error-message">{error}</p>}
        </form>
        
        <div className="nav-links">
          <Link href="/" className="back-link">
            Return to Home
          </Link>
        </div>
      </div>
      
      <style jsx global>{`
        :root {
          --piltover-gold: #d4af37;
          --zaun-green: #00a86b;
          --dark-purple: #1e1a2b;
          --light-blue: #64a0ff;
        }
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        body {
          font-family: 'Montserrat', sans-serif;
          background-color: var(--dark-purple);
          color: white;
          background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/arcane-bg.jpg');
          background-size: cover;
          background-position: center;
          min-height: 100vh;
        }
        
        .arcane-container {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
        }
        
        .login-card {
          text-align: center;
          max-width: 500px;
          padding: 3rem;
          background: rgba(30, 26, 43, 0.8);
          border: 1px solid var(--piltover-gold);
          border-radius: 8px;
          box-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
        }
        
        h1 {
          font-family: 'Cinzel', serif;
          font-size: 2.5rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
          text-shadow: 0 0 10px rgba(100, 160, 255, 0.5);
        }
        
        .highlight {
          color: var(--piltover-gold);
        }
        
        .subtitle {
          font-size: 1rem;
          margin-bottom: 2rem;
          font-weight: 300;
          color: #ccc;
        }
        
        .login-form {
          margin-top: 1rem;
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-input {
          width: 100%;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 4px;
          color: white;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        
        .form-input:focus {
          outline: none;
          border-color: var(--piltover-gold);
          box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
        }
        
        .form-input::placeholder {
          color: #aaa;
        }
        
        .login-button {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(135deg, var(--piltover-gold), #b08b17);
          border: none;
          border-radius: 4px;
          color: var(--dark-purple);
          font-family: 'Cinzel', serif;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .login-button:hover {
          background: linear-gradient(135deg, #e6c244, var(--piltover-gold));
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.5);
          transform: translateY(-2px);
        }
        
        .error-message {
          color: #ff5252;
          margin-top: 1rem;
          font-size: 0.9rem;
        }
        
        .nav-links {
          margin-top: 2rem;
        }
        
        .back-link {
          color: #ccc;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }
        
        .back-link:hover {
          color: var(--piltover-gold);
        }
      `}</style>
    </div>
  );
}