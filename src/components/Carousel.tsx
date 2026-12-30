import useEmblaCarousel from 'embla-carousel-react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import './Carousel.css';

interface Photo {
  name: string;
  alt: string;
}

export default function Carousel({ photos }: { photos: Photo[] }) {
  const [viewport, carousel] = useEmblaCarousel({ loop: true });

  return (
    <div className="gallery" role="region" aria-label="Band photos">
      <div className="gallery-viewport" ref={viewport}>
        <div className="gallery-track">
          {photos.map(({ name, alt }) => (
            <img
              key={name}
              src={`/assets/band-images/${name}-600.webp`}
              srcSet={`/assets/band-images/${name}-600.webp 600w, /assets/band-images/${name}-1200.webp 1200w`}
              sizes="(max-width: 720px) 90vw, 50vw"
              alt={alt}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>
      <div className="gallery-controls">
        <button aria-label="Previous photo" onClick={() => carousel?.scrollPrev()}>
          <FaArrowLeft aria-hidden="true" />
        </button>
        <button aria-label="Next photo" onClick={() => carousel?.scrollNext()}>
          <FaArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
