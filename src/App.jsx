import axios from 'axios';
import React, { useEffect, useState } from 'react';






const App = () => {


  const [dogslist,setDogslist]=useState([]);


  const fetchDogApi = async() => {
    const res = await axios.get("https://api.thecatapi.com/v1/images/search?limit=10")
    console.log(res.data);
    setDogslist(res.data);
    
  } 

  useEffect(()=>{
   fetchDogApi();
  },[])

  return (
    <div style={styles.page}>
      {/* Header Section */}
      <header style={styles.header}>
        <h1 style={styles.logo}>🐶 Dog Paradise</h1>
        <nav>
          <a href="#about" style={styles.navLink}>About</a>
          <a href="#services" style={styles.navLink}>Services</a>
          <a href="#contact" style={styles.navLink}>Contact</a>
        </nav>
      </header>

      <main>
        {/* Hero Section with Dog Images */}
        <section style={styles.heroSection}>
          <div style={styles.heroContent}>
            <h2 style={styles.heroTitle}>Find Your Furry Best Friend</h2>
            <p style={styles.heroSubtitle}>Explore our gallery of adorable dogs waiting for a home.</p>
          </div>
          {/* This is the modern image grid.
            We use the .map() function to iterate over our 'dogImages' array.
            For each 'image' object in the array, we return an <img> element.
            The 'key' prop is essential for React to efficiently update the list.
          */}
          <div style={styles.imageGrid}>
            {dogslist.map((image, index) => (
              <div key={image.id} style={{ ...styles.gridItem, ...styles[`gridItem${index + 1}`] }}>
                 
                <img src={image.url} alt={image.alt} style={styles.image} />
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" style={styles.section}>
          <h3 style={styles.sectionTitle}>Welcome to Our World</h3>
          <p style={styles.sectionText}>
            At Dog Paradise, we believe every dog deserves a loving home. Our mission is to connect you with the perfect canine companion. We provide resources for adoption, training, and care to ensure a happy life for you and your new friend.
          </p>
        </section>

        {/* Services Section */}
        <section id="services" style={{...styles.section, backgroundColor: '#fdfdfd'}}>
          <h3 style={styles.sectionTitle}>What We Offer</h3>
          <div style={styles.servicesGrid}>
            <div style={styles.serviceCard}>
              <h4 style={styles.cardTitle}>🐾 Adoption Matching</h4>
              <p>We use a comprehensive matching system to find the perfect dog for your lifestyle.</p>
            </div>
            <div style={styles.serviceCard}>
              <h4 style={styles.cardTitle}>🎓 Training & Socialization</h4>
              <p>Access top-tier training resources and socialization classes for a well-behaved pup.</p>
            </div>
            <div style={styles.serviceCard}>
              <h4 style={styles.cardTitle}>❤️ Health & Wellness</h4>
              <p>Our partner veterinarians ensure every dog is healthy, vaccinated, and ready for their new home.</p>
            </div>
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section style={styles.ctaSection}>
            <h3 style={styles.ctaTitle}>Ready to Change a Life?</h3>
            <p style={styles.ctaText}>Your new best friend is just a click away.</p>
            <button style={styles.ctaButton}>View Available Dogs</button>
        </section>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>&copy; 2025 Dog Paradise. All Rights Reserved.</p>
        <p>Made with ❤️ for the love of dogs.</p>
      </footer>
    </div>
  );
};

// --- Styles ---
// Using CSS-in-JS for a self-contained component.
const styles = {
  page: {
    fontFamily: "'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
    color: '#333',
    lineHeight: 1.6,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 3rem',
    backgroundColor: '#fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  logo: {
    margin: 0,
    fontSize: '1.5rem',
    color: '#2c3e50',
  },
  navLink: {
    margin: '0 1rem',
    textDecoration: 'none',
    color: '#555',
    fontWeight: 'bold',
    fontSize: '0.9rem',
  },
  heroSection: {
    textAlign: 'center',
    padding: '4rem 1rem',
    backgroundColor: '#f4f7f6',
  },
  heroContent: {
    marginBottom: '3rem',
  },
  heroTitle: {
    fontSize: '3rem',
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    color: '#7f8c8d',
  },
  imageGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gridAutoRows: '250px',
    gridAutoFlow: 'dense',
    gap: '1rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  gridItem: {
    overflow: 'hidden',
    borderRadius: '12px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
  },
  // Spanning items for a more dynamic "masonry" look
  gridItem1: { gridColumn: 'span 2', gridRow: 'span 2' },
  gridItem5: { gridColumn: 'span 2' },
  gridItem8: { gridRow: 'span 2' },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  section: {
    padding: '4rem 2rem',
    textAlign: 'center',
    maxWidth: '900px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  sectionText: {
    color: '#555',
    fontSize: '1.1rem',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
  },
  serviceCard: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
  cardTitle: {
    fontSize: '1.3rem',
    color: '#34495e',
    margin: '0 0 0.5rem 0',
  },
  ctaSection: {
    backgroundColor: '#34495e',
    color: '#fff',
    padding: '4rem 2rem',
    textAlign: 'center',
  },
  ctaTitle: {
    fontSize: '2.5rem',
    margin: '0 0 0.5rem 0',
  },
  ctaText: {
    fontSize: '1.1rem',
    marginBottom: '2rem',
  },
  ctaButton: {
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    padding: '1rem 2.5rem',
    borderRadius: '50px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },

  footer: {
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: '#2c3e50',
    color: '#ecf0f1',
  }
};

export default App;