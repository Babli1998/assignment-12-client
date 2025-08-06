
import React from 'react';

const AboutNav = () => {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>About Us</h1>
        <p style={styles.subtitle}>Explore the beauty of Bangladesh with The Tourist Guide</p>
      </div>

      <div style={styles.content}>
        <p style={styles.text}>
          <strong>The Tourist Guide</strong> is your trusted travel companion for discovering the wonders of Bangladesh. Whether
          you are planning a relaxing family vacation or a solo adventure, our platform provides everything you need — from
          detailed destination info to cultural insights.
        </p>
        <p style={styles.text}>
          We aim to make your journey smooth, enjoyable, and rich with memories. Discover historical landmarks, natural
          attractions, local food, and hidden gems — all in one place.
        </p>
        <p style={styles.text}>
          Let us help you uncover the beauty and diversity of Bangladesh — one destination at a time.
        </p>
        <blockquote style={styles.quote}>
          "Travel far, discover deep, and cherish every moment."
        </blockquote>
      </div>
    </div>
  );
};

const styles = {
  page: {
    padding: '60px 20px',
    background: '#fdfcf8',
    fontFamily: 'Segoe UI, sans-serif',
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  title: {
    fontSize: '2.5rem',
    color: '#005c5c',
    marginBottom: '10px'
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#777'
  },
  content: {
    maxWidth: '900px',
    margin: '0 auto',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
  },
  text: {
    fontSize: '1.1rem',
    color: '#333',
    lineHeight: '1.8',
    marginBottom: '20px'
  },
  quote: {
    fontStyle: 'italic',
    color: '#008080',
    fontSize: '1.2rem',
    textAlign: 'center',
    marginTop: '30px'
  }
};

export default AboutNav;






// import React from 'react';

// const AboutNav = () => {
//     return (
//         <div>
            
//         </div>
//     );
// };

// export default AboutNav;