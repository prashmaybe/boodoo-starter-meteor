import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import 'boodoo/css';
import { useDisclosure } from 'boodoo/react';

function App() {
  const [dark, setDark] = useState(false);
  const { isOpen, toggle } = useDisclosure();

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-boodoo-theme', next ? 'dark' : 'light');
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="navbar navbar-expand-lg border-bottom bg-body">
        <div className="container">
          <a className="navbar-brand fw-bold" href="/"><span>boodoo + meteor</span></a>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={toggleTheme}>
            <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </header>

      <main className="container py-5 flex-grow-1">
        <section className="text-center mb-5">
          <span className="badge bg-primary mb-2">Meteor + React + TypeScript</span>
          <h1 className="display-5 fw-bold mb-3">Boodoo Meteor Starter</h1>
          <p className="lead text-muted mb-4">
            Full-stack Meteor application styled with Boodoo CSS and React hooks.
          </p>
          <div className="d-flex justify-content-center gap-2">
            <button type="button" className="btn btn-primary" onClick={toggle}>
              <span>{isOpen ? 'Hide' : 'Show'} Details</span>
            </button>
            <a href="https://boodooframework.com/" className="btn btn-outline-secondary"><span>Read Docs</span></a>
          </div>
        </section>

        {isOpen && (
          <section className="card mb-4">
            <div className="card-body">
              <h2 className="h5 card-title">Full-Stack Ready</h2>
              <p className="card-text text-muted mb-0">
                Includes Boodoo CSS, <code>useDisclosure</code> from <code>boodoo/react</code>, and Meteor client/server entrypoints.
              </p>
            </div>
          </section>
        )}
      </main>

      <footer className="border-top py-4">
        <div className="container text-center">
          <p className="text-muted mb-0">Built with Boodoo Framework</p>
        </div>
      </footer>
    </div>
  );
}

const container = document.getElementById('react-target');
if (container) {
  createRoot(container).render(<App />);
}
