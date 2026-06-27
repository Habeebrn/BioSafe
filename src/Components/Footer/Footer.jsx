"use client";
import React from 'react';
import { 
  FaLinkedinIn, 
  FaXTwitter, 
  FaFacebookF, 
  FaInstagram, 
  FaWhatsapp, 
  FaYoutube,
  FaPhone, // Updated from FaPhoneAlt for FA6 consistency
  FaEnvelope, 
  FaLocationDot // Corrected icon for Font Awesome 6
} from 'react-icons/fa6'; 
import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-top">
        {/* Logo Section */}
        <div className="footer-logo">
          <img src="/images/logowhite.png" alt="biosafe Logo" />
        
        </div>

        {/* Quick Links */}
        {/* <div className="footer-links">
          <h3>Quick Links</h3>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/products">Products</a>
            <a href="/research">Research</a>
            <a href="/support">Support</a>
            <a href="/services">Services</a>
            <a href="/careers">Careers</a>
            <a href="/contact">Contact</a>
          </nav>
        </div> */}

        {/* Products Section */}
        {/* <div className="footer-products">
          <h3>Products</h3>
          <div className="product-types">
            <span>HUMAN</span>
            <span>VETERINARY</span>
          </div>
        </div> */}


                <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="https://wa.me/971521205970" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        
      </div>

      <div className="footer-middle">
        {/* Contact Cyan Bar */}
        <div className="contact-info-bar">
          <p className="label">CONTACT US</p>
          <div className="info-grid">
            <div className="info-item">
              <div className="icon-box"><FaPhone /></div>
              <div className="text">
                <span>+971 521205970</span>
                {/* <span>+91 9778424871</span> */}
              </div>
            </div>
            <div className="info-item">
              <div className="icon-box"><FaEnvelope /></div>
              <div className="text">
                <span>hello@biosafeind.com</span>
              </div>
            </div>
            <div className="info-item">
              <div className="icon-box"><FaLocationDot /></div>
              <div className="text">
                <span>Tower 1, 601, Mazyad Mall</span>
                <span>Muhammed Bin Zayed City</span>
                <span> Abu Dhabi</span>

                <span>+971 521205970</span>
                 <div className="text">
                <span>hello@biosafeind.com </span>
              </div>
              </div>
            </div>

                <div className="info-item">
              <div className="icon-box"><FaLocationDot /></div>
              <div className="text">
                <span>417, Dattani Prism1,( IT Park) Mumbai</span>
                <span> Behind Dattani Mall, Vasai West</span>
                  <span>+91 8788966818</span>
                <span>  INDIA – 401207 </span>
                 <div className="text">
                <span>abraham@biosafeind.com</span>
              </div>
              </div>
            </div>


          </div>
        </div>

        {/* Social Section */}
        {/* <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="https://wa.me/971521205970" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div> */}
      </div>

      <div className="footer-bottom">
        <p>
          Copyright © 2026 Bio safe  Pvt Ltd Powered by 
          <a href="https://softemart.com" target="_blank" rel="noreferrer"> </a>
        </p>
      </div>


    </footer>
  );
};

export default Footer;