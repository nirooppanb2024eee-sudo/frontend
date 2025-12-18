import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cartCount = 0, user = null, handleLogout = () => {} }) {
  return (
    <header className="container">
      <nav className="site-nav">
        <h1 className="nav-title">CollegeStore</h1>
        <div className="nav-links">
          <Link to="/store">Store</Link>
          <Link to="/cart">Cart 🛒 ({cartCount})</Link>
          {user ? (
            <>
              <span style={{ color: 'var(--accent)', marginLeft: 12, marginRight: 12 }}>Hi, {user.name}!</span>
              <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;