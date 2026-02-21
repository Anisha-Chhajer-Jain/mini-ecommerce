import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1>About ShopEasy</h1>
        
        <section className="about-section">
          <h2>Welcome to ShopEasy!</h2>
          <p>
            ShopEasy is your premier destination for online shopping, offering a wide range of 
            high-quality products at competitive prices. Our mission is to provide a seamless 
            and enjoyable shopping experience for customers worldwide.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Products</h2>
          <p>
            We offer an extensive collection of products across various categories including:
          </p>
          <ul className="category-list">
            <li>Electronics - Latest gadgets and devices</li>
            <li>Jewelry - Elegant accessories for every occasion</li>
            <li>Men's Clothing - Fashionable apparel for men</li>
            <li>Women's Clothing - Trendy outfits for women</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>About FakeStore API</h2>
          <p>
            This application uses the FakeStore API, a free online REST API that provides 
            fake e-commerce data for testing and prototyping. The API offers:
          </p>
          <ul className="api-features">
            <li>Realistic product data with images, prices, and descriptions</li>
            <li>Categorized products for easy filtering</li>
            <li>RESTful endpoints for CRUD operations</li>
            <li>Perfect for building and testing e-commerce applications</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Features of Our App</h2>
          <ul className="app-features">
            <li>Browse products with category filtering</li>
            <li>Add items to your shopping cart</li>
            <li>Manage cart quantities and remove items</li>
            <li>Persistent cart storage using localStorage</li>
            <li>Real-time cart total calculation</li>
            <li>Responsive design for all devices</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;