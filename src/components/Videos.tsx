import { useRef, useState } from 'react';
import { FaArrowUpRightFromSquare, FaPlay, FaXmark } from 'react-icons/fa6';
import './Videos.css';

const videos = [
  { id: 'MLbZH0iuuNI', title: 'POW! is out now', short: true },
  { id: 'v--xKcjbqfw', title: 'Haters will say this isn’t played live', short: true, cropped: true },
  { id: 'WzhgJ2M6JGI', title: 'Kudre music video', short: false },
];

type Video = (typeof videos)[number];

function youtubeUrl(video: Video) {
  return video.short
    ? `https://www.youtube.com/shorts/${video.id}`
    : `https://www.youtube.com/watch?v=${video.id}`;
}

export default function Videos() {
  const [selected, setSelected] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section className="wrap videos" id="videos" aria-labelledby="videos-title">
      <div className="section-heading">
        <h2 id="videos-title">Videos</h2>
        <a href="https://www.youtube.com/@kudreofficial" target="_blank" rel="noopener noreferrer">
          YouTube <FaArrowUpRightFromSquare aria-hidden="true" />
        </a>
      </div>
      <div className="video-grid">
        {videos.map(video => (
          <button
            key={video.id}
            className={video.short ? 'video-preview short' : 'video-preview'}
            aria-label={`Play ${video.title}`}
            aria-haspopup="dialog"
            onClick={() => {
              setSelected(video);
              dialog.current?.showModal();
            }}
          >
            <img
              src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
              alt=""
              loading="lazy"
              className={video.cropped ? 'cropped' : undefined}
              onError={event => {
                const image = event.currentTarget;
                if (image.src.endsWith('/maxresdefault.jpg')) {
                  image.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                }
              }}
            />
            <span className="play"><FaPlay aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={selected?.title} onClose={() => setSelected(null)}>
        {selected && (
          <div className={selected.short ? 'player vertical' : 'player'}>
            <div className="player-controls">
              <a href={youtubeUrl(selected)} target="_blank" rel="noopener noreferrer">
                Open on YouTube <FaArrowUpRightFromSquare aria-hidden="true" />
              </a>
              <button aria-label="Close video" onClick={() => dialog.current?.close()}>
                <FaXmark aria-hidden="true" />
              </button>
            </div>
            <iframe
              src={`https://www.youtube.com/embed/${selected.id}?autoplay=1&rel=0`}
              title={selected.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
