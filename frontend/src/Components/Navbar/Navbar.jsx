import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Info, ShoppingBag, Compass } from 'lucide-react';
import logo from '../../assets/chemnitz.png';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  // Close menu on link click (mobile)
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={`navbar${isMenuOpen ? ' menu-open' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="logo-link" onClick={closeMenu}>
          <img src={logo} alt="ChemBuzz" className="navbar-logo-img" />
        </Link>

        {/* Desktop Nav */}
        <div className="desktop-nav">
          <div className="nav-links">
            <Link to="/" className={`nav-link${location.pathname === '/' ? ' active' : ''}`}> <Home size={18}/> Home </Link>
            <Link to="/about" className={`nav-link${location.pathname === '/about' ? ' active' : ''}`}> <Info size={18}/> About </Link>
            <Link to="/shop" className={`nav-link${location.pathname === '/shop' ? ' active' : ''}`}> <ShoppingBag size={18}/> Shop </Link>
            <Link to="/explore" className={`nav-link${location.pathname === '/explore' ? ' active' : ''}`}> <Compass size={18}/> Explore </Link>

          </div>
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menu" tabIndex={0}>
          {isMenuOpen ? <X size={27}/> : <Menu size={27}/>}
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu${isMenuOpen ? ' show' : ''}`}>
        <div className="mobile-nav-links">
          <Link to="/" className={`mobile-nav-link${location.pathname === '/' ? ' active' : ''}`} onClick={closeMenu}><Home size={18}/> Home</Link>
          <Link to="/about" className={`mobile-nav-link${location.pathname === '/about' ? ' active' : ''}`} onClick={closeMenu}><Info size={18}/> About</Link>
          <Link to="/shop" className={`mobile-nav-link${location.pathname === '/shop' ? ' active' : ''}`} onClick={closeMenu}><ShoppingBag size={18}/> Shop</Link>
          <Link to="/explore" className={`mobile-nav-link${location.pathname === '/explore' ? ' active' : ''}`} onClick={closeMenu}><Compass size={18}/> Explore</Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;

