import React from 'react';
import { FaSignOutAlt, FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="home-wrapper">
      <header className="home-header">
        <div className="user-info">
          <FaUser className="user-icon" />
          <span>{user?.username || 'Guest'}</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt className="logout-icon" />
          Logout
        </button>
      </header>

      <main className="home-content">
        <h1>Welcome to Our Platform</h1>
        <p className="welcome-message">
          {user 
            ? `Hello ${user.username}, you're now logged in!`
            : 'Please login to access all features'
          }
        </p>
      </main>
    </div>
  );
}

export default Home;