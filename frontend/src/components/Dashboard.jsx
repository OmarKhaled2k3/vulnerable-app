import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/me', {
          credentials: 'include'
        });
        
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          navigate('/login');
        }
      } catch (err) {
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUser();
  }, [navigate]);

  if (loading) {
    return <div className="center-flex"><p>Loading...</p></div>;
  }

  return (
    <div className="center-flex">
      <div className="glass-panel" style={{ width: '100%', maxWidth: '600px' }}>
        <h2>Welcome, {user?.username}!</h2>
        <div style={{ margin: '2rem 0' }}>
          <p><strong>Your Role:</strong> 
            <span style={{ 
              marginLeft: '1rem',
              background: user?.role === 'admin' ? 'var(--danger)' : 'var(--primary)',
              padding: '0.25rem 0.75rem',
              borderRadius: '4px',
              fontWeight: 'bold',
              textTransform: 'uppercase'
            }}>
              {user?.role}
            </span>
          </p>
        </div>
        
        {user?.role === 'admin' && (
          <div style={{ padding: '1.5rem', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px' }}>
            <h3 style={{ color: '#fca5a5' }}>Admin Controls</h3>
            <p style={{ marginBottom: '1rem', fontSize: '0.875rem' }}>As an admin, you have full access to the system.</p>
            <button className="btn-secondary" onClick={() => alert('This would open admin settings.')}>
              Access Admin Panel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
