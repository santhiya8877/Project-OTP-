import React from 'react';

const ContactUs = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Header Section with your uploaded image */}
      <div style={{
        backgroundImage: 'url("https://i.pinimg.com/originals/cf/3c/68/cf3c6871cfa17fda7f7db8f823d5f09b.jpg")',
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundColor: '#f5f5f5',
        padding: '180px 20px 100px 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '40px', color: 'orangered' }}>CONTACT US</h1>
        <p style={{ fontSize: '18px', marginTop: '10px', color: '#333' }}>
          Contact our Online Test Support Team for assistance.
        </p>
      </div>

      {/* Contact Info Section */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        padding: '40px 20px',
        backgroundColor: '#fff',
        textAlign: 'center',
        flexWrap: 'wrap'
      }}>
        {/* Visit */}
        <div style={{ flex: '1', minWidth: '250px', margin: '10px' }}>
          <div style={{ fontSize: '30px', color: 'orangered' }}>🏠</div>
          <h3>VISIT US</h3>
          <p>No 30, Chennai Theni Highway, Mannarpuram, Tiruchirappalli</p>
          <p style={{ color: 'orangered' }}>Tamil Nadu, India - 620020</p>
        </div>

        {/* Call */}
        <div style={{ flex: '1', minWidth: '250px', margin: '10px' }}>
          <div style={{ fontSize: '30px', color: 'orangered' }}>📞</div>
          <h3>CALL US</h3>
          <p>Mon-Fri: 9 AM to 6 PM<br />Weekends: Closed</p>
          <p style={{ color: 'orangered' }}>096003 20672</p>
        </div>

        {/* Email */}
        <div style={{ flex: '1', minWidth: '250px', margin: '10px' }}>
          <div style={{ fontSize: '30px', color: 'orangered' }}>📧</div>
          <h3>EMAIL US</h3>
          <p>Drop us an email anytime<br />We will reply in 24 hours</p>
          <p style={{ color: 'orangered' }}>csm@vdartinc.com</p>
        </div>
      </div>

      {/* Google Map - New Location */}
      <div style={{ width: '100%', height: '400px' }}>
        <iframe
          title="Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.226723342908!2d78.68400317481636!3d10.80960708938842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf5710e2aa515%3A0x46c34dfc62e6f70f!2sNo%2030%2C%20Chennai%20Theni%20Highway%2C%20Mannarpuram%2C%20Tiruchirappalli%2C%20Tamil%20Nadu%20620020!5e0!3m2!1sen!2sin!4v1722329023971!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* Footer with Social Icons */}
      <div style={{
        backgroundColor: '#0b0f28',
        padding: '30px 0',
        textAlign: 'center'
      }}>
        {['fab fa-facebook-f', 'fab fa-twitter', 'fab fa-instagram', 'fab fa-linkedin-in'].map((icon, i) => (
          <i key={i} className={icon} style={{
            color: 'white',
            backgroundColor: '#1a1e3f',
            margin: '0 10px',
            padding: '10px',
            borderRadius: '50%',
            fontSize: '18px',
            cursor: 'pointer'
          }}></i>
        ))}
      </div>
    </div>
  );
};

export default ContactUs;
