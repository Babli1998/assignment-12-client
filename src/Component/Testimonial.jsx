import React from 'react';

const Testimonial = () => {
  const sectionStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff7e6',
    padding: '60px 20px',
    fontFamily: 'sans-serif',
    position: 'relative',
  };

  const titleStyle = {
    flex: 1,
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#743c00',
    textAlign: 'center',
    paddingRight: '20px',
  };

  const cardWrapper = {
    flex: 2,
    position: 'relative',
    backgroundColor: '#fff',
    border: '2px solid #d8a874',
    borderRadius: '12px',
    padding: '30px',
    maxWidth: '600px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    marginLeft: '20px',
  };

  const imageWrapper = {
    position: 'absolute',
    top: '-40px',
    left: '30px',
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    border: '4px solid white',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const quoteStyle = {
    fontSize: '1rem',
    color: '#333',
    lineHeight: '1.6',
    marginTop: '50px',
  };

  const authorStyle = {
    marginTop: '20px',
    fontWeight: 'bold',
    fontSize: '1.1rem',
  };

  const positionStyle = {
    fontSize: '0.9rem',
    color: '#777',
  };

  return (
    <section style={sectionStyle}>
      <div style={titleStyle}>
        WHAT PEOPLE <br />
        SAY ABOUT US.
      </div>
      <div style={cardWrapper}>
        <div style={imageWrapper}>
          <img
            src="https://i.pravatar.cc/100?img=3"
            alt="User"
            style={imageStyle}
          />
        </div>
        <p style={quoteStyle}>
          “On the Windows talking painted pasture yet its express parties use.
          Sure last upon he same as knew next. Of believed or diverted no.”
          <br />
          “On the Windows talking painted pasture yet its express parties use.
          Sure last upon he same as knew next. Of believed or diverted no.”
        </p>
        <p style={authorStyle}>Mike Taylor</p>
        <p style={positionStyle}>CEO of Glisterflow</p>
      </div>
    </section>
  );
};

export default Testimonial;
