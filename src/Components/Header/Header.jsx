"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { 
  FaLinkedinIn, FaFacebookF, FaInstagram, 
  FaWhatsapp, FaYoutube, FaBars, FaTimes 
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { LuLogIn } from 'react-icons/lu';
import './Header.scss';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Logo Placeholder */}
        <div className="logo">
          <Link href="/">
           <img src="/images/logo.png" alt="" />
          </Link>
        </div>

        {/* Navigation */}
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
          
            {/* <li><Link href="/industries">Industries </Link></li>
            <li><Link href="/solutions">Solutions </Link></li> */}

             <li className="dropdown">
      <span className="nav-link">Industries</span>

      <div className="dropdown-menu">
        <Link href="/industries/pharma">Pharma</Link>
        <Link href="/industries/food">Food Processing</Link>
        <Link href="/industries/chemical">Chemical</Link>
        <Link href="/industries/healthcare">Healthcare</Link>
      </div>
    </li>

    {/* SOLUTIONS */}
    <li className="dropdown">
      <span className="nav-link">Solutions</span>

      <div className="dropdown-menu">
        <Link href="/solutions/engineering">Engineering</Link>
        <Link href="/solutions/validation">Validation</Link>
        <Link href="/solutions/consultancy">Consultancy</Link>
        <Link href="/solutions/technology">Technology Transfer</Link>
      </div>
    </li>

    
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/insights">Insights </Link></li>
            <li><Link href="/c">Collaborate  </Link></li>
            <li><Link href="/contact-us">Contact </Link></li>
          </ul>
        </nav>

   
   

          {/* Mobile Toggle */}
          <button className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes /> : <FaBars />}

          </button>


      </div>
    </header>
  );
};

export default Header;