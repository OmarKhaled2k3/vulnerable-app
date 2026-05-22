import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function SecurePostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPostAndComments = async () => {
    try {
      const [postRes, commentsRes] = await Promise.all([
        fetch(`http://localhost:3000/api/posts/${id}`),
        fetch(`http://localhost:3000/api/posts/${id}/comments`)
      ]);

      if (postRes.ok) {
        const postData = await postRes.json();
        setPost(postData.post);
      }
      
      if (commentsRes.ok) {
        const commentsData = await commentsRes.json();
        setComments(commentsData.comments);
      }
    } catch (err) {
      console.error("Failed to fetch data");
    } finally {
      setLoading(false);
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
    fetchPostAndComments();
    checkUser();
    window.addEventListener('auth-change', checkUser);
    return () => window.removeEventListener('auth-change', checkUser);
  }, [id]);

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await fetch(`http://localhost:3000/api/posts/${id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content: newComment })
      });
      
      if (response.ok) {
        setNewComment('');
        fetchPostAndComments();
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to post comment');
      }
    } catch (err) {
      setError('Connection error');
    }
  };

  if (loading) return <div className="center-flex"><p>Loading...</p></div>;
  if (!post) return <div className="center-flex"><p>Post not found.</p></div>;

  return (
    <div style={{ marginTop: '2rem' }}>
      <Link to="/secure-blog" style={{ color: 'var(--primary)', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Back to Secure Blog</Link>
      
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>{post.title}</h1>
        <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
          By <strong>{post.author}</strong> on {new Date(post.timestamp).toLocaleString()}
        </div>
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
          {post.content}
        </div>
      </div>

      <div className="glass-panel">
        <h3>Comments ({comments.length})</h3>

        {user ? (
          <form onSubmit={handlePostComment} style={{ margin: '1.5rem 0' }}>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="input-group">
              <textarea 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                rows="3"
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
              />
            </div>
            <button type="submit" style={{ width: 'auto' }}>Post Comment</button>
          </form>
        ) : (
          <div className="alert" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', margin: '1.5rem 0' }}>
            Please log in to post a comment.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
          {comments.map(comment => (
            <div key={comment.id} style={{ 
              background: 'rgba(15, 23, 42, 0.4)', 
              padding: '1.5rem', 
              borderRadius: '8px',
              border: '1px solid var(--glass-border)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{comment.username}</span>
                <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                  {new Date(comment.timestamp).toLocaleString()}
                </span>
              </div>
              
              {/* MITIGATED COMPONENT: Safe rendering */}
              {/* React safely encodes strings, neutralizing any script or HTML tags */}
              <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                {comment.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SecurePostDetail;
