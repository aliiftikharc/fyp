import React from 'react';

function About() {
  return (
    <div className="page container center-text about-page">
      <section className="hero hero-centered">
        <h1>About Us</h1>
        <p className="muted hero-sub">
          We bridge the gap between raw data and actionable intelligence so business
          teams can make confident decisions—without writing SQL or waiting on reports.
        </p>
      </section>

      <div className="grid grid-center">
        <div className="card hover center-text" style={{maxWidth: '360px'}}>
          <h3>Our Mission</h3>
          <p>Make data‑driven decisions instant, trustworthy, and accessible to everyone.</p>
        </div>
        <div className="card hover center-text" style={{maxWidth: '360px'}}>
          <h3>What We Do</h3>
          <p>Translate natural‑language questions into insights, forecasts, and visuals grounded in your data.</p>
        </div>
        <div className="card hover center-text" style={{maxWidth: '360px'}}>
          <h3>How We Work</h3>
          <p>Combine RAG, automated SQL, and role‑aware access to deliver accurate and explainable answers.</p>
        </div>
      </div>

      <div className="cards center" style={{marginTop: '24px'}}>
        <div className="card center-text">
          <h3>50% faster analysis</h3>
          <p className="muted">Reduce time‑to‑insight by automating query and retrieval.</p>
        </div>
        <div className="card center-text">
          <h3>Single source of truth</h3>
          <p className="muted">Answers are grounded in your governed data and documents.</p>
        </div>
        <div className="card center-text">
          <h3>Explainable results</h3>
          <p className="muted">Citations, SQL previews, and metadata for every insight.</p>
        </div>
      </div>

      <div className="grid grid-center" style={{marginTop: '24px'}}>
        <div className="feature card hover center-text">
          <h3>Values: Trust</h3>
          <p>Security, governance, and transparency are built‑in—not add‑ons.</p>
        </div>
        <div className="feature card hover center-text">
          <h3>Values: Speed</h3>
          <p>From prompt to decision in seconds, not days.</p>
        </div>
        <div className="feature card hover center-text">
          <h3>Values: Clarity</h3>
          <p>Clear visuals and narratives that everyone understands.</p>
        </div>
      </div>

      <div className="card hover" style={{maxWidth: '900px', margin: '24px auto'}}>
        <h3>Our Approach</h3>
        <p className="muted">
          We connect to your structured databases and unstructured knowledge bases, retrieve the most
          relevant context with RAG, generate optimized SQL when needed, and present results with
          citations and charts. Role‑based access ensures the right people see the right data.
        </p>
      </div>
    </div>
  );
}

export default About;


