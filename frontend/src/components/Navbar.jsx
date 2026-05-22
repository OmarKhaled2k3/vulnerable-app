import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/me', { credentials: 'include' });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchUser();
    
    // Listen for custom login/logout events to update the navbar without a full reload
    window.addEventListener('auth-change', fetchUser);
    return () => window.removeEventListener('auth-change', fetchUser);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:3000/api/logout', { method: 'POST', credentials: 'include' });
      window.dispatchEvent(new Event('auth-change'));
      navigate('/login');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav>
      <h2><Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>VulnApp</Link></h2>
      <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', borderRight: '1px solid var(--glass-border)', paddingRight: '1.5rem' }}>
          <span style={{ color: '#ef4444', fontWeight: 'bold' }}>VULNERABLE:</span>
          <Link to="/blog">Blog</Link>
          <Link to="/search">Search</Link>
        </div>
        <div style={{ display: 'flex', gap: '1rem', borderRight: '1px solid var(--glass-border)', paddingRight: '1.5rem' }}>
          <span style={{ color: '#22c55e', fontWeight: 'bold' }}>SECURE:</span>
          <Link to="/secure-blog">Blog</Link>
          <Link to="/secure-search">Search</Link>
        </div>
        {user ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: '20px' }}>
              <span style={{ color: '#fff', fontWeight: 'bold' }}>{user.username}</span>
              <span style={{ 
                background: user.role === 'admin' ? 'var(--danger)' : 'var(--primary)', 
                color: 'white', 
                fontSize: '0.75rem', 
                padding: '0.1rem 0.4rem', 
                borderRadius: '4px',
                textTransform: 'uppercase' 
              }}>
                {user.role}
              </span>
            </div>
            <button onClick={handleLogout} className="btn-secondary" style={{ padding: '0.4rem 1rem', width: 'auto' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
