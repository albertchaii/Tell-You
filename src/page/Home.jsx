import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import heroImg1 from '../assets/home.jpeg';
import heroImg2 from '../assets/home2.jpeg';
import heroImg3 from '../assets/home3.jpeg';

const slides = [heroImg1, heroImg2, heroImg3];

const Home = () => {
    const [current, setCurrent] = useState(0);
    const touchStart = useRef(0);

    const goTo = (i) => setCurrent(i);
    const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
    const next = () => setCurrent((c) => (c + 1) % slides.length);

    const handleTouchStart = (e) => {
        touchStart.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        const diff = touchStart.current - e.changedTouches[0].clientX;
        if (diff > 50) next();
        else if (diff < -50) prev();
    };

    return (
        <div>

            {/* ═══════════ HERO SECTION ═══════════ */}
            <section
                className="hero"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {slides.map((src, i) => (
                    <div
                        key={i}
                        className={`hero__bg ${i === current ? 'hero__bg--active' : ''}`}
                    >
                        <img src={src} alt={`Kebersamaan Komsel Tell You ${i + 1}`} />
                    </div>
                ))}
                <div className="hero__overlay"></div>

                <div className="hero__content">
                    <p className="hero__badge">Komunitas Sel Youth GBI Mekar Wangi</p>

                    <h1 className="hero__title">
                        Becom
                        <span>Tell You</span>
                    </h1>

                    <p className="hero__subtitle">
                        Ruang untuk bertumbuh dalam kasih Kristus, saling mendoakan,
                        dan berjalan bersama dalam komunitas yang hangat.
                    </p>

                    <div className="hero__meta" aria-label="Jadwal pertemuan">
                        <span>Setiap Rabu</span>
                        <span>19.00 WIB</span>
                        <span>GBI Mekar Wangi</span>
                    </div>

                    <div className="hero__actions">
                        <Link to="/jadwal" className="btn btn--primary">
                            Lihat Jadwal
                            <span>→</span>
                        </Link>
                        <Link to="/galeri" className="btn btn--outline">
                            Galeri Kami
                        </Link>
                    </div>
                </div>

                {/* Slide arrows */}
                <button className="hero__arrow hero__arrow--left" onClick={prev} aria-label="Previous slide">‹</button>
                <button className="hero__arrow hero__arrow--right" onClick={next} aria-label="Next slide">›</button>

                {/* Slide dots */}
                <div className="hero__dots">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            className={`hero__dot ${i === current ? 'hero__dot--active' : ''}`}
                            onClick={() => goTo(i)}
                            aria-label={`Slide ${i + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* ═══════════ ABOUT / FEATURES SECTION ═══════════ */}
            <section className="about">
                <div className="about__intro">
                    <div className="about__header">
                        <span className="section-label">Tentang Kami</span>
                        <h2 className="section-title">Tempat Bertumbuh, Berbagi, dan Dikuatkan</h2>
                    </div>

                    <p className="section-desc">
                        Becom Tell You percaya bahwa iman bertumbuh lewat relasi yang dekat:
                        mendengar firman, berdoa, berbagi cerita, dan saling menopang dalam kasih.
                    </p>
                </div>

                <div className="about__grid">
                    <div className="about__card">
                        <p className="about__card-kicker">01</p>
                        <h3 className="about__card-title">Persekutuan</h3>
                        <p className="about__card-desc">
                            Berdoa bersama, berbagi firman Tuhan, dan saling menguatkan
                            dalam perjalanan iman kita.
                        </p>
                    </div>

                    <div className="about__card">
                        <p className="about__card-kicker">02</p>
                        <h3 className="about__card-title">Komunitas</h3>
                        <p className="about__card-desc">
                            Membangun relasi yang mendalam dan autentik, di mana setiap
                            orang merasa diterima dan dicintai.
                        </p>
                    </div>

                    <div className="about__card">
                        <p className="about__card-kicker">03</p>
                        <h3 className="about__card-title">Pertumbuhan</h3>
                        <p className="about__card-desc">
                            Bertumbuh bersama dalam pengenalan akan Kristus melalui
                            pembelajaran firman dan pelayanan.
                        </p>
                    </div>
                </div>
            </section>

            {/* ═══════════ VERSE / QUOTE SECTION ═══════════ */}
            <section className="verse">
                <div className="verse__inner">
                    <span className="verse__quote-mark">"</span>
                    <p className="verse__text">
                        Sebab di mana dua atau tiga orang berkumpul dalam nama-Ku,
                        di situ Aku ada di tengah-tengah mereka.
                    </p>
                    <hr className="verse__divider" />
                    <p className="verse__ref">Matius 18:20</p>
                </div>
            </section>

            {/* ═══════════ CTA SECTION ═══════════ */}
            <section className="cta">
                <div className="cta__inner">
                    <span className="section-label">Bergabunglah</span>
                    <h2 className="cta__title">Datang Rabu Ini</h2>
                    <p className="cta__desc">
                        Kami berkumpul setiap hari Rabu jam 19.00 WIB di GBI Mekar Wangi,
                        Stairway From Haven.
                    </p>
                    <Link to="/jadwal" className="btn btn--primary btn--large">
                        Lihat Jadwal Terdekat
                        <span>→</span>
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default Home;
