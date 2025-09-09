import React from 'react';

const features = [
  { title: 'Plain‑English Questions', desc: 'Ask without SQL. The Co‑Pilot translates intent to queries.' },
  { title: 'RAG‑based Retrieval', desc: 'Cites sources from your databases and documents for trust.' },
  { title: 'Automated SQL', desc: 'Generates and executes SQL across connected data sources.' },
  { title: 'Visualizations', desc: 'Builds charts and dashboards for instant understanding.' },
  { title: 'Forecasting', desc: 'Predicts trends using statistical and ML models.' },
  { title: 'Access Control', desc: 'Respects roles and data permissions across teams.' },
];

function Features() {
  return (
    <div className="page container center-text features-page">
      <section className="hero hero-centered">
        <h1>Features</h1>
        <p className="muted hero-sub">Everything you need to go from data to decisions.</p>
      </section>

      <div className="grid grid-center">
        {features.map((f) => (
          <div className="feature card hover center-text" key={f.title}>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;


