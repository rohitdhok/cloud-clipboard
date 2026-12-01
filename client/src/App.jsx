import { useState } from 'react';
import './App.css';

// Override this with VITE_API_URL in client/.env if your backend URL changes.
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function readResponse(response) {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || `Request failed (${response.status})`);
  }

  return payload;
}

function App() {
  const [text, setText] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [retrievedText, setRetrievedText] = useState('');
  const [message, setMessage] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [isRetrieving, setIsRetrieving] = useState(false);

  async function copy(value, successMessage) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(successMessage);
    } catch {
      setMessage('Clipboard access is unavailable in this browser.');
    }
  }

  async function shareText(event) {
    event.preventDefault();

    if (!text.trim()) {
      setMessage('Enter some text before sharing.');
      return;
    }

    setIsCreating(true);
    setMessage('');
    setRetrievedText('');

    try {
      const response = await fetch(`${API_BASE}/clipboard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const payload = await readResponse(response);
      setGeneratedCode(payload.code);
      setMessage('Share created successfully. Your access code is ready.');
    } catch (error) {
      setGeneratedCode('');
      setMessage(error.message || 'Could not create the share. Check your connection.');
    } finally {
      setIsCreating(false);
    }
  }

  async function retrieveText(event) {
    event.preventDefault();

    const code = accessCode.trim().toUpperCase();

    if (!code) {
      setRetrievedText('');
      setMessage('Enter an access code.');
      return;
    }

    setIsRetrieving(true);
    setMessage('');
    setRetrievedText('');

    try {
      const response = await fetch(
        `${API_BASE}/clipboard/${encodeURIComponent(code)}`,
      );
      const payload = await readResponse(response);

      setRetrievedText(payload.text || '');
      setMessage('Text retrieved successfully.');
    } catch (error) {
      setRetrievedText('');
      setMessage(error.message || 'Could not retrieve this clipboard.');
    } finally {
      setIsRetrieving(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Cloud Clipboard home">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M8 7.5h8.5A2.5 2.5 0 0 1 19 10v8a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18V10a2.5 2.5 0 0 1 2.5-2.5Z" />
              <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
              <path d="M8.5 12h7M8.5 15.5h5" />
            </svg>
          </span>
          <span>Cloud Clipboard</span>
        </a>
        <span className="topbar-label">A simple way to move text between devices</span>
      </header>

      <main className="main-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">TEMPORARY TEXT SHARING</p>
            <h1>Share a snippet. Pick it up anywhere.</h1>
            <p className="subtitle">
              Create a short access code on one device, then use it to retrieve
              your text on another.
            </p>
          </div>
          <div className="expiry-chip">
            <span className="expiry-dot" />
            Shares expire after 10 minutes
          </div>
        </div>

        <div className="workspace">
          <section className="panel" aria-labelledby="share-title">
            <div className="panel-heading">
              <div className="step-badge">1</div>
              <div>
                <h2 id="share-title">Share text</h2>
                <p>Enter the text you want to access elsewhere.</p>
              </div>
            </div>

            <form onSubmit={shareText}>
              <label className="sr-only" htmlFor="clipboard-text">Text to share</label>
              <textarea
                id="clipboard-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Paste or type your text here..."
                maxLength={5000}
                rows={7}
              />
              <div className="form-bottom">
                <span className="character-count">
                  {text.length.toLocaleString()} / 5,000 characters
                </span>
                <button
                  className="button button-primary"
                  type="submit"
                  disabled={isCreating}
                >
                  {isCreating ? 'Creating...' : 'Generate access code'}
                  {!isCreating && <span aria-hidden="true"> →</span>}
                </button>
              </div>
            </form>

            {generatedCode && (
              <div className="generated-code">
                <div>
                  <span className="small-label">YOUR ACCESS CODE</span>
                  <strong>{generatedCode}</strong>
                </div>
                <div className="inline-actions">
                  <button
                    className="button button-outline"
                    type="button"
                    onClick={() => copy(generatedCode, 'Access code copied.')}
                  >
                    Copy code
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className="panel retrieve-panel" aria-labelledby="retrieve-title">
            <div className="panel-heading">
              <div className="step-badge">2</div>
              <div>
                <h2 id="retrieve-title">Retrieve text</h2>
                <p>Already have a code? Enter it below.</p>
              </div>
            </div>
            <form className="retrieve-form" onSubmit={retrieveText}>
              <label className="sr-only" htmlFor="retrieve-code">Access code</label>
              <input
                id="retrieve-code"
                value={accessCode}
                onChange={(event) => setAccessCode(event.target.value.toUpperCase())}
                placeholder="Enter 6-character code"
                maxLength={6}
                autoComplete="off"
              />
              <button
                className="button button-outline"
                type="submit"
                disabled={isRetrieving}
              >
                {isRetrieving ? 'Retrieving...' : 'Retrieve text'}
              </button>
            </form>

            {retrievedText && (
              <div className="retrieved-box">
                <div className="retrieved-header">
                  <span className="small-label">RETRIEVED TEXT</span>
                  <button
                    className="button button-link"
                    type="button"
                    onClick={() => copy(retrievedText, 'Text copied.')}
                  >
                    Copy text
                  </button>
                </div>
                <pre>{retrievedText}</pre>
              </div>
            )}
          </section>
        </div>

        {message && <div className="status-message" role="status">{message}</div>}
        <p className="prototype-note">Connected to the Cloud Clipboard backend · Shares expire after 10 minutes.</p>
      </main>

      <footer className="footer">
        <span>Cloud Clipboard</span>
        <span>Keep it simple. Keep it temporary.</span>
      </footer>
    </div>
  );
}

export default App;
