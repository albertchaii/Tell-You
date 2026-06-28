import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import becomLogo from '../assets/logo-becom.png';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const location = useLocation();

    const closeMobile = useCallback(() => {
        setIsMobileOpen(false);
        document.body.style.overflow = '';
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        closeMobile();
    }, [location.pathname, closeMobile]);

    useEffect(() => {
        if (!isMobileOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') closeMobile();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isMobileOpen, closeMobile]);

    const toggleMobile = () => {
        setIsMobileOpen((open) => {
            document.body.style.overflow = open ? '' : 'hidden';
            return !open;
        });
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="navbar__inner">

                <Link to="/" className="navbar__logo" onClick={closeMobile} aria-label="Becom Tell You">
                    <img className="navbar__logo-image" src={becomLogo} alt="Becom Tell You" />
                </Link>

                <div className="navbar__links">
                    <Link to="/" className={`navbar__link ${isActive('/') ? 'navbar__link--active' : ''}`}>Beranda</Link>
                    <Link to="/galeri" className={`navbar__link ${isActive('/galeri') ? 'navbar__link--active' : ''}`}>Galeri</Link>
                    <Link to="/jadwal" className={`navbar__link ${isActive('/jadwal') ? 'navbar__link--active' : ''}`}>Jadwal</Link>
                    <Link to="/contact" className={`navbar__link ${isActive('/contact') ? 'navbar__link--active' : ''}`}>Kontak</Link>
                    <Link to="/alkitab" className="navbar__link navbar__link--cta">Alkitab</Link>
                </div>

                <button
                    className={`navbar__hamburger ${isMobileOpen ? 'active' : ''}`}
                    onClick={toggleMobile}
                    aria-label={isMobileOpen ? 'Tutup menu' : 'Buka menu'}
                    aria-expanded={isMobileOpen}
                    aria-controls="mobile-menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            <div
                id="mobile-menu"
                className={`navbar__mobile-menu ${isMobileOpen ? 'open' : ''}`}
                aria-hidden={!isMobileOpen}
            >
                <Link to="/" className={`navbar__mobile-link ${isActive('/') ? 'navbar__mobile-link--active' : ''}`} onClick={closeMobile}>Beranda</Link>
                <Link to="/galeri" className={`navbar__mobile-link ${isActive('/galeri') ? 'navbar__mobile-link--active' : ''}`} onClick={closeMobile}>Galeri</Link>
                <Link to="/jadwal" className={`navbar__mobile-link ${isActive('/jadwal') ? 'navbar__mobile-link--active' : ''}`} onClick={closeMobile}>Jadwal</Link>
                <Link to="/contact" className={`navbar__mobile-link ${isActive('/contact') ? 'navbar__mobile-link--active' : ''}`} onClick={closeMobile}>Kontak</Link>
                <Link to="/alkitab" className={`navbar__mobile-link navbar__mobile-link--cta ${isActive('/alkitab') ? 'navbar__mobile-link--active' : ''}`} onClick={closeMobile}>Alkitab</Link>
            </div>
        </nav>
    );
};

export default Navbar;
