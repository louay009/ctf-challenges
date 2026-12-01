import Link from 'next/link';
import Head from 'next/head';

export default function Protected() {
  return (
    <div className="arcane-container">
      <Head>
        <title>Arcane | Restricted Access</title>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@300;400;700&display=swap" rel="stylesheet" />
      </Head>
      
      <div className="content-card">
        <h1>Restricted <span className="highlight">Hextech</span> Access</h1>
        <p className="subtitle">You've gained access to exclusive Hextech information</p>
        
        <div className="flag-container">
          <h3 className="flag-text">{"flag{M4_M31LL3URE_3NNEMIE_35T_NEXT!!}"}</h3>
        </div>
        
        <Link href="/" className="nav-button">
          Return to Home
        </Link>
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
        
        .content-card {
          text-align: center;
          max-width: 800px;
          padding: 3rem;
          background: rgba(30, 26, 43, 0.8);
          border: 1px solid var(--zaun-green);
          border-radius: 8px;
          box-shadow: 0 0 20px rgba(0, 168, 107, 0.3);
        }
        
        h1 {
          font-family: 'Cinzel', serif;
          font-size: 3rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
          text-shadow: 0 0 10px rgba(0, 168, 107, 0.5);
        }
        
        .highlight {
          color: var(--zaun-green);
        }
        
        .subtitle {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          font-weight: 300;
          color: #ccc;
        }
        
        .flag-container {
          margin: 2rem 0;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 6px;
          border-left: 4px solid var(--zaun-green);
        }
        
        .flag-text {
          font-family: 'Courier New', monospace;
          color: var(--zaun-green);
          font-weight: bold;
          font-size: 1.2rem;
          letter-spacing: 1px;
        }
        
        .nav-button {
          display: inline-block;
          padding: 0.8rem 1.5rem;
          background: transparent;
          border: 2px solid var(--zaun-green);
          color: var(--zaun-green);
          font-family: 'Cinzel', serif;
          font-size: 1rem;
          text-decoration: none;
          border-radius: 4px;
          transition: all 0.3s ease;
          margin-top: 1rem;
        }
        
        .nav-button:hover {
          background-color: var(--zaun-green);
          color: var(--dark-purple);
          box-shadow: 0 0 15px rgba(0, 168, 107, 0.5);
          transform: translateY(-3px);
        }
      `}</style>
    </div>
  );
}