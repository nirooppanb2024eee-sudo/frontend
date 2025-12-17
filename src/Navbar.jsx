import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', background: '#f9f9f9', color: '#213547' }}>
      <h1 style={{ margin: 0 }}>CollegeStore</h1>
      <div>
        <Link to="/" style={{ color: '#213547', marginRight: '20px', textDecoration: 'none' }}>Home</Link>
        <Link to="/cart" style={{ color: '#213547', textDecoration: 'none' }}>
          Cart 🛒 ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;