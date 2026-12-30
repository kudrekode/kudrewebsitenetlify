import React from 'react';
import RainAnimation from '../background/RainAnimation';
import './Contact.css';
import BackButton from '../components/BackButton';

const Contact: React.FC = () => {
  return (
    <div className="contact-page">
      <RainAnimation />
      <BackButton />

      <div className="contact-content">
        <h1>CONTACT</h1>
            <p>If you wish to get in touch with us
                please send an email to <a href="mailto:kudreband@gmail.com
                ">kudreband@gmail.com </a>
            </p>

            <div className="contact-img-container">
                <img
                    src="/assets/band-images/jacksonandjames-600.webp"
                    srcSet="/assets/band-images/jacksonandjames-600.webp 600w, /assets/band-images/jacksonandjames-1200.webp 1200w"
                    sizes="(max-width: 864px) 45vw, 372px"
                    alt="Kudre Band"
                    className="central-image"
                    loading="lazy"
                    decoding="async"
                />
            </div>

          </div>
        </div>
  );
};

export default Contact;