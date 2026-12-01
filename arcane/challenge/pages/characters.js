import Head from 'next/head';
import Link from 'next/link';

export default function Characters() {
  const characters = [
    {
      name: "Jinx",
      alias: "Powder",
      affiliation: "Zaun",
      description: "A manic and unpredictable criminal with a love for explosives and chaos."
    },
    {
      name: "Vi",
      alias: "Violet",
      affiliation: "Piltover/Zaun",
      description: "A former criminal turned Enforcer with a strong sense of justice and unmatched fighting skills."
    },
    {
      name: "Jayce",
      alias: "The Defender of Tomorrow",
      affiliation: "Piltover",
      description: "A brilliant inventor and the creator of Hextech, torn between progress and safety."
    },
    {
      name: "Caitlyn",
      alias: "The Sheriff of Piltover",
      affiliation: "Piltover",
      description: "An elite Enforcer from a wealthy family, known for her exceptional marksmanship."
    },
    {
      name: "Viktor",
      alias: "The Machine Herald",
      affiliation: "Piltover/Zaun",
      description: "A brilliant scientist with a degenerative condition, seeking to transcend humanity's limitations."
    },
    {
      name: "Silco",
      alias: "None",
      affiliation: "Zaun",
      description: "A power-hungry criminal mastermind fighting for Zaun's independence from Piltover."
    }
  ];

  return (
    <div className="arcane-container">
      <Head>
        <title>Arcane | Characters</title>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@300;400;700&display=swap" rel="stylesheet" />
      </Head>
      
      <div className="content-card">
        <h1>Characters of <span className="highlight">Arcane</span></h1>
        <p className="subtitle">Meet the key players in the conflict between Piltover and Zaun</p>
        
        <div className="character-grid">
          {characters.map((char, index) => (
            <div key={index} className={`character-card ${char.affiliation.toLowerCase()}`}>
              <h2>{char.name}</h2>
              {char.alias !== "None" && <h3 className="alias">{char.alias}</h3>}
              <div className="affiliation">{char.affiliation}</div>
              <p className="char-description">{char.description}</p>
            </div>
          ))}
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
          max-width: 1200px;
          padding: 3rem;
          background: rgba(30, 26, 43, 0.8);
          border: 1px solid var(--light-blue);
          border-radius: 8px;
          box-shadow: 0 0 20px rgba(100, 160, 255, 0.3);
        }
        
        h1 {
          font-family: 'Cinzel', serif;
          font-size: 3rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
          text-shadow: 0 0 10px rgba(100, 160, 255, 0.5);
        }
        
        .highlight {
          color: var(--light-blue);
        }
        
        .subtitle {
          font-size: 1.2rem;
          margin-bottom: 3rem;
          font-weight: 300;
          color: #ccc;
        }
        
        .character-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        .character-card {
          padding: 1.5rem;
          border-radius: 8px;
          text-align: left;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .character-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }
        
        .character-card.piltover {
          background: linear-gradient(135deg, rgba(30, 26, 43, 0.9), rgba(30, 26, 43, 0.7));
          border-left: 4px solid var(--piltover-gold);
          box-shadow: 0 0 10px rgba(212, 175, 55, 0.2);
        }
        
        .character-card.zaun {
          background: linear-gradient(135deg, rgba(30, 26, 43, 0.9), rgba(30, 26, 43, 0.7));
          border-left: 4px solid var(--zaun-green);
          box-shadow: 0 0 10px rgba(0, 168, 107, 0.2);
        }
        
        .character-card.piltover\/zaun {
          background: linear-gradient(135deg, rgba(30, 26, 43, 0.9), rgba(30, 26, 43, 0.7));
          border-left: 4px solid var(--light-blue);
          box-shadow: 0 0 10px rgba(100, 160, 255, 0.2);
        }
        
        .character-card h2 {
          font-family: 'Cinzel', serif;
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
        }
        
        .character-card .alias {
          font-size: 1rem;
          font-style: italic;
          color: #ccc;
          margin-bottom: 1rem;
        }
        
        .character-card .affiliation {
          display: inline-block;
          padding: 0.3rem 0.8rem;
          font-size: 0.8rem;
          border-radius: 20px;
          margin-bottom: 1rem;
        }
        
        .character-card.piltover .affiliation {
          background-color: rgba(212, 175, 55, 0.2);
          color: var(--piltover-gold);
        }
        
        .character-card.zaun .affiliation {
          background-color: rgba(0, 168, 107, 0.2);
          color: var(--zaun-green);
        }
        
        .character-card.piltover\/zaun .affiliation {
          background: linear-gradient(90deg, rgba(212, 175, 55, 0.2), rgba(0, 168, 107, 0.2));
          color: var(--light-blue);
        }
        
        .char-description {
          font-size: 0.95rem;
          line-height: 1.5;
          color: #ddd;
        }
        
        .nav-button {
          display: inline-block;
          padding: 0.8rem 1.5rem;
          background: transparent;
          border: 2px solid var(--light-blue);
          color: var(--light-blue);
          font-family: 'Cinzel', serif;
          font-size: 1rem;
          text-decoration: none;
          border-radius: 4px;
          transition: all 0.3s ease;
          margin-top: 1rem;
        }
        
        .nav-button:hover {
          background-color: var(--light-blue);
          color: var(--dark-purple);
          box-shadow: 0 0 15px rgba(100, 160, 255, 0.5);
          transform: translateY(-3px);
        }
      `}</style>
    </div>
  );
}