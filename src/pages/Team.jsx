import React from 'react';

const members = [
  { name: 'Anum Imran', role: 'Product Lead', bio: 'Turning business questions into product outcomes.' },
  { name: 'Ali Iftikhar Chaudhry', role: 'ML Engineer', bio: 'Building reliable NLP and RAG pipelines.' },
  { name: 'Zain Masood', role: 'Data Engineer', bio: 'Connecting structured and unstructured data at scale.' },
];

function Team() {
  return (
    <div className="page container center-text team-page">
      <section className="hero hero-centered">
        <h1>Our Team</h1>
        <p className="muted hero-sub">We’re builders, analysts, and designers focused on making data useful.</p>
      </section>
      <div className="team grid-center">
        {members.map((m) => (
          <div className="member card hover center-text" key={m.name}>
            <div className="avatar">{m.name.charAt(0)}</div>
            <h3>{m.name}</h3>
            <p className="role">{m.role}</p>
            <p className="bio">{m.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;


