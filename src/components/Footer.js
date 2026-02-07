import React from 'react';
import { FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p><FaEnvelope /> symbohub@gmail.com</p>
        <p><FaPhone /> 6379349612</p>
        <p className="copyright">© 2024 SymboHUB. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;