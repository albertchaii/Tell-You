import { Link } from 'react-router-dom';
import becomLogo from '../assets/logo-becom.png';

const whatsappUrl =
    'https://wa.me/62881023261217?text=Shalom%20Kak%20Rifka%2C%20saya%20ingin%20bertanya%20tentang%20Becom%20Tell%20You.';
const instagramUrl =
    'https://www.instagram.com/tellyou_reborn?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__inner">
                {/* Brand */}
                <Link to="/" className="footer__brand-name" aria-label="Becom Tell You">
                    <img className="footer__brand-logo" src={becomLogo} alt="Becom Tell You" />
                </Link>

                {/* Links */}
                <div className="footer__links">
                    <Link to="/" className="footer__link">Beranda</Link>
                    <Link to="/galeri" className="footer__link">Galeri</Link>
                    <Link to="/jadwal" className="footer__link">Jadwal</Link>
                    <Link to="/contact" className="footer__link">Kontak</Link>
                    <a href={whatsappUrl} className="footer__link" target="_blank" rel="noreferrer">WhatsApp</a>
                    <a href={instagramUrl} className="footer__link" target="_blank" rel="noreferrer">Instagram</a>
                </div>
            </div>

            {/* Bottom */}
            <div className="footer__bottom">
                <span>© 2026 Becom Tell You — Bertumbuh dalam Kasih-Nya</span>
            </div>
        </footer>
    );
};

export default Footer;
