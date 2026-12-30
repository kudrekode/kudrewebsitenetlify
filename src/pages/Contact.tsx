import { FaEnvelope } from 'react-icons/fa6';

export default function Contact() {
  return (
    <div className="wrap inner-page">
      <h1>Contact</h1>
      <div className="feature">
        <img src="/assets/band-images/jacksonandjames-600.webp"
          srcSet="/assets/band-images/jacksonandjames-600.webp 600w, /assets/band-images/jacksonandjames-1200.webp 1200w"
          sizes="(max-width: 720px) 85vw, 400px" width="600" height="900" alt="Jackson and James" />
        <div>
          <p>Get in touch with the band</p>
          <a className="button" href="mailto:kudreband@gmail.com">
            <FaEnvelope aria-hidden="true" /> kudreband@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
