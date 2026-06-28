import React from 'react';
import './Gallery.css';

// Import all images
import G1 from '../assets/G1.jpeg';
import G2 from '../assets/G2.jpeg';
import G3 from '../assets/G3.jpeg';
import G4 from '../assets/G4.jpeg';
import G5 from '../assets/G5.jpeg';
import G6 from '../assets/G6.jpeg';
import G7 from '../assets/G7.jpeg';
import G8 from '../assets/G8.jpeg';
import G9 from '../assets/G9.jpeg';
import G10 from '../assets/G10.jpeg';
import G11 from '../assets/G11.jpeg';
import G12 from '../assets/G12.jpeg';
import G13 from '../assets/G13.jpeg';
import G14 from '../assets/G14.jpeg';
import G15 from '../assets/G15.jpeg';
import G16 from '../assets/G16.jpeg';
import G17 from '../assets/G17.jpeg';
import G18 from '../assets/G18.jpeg';
import G19 from '../assets/G19.jpeg';
import G20 from '../assets/G20.jpeg';
import G21 from '../assets/G21.jpeg';
import G22 from '../assets/G22.jpeg';
import G23 from '../assets/G23.jpeg';
import G24 from '../assets/G24.jpeg';
import G25 from '../assets/G25.jpeg';
import G26 from '../assets/G26.jpeg';

const images = [
    { id: 1, src: G1, alt: "Galeri 1" },
    { id: 2, src: G2, alt: "Galeri 2" },
    { id: 3, src: G3, alt: "Galeri 3" },
    { id: 4, src: G4, alt: "Galeri 4" },
    { id: 5, src: G5, alt: "Galeri 5" },
    { id: 6, src: G6, alt: "Galeri 6" },
    { id: 7, src: G7, alt: "Galeri 7" },
    { id: 8, src: G8, alt: "Galeri 8" },
    { id: 9, src: G9, alt: "Galeri 9" },
    { id: 10, src: G10, alt: "Galeri 10" },
    { id: 11, src: G11, alt: "Galeri 11" },
    { id: 12, src: G12, alt: "Galeri 12" },
    { id: 13, src: G13, alt: "Galeri 13" },
    { id: 14, src: G14, alt: "Galeri 14" },
    { id: 15, src: G15, alt: "Galeri 15" },
    { id: 16, src: G16, alt: "Galeri 16" },
    { id: 17, src: G17, alt: "Galeri 17" },
    { id: 18, src: G18, alt: "Galeri 18" },
    { id: 19, src: G19, alt: "Galeri 19" },
    { id: 20, src: G20, alt: "Galeri 20" },
    { id: 21, src: G21, alt: "Galeri 21" },
    { id: 22, src: G22, alt: "Galeri 22" },
    { id: 23, src: G23, alt: "Galeri 23" },
    { id: 24, src: G24, alt: "Galeri 24" },
    { id: 25, src: G25, alt: "Galeri 25" },
    { id: 26, src: G26, alt: "Galeri 26" },
];

const Gallery = () => {
    return (
        <div className="gallery-page">
            <div className="gallery-header">
                <span className="section-label">Momen Kami</span>
                <h2 className="section-title">Galeri Becom Tell You</h2>
                <p className="section-desc">
                    Potret kebersamaan dan sukacita dalam kasih Tuhan.
                </p>
            </div>
            
            <div className="gallery-container">
                <div className="gallery-masonry">
                    {images.map((image) => (
                        <div key={image.id} className="gallery-item animate-fade-in-up" style={{ animationDelay: `${image.id * 0.05}s` }}>
                            <img src={image.src} alt={image.alt} loading="lazy" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
