import gatheringPhoto from '../assets/home3.jpeg';
import './Jadwal.css';

const mapsUrl = 'https://maps.app.goo.gl/z6BEeMdJE3NspLey8';
const mapsEmbedUrl =
  'https://www.google.com/maps?q=GBI%20Mekar%20Wangi%20Stairway%20From%20Haven&output=embed';

const Jadwal = () => {
  return (
    <div className="jadwal-page animate-fade-in">
      <section className="jadwal-hero">
        <img
          className="jadwal-hero__image"
          src={gatheringPhoto}
          alt="Kebersamaan Becom Tell You"
        />
        <div className="jadwal-hero__overlay" aria-hidden="true" />

        <div className="jadwal-hero__content">
          <p className="jadwal-eyebrow">Jadwal Komsel</p>
          <h1>Jadwal Becom </h1>
          <h1>Tell You</h1>
          <p>
            Berkumpul, berdoa, dan bertumbuh bersama setiap Rabu malam.
          </p>
        </div>
      </section>

      <section className="jadwal-detail" aria-labelledby="jadwal-heading">
        <div className="jadwal-detail__inner">
          <div className="jadwal-info">
            <p className="jadwal-eyebrow jadwal-eyebrow--dark">Pertemuan Mingguan</p>
            <h2 id="jadwal-heading">Setiap Hari Rabu</h2>
            <p className="jadwal-info__intro">
              Kami berkumpul rutin di GBI Mekar Wangi untuk berbagi firman,
              saling mendoakan, dan membangun relasi yang menguatkan.
            </p>

            <dl className="jadwal-list">
              <div className="jadwal-list__item">
                <dt>Hari</dt>
                <dd>Setiap Hari Rabu</dd>
              </div>
              <div className="jadwal-list__item">
                <dt>Waktu</dt>
                <dd>19.00 WIB</dd>
              </div>
              <div className="jadwal-list__item">
                <dt>Tempat</dt>
                <dd>
                  GBI Mekar Wangi
                  <span>Stairway From Haven</span>
                </dd>
              </div>
            </dl>

            <a
              className="btn btn--primary jadwal-info__button"
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Buka Google Maps
            </a>
          </div>

          <div className="jadwal-map" aria-label="Peta lokasi GBI Mekar Wangi">
            <iframe
              title="Peta GBI Mekar Wangi"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Jadwal;
