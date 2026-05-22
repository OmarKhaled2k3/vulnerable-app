import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Search from './components/Search';
import Navbar from './components/Navbar';
import Blog from './components/Blog';
import PostDetail from './components/PostDetail';
import SecureSearch from './components/SecureSearch';
import SecureBlog from './components/SecureBlog';
import SecurePostDetail from './components/SecurePostDetail';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/search" element={<Search />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<PostDetail />} />
          
          {/* Secure Routes */}
          <Route path="/secure-search" element={<SecureSearch />} />
          <Route path="/secure-blog" element={<SecureBlog />} />
          <Route path="/secure-blog/:id" element={<SecurePostDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
