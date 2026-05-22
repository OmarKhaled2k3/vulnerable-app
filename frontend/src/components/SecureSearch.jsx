import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

function SecureSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [initialQuery]);

  const performSearch = async (searchQuery) => {
    try {
      const response = await fetch(`http://localhost:3000/api/secure/search?q=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      
      if (response.ok) {
        setResults(data.results || []);
        setError('');
      } else {
        setError(data.error || 'An error occurred during search.');
        setResults([]);
      }
    } catch (err) {
      setError('Failed to connect to the server.');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ q: query });
  };

  return (
    <div className="glass-panel" style={{ marginTop: '2rem' }}>
      <h2 style={{ color: 'var(--primary)' }}>Secure Search</h2>
      <p style={{ marginBottom: '1.5rem', color: '#86efac' }}>🔒 Protected against SQL Injection and Reflected XSS</p>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <input 
          type="text" 
          placeholder="Search by username..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" style={{ width: 'auto' }}>Secure Search</button>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {/* MITIGATED COMPONENT: Safe rendering mitigates Reflected XSS */}
      {initialQuery && !error && (
        <div style={{ marginBottom: '1rem' }}>
          <p>
            Search results for: <span style={{ fontWeight: 'bold' }}>{initialQuery}</span>
          </p>
        </div>
      )}

      {results.length > 0 ? (
        <ul className="item-list">
          {results.map((user, idx) => (
            <li key={idx}>
              <span><strong>{user.username}</strong></span>
              <span style={{ 
                background: user.role === 'admin' ? 'var(--danger)' : 'var(--glass-border)',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                fontSize: '0.75rem',
                textTransform: 'uppercase'
              }}>
                {user.role}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        initialQuery && !error && <p>No users found.</p>
      )}
    </div>
  );
}

export default SecureSearch;
