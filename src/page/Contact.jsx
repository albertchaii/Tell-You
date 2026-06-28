import contactPhoto from '../assets/home2.jpeg';
import './Contact.css';

const phoneDisplay = '+62 881-0232-61217';
const whatsappUrl =
  'https://wa.me/62881023261217?text=Shalom%20Kak%20Rifka%2C%20saya%20ingin%20bertanya%20tentang%20Becom%20Tell%20You.';
const instagramUrl =
  'https://www.instagram.com/tellyou_reborn?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';

const Contact = () => {
  return (
    <div className="contact-page animate-fade-in">
      <section className="contact-hero">
        <img
          className="contact-hero__image"
          src={contactPhoto}
          alt="Kebersamaan Becom Tell You"
        />
        <div className="contact-hero__overlay" aria-hidden="true" />

        <div className="contact-hero__content">
          <p className="contact-eyebrow">Hubungi Kami</p>
          <h1>Terhubung dengan Becom Tell You</h1>
          <p>
            Punya pertanyaan, ingin datang pertama kali, atau mau tahu info komsel?
            Kami senang bisa menyambutmu.
          </p>
        </div>
      </section>

      <section className="contact-section" aria-labelledby="contact-heading">
        <div className="contact-section__inner">
          <article className="contact-card contact-card--main">
            <p className="contact-eyebrow contact-eyebrow--dark">PKS</p>
            <h2 id="contact-heading">Rifka Simbolon</h2>
            <p>
              Untuk info jadwal, lokasi, atau rencana datang ke pertemuan Becom Tell You,
              kamu bisa langsung chat Kak Rifka melalui WhatsApp.
            </p>
            <div className="contact-actions">
              <a
                className="btn btn--primary"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                Chat WhatsApp
              </a>
              <span className="contact-phone">{phoneDisplay}</span>
            </div>
          </article>

          <article className="contact-card">
            <p className="contact-eyebrow contact-eyebrow--dark">Instagram</p>
            <h2>@tellyou_reborn</h2>
            <p>
              Ikuti Instagram kami untuk melihat momen kebersamaan dan update terbaru dari
              Becom Tell You.
            </p>
            <a
              className="contact-link"
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
            >
              Buka Instagram
            </a>
          </article>
        </div>
      </section>
    </div>
  );
};

export default Contact;
