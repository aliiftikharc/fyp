import React, { useEffect, useState } from 'react';

function Home() {
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(false), 3000); // 3s animation
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-page center-text">
      <div className="container hero-wrapper">
        <span className="orb blue" style={{width: '800px', height: '800px', top: '-300px', left: '-300px'}} />
        <span className="orb indigo" style={{width: '750px', height: '750px', bottom: '-300px', right: '-250px', animationDelay: '300ms'}} />
        <span className="orb cyan" style={{width: '700px', height: '700px', top: '20%', left: '-250px', animationDelay: '600ms'}} />
        <span className="orb blue" style={{width: '650px', height: '650px', top: '5%', right: '-200px', animationDelay: '900ms'}} />
        <span className="orb indigo" style={{width: '600px', height: '600px', bottom: '10%', left: '85%', animationDelay: '1200ms'}} />
        <span className="orb cyan" style={{width: '550px', height: '550px', top: '60%', right: '85%', animationDelay: '1500ms'}} />
        <section
          className="hero hero-centered home-hero"
          style={animate ? { animation: 'heroFloat 3s ease-in-out' } : { animation: 'none' }}
        >
          <div className="wordmark-bg" aria-hidden style={{marginTop: '100px'}}>CO-PILOT</div>
          <h1 className="display" style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: '-100px'}}>
            AI Business Operations Co-Pilot
          </h1>
          <p className="muted hero-sub">
            Ask in plain English. Get trusted insights, forecasts, and visuals — instantly.
          </p>
          <div className="actions">
            <a className="btn primary" href="/dashboard">Open Dashboard</a>
            <a className="btn subtle" href="/features">Explore Features</a>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;


