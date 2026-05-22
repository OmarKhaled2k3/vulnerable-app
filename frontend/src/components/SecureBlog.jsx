import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function SecureBlog() {
  const [posts, setPosts] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  const fetchPosts = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/posts');
      if (response.ok) {
        const data = await response.json();
        setPosts(data.posts);
      }
    } catch (err) {
      console.error("Failed to fetch posts");
    }
  };

  const checkUser = async () => {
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
    fetchPosts();
    checkUser();
    window.addEventListener('auth-change', checkUser);
    return () => window.removeEventListener('auth-change', checkUser);
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    try {
      const response = await fetch('http://localhost:3000/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ title: newTitle, content: newContent })
      });
      
      if (response.ok) {
        setNewTitle('');
        setNewContent('');
        fetchPosts();
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to create post');
      }
    } catch (err) {
      setError('Connection error');
    }
  };

  return (
    <div className="glass-panel" style={{ marginTop: '2rem' }}>
      <h2 style={{ color: 'var(--primary)' }}>Secure Blog</h2>
      <p style={{ marginBottom: '1.5rem', color: '#86efac' }}>🔒 Protected against Stored XSS</p>

      {user ? (
        <div style={{ marginBottom: '3rem', padding: '1.5rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
          <h3 style={{ marginBottom: '1rem' }}>Create a New Post</h3>
          <form onSubmit={handleCreatePost}>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="input-group">
              <input 
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Post Title..."
                required
              />
            </div>
            <div className="input-group">
              <textarea 
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Write your post content..."
                rows="4"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  backgroundColor: 'var(--input-bg)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  color: 'var(--text-color)',
                  fontFamily: 'inherit',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'vertical'
                }}
                required
              />
            </div>
            <button type="submit" style={{ width: 'auto' }}>Publish Post</button>
          </form>
        </div>
      ) : (
        <div className="alert" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
          Please log in to create a post.
        </div>
      )}

      <h3>Recent Posts</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        {posts.length === 0 ? (
          <p>No posts yet.</p>
        ) : (
          posts.map(post => (
            <Link to={`/secure-blog/${post.id}`} key={post.id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ 
                background: 'rgba(15, 23, 42, 0.4)', 
                padding: '1.5rem', 
                borderRadius: '8px',
                border: '1px solid var(--glass-border)',
                transition: 'transform 0.2s, background 0.2s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'rgba(30, 41, 59, 0.6)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(15, 23, 42, 0.4)'; }}
              >
                <h4 style={{ fontSize: '1.25rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{post.title}</h4>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: '#94a3b8' }}>
                  <span>By <strong>{post.author}</strong></span>
                  <span>{new Date(post.timestamp).toLocaleString()}</span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default SecureBlog;
