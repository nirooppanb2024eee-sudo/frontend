import React from 'react';

function Home({ products, addToCart }) {
  return (
    <main className="container">
      <h2>🛍️ Available Products</h2>
      <div className="product-grid">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <h3 className="product-title">{product.name}</h3>
            <p className="product-price">${product.price}</p>
            <button 
              onClick={() => addToCart(product)}
              className="btn btn-primary">
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Home;