import React from 'react';

function Dashboard() {
  return (
    <div className="page container center-text dashboard-page">
      <section className="hero hero-centered">
        <h1>Turn data into decisions</h1>
        <p className="muted hero-sub">
          Ask questions in plain English. Get insights, forecasts, and visuals instantly.
        </p>
        <div className="actions">
          <button className="btn primary">Ask a question</button>
          <button className="btn subtle">Connect data</button>
        </div>
      </section>

      <div className="cards center">
        <div className="card hover center-text">
          <h3>Natural Language Q&A</h3>
          <p>Query databases and documents through conversational prompts.</p>
        </div>
        <div className="card hover center-text">
          <h3>RAG Retrieval</h3>
          <p>Ground responses in your private knowledge sources for accuracy.</p>
        </div>
        <div className="card hover center-text">
          <h3>Forecasts & Visuals</h3>
          <p>Generate charts and predictions to support decisions in real‑time.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;


