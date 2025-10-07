import React from 'react';
import '../styles/header.css';

const Header = () => {
  return (
    <div className="header">
      <div className="header-left">
        <a href="/" className="home-link">Home</a>
      </div>
      <div className="header-center">
        <input type="text" className="search-bar" placeholder="Search..." />
      </div>
      <div className="header-right">
        <a href="/login" className="login-link">Login</a>
      </div>
    </div>
  );
};

export default Header;
