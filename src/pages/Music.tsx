import { FaAmazon, FaApple, FaArrowUpRightFromSquare, FaDeezer, FaSpotify, FaYoutube } from 'react-icons/fa6';
import './Music.css';

const platforms = [
  { name: 'Spotify', href: 'https://open.spotify.com/artist/1FLkFVhsrX84eLBtCWfvXI', Icon: FaSpotify },
  { name: 'Apple Music', href: 'https://music.apple.com/gb/artist/kudre/1624311213', Icon: FaApple },
  { name: 'Deezer', href: 'https://www.deezer.com/en/artist/6725797', Icon: FaDeezer },
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UCQ8w_3e8ZkC5kE6c7mFLUgQ', Icon: FaYoutube },
  { name: 'Amazon Music', href: 'https://www.amazon.co.uk/music/player/artists/B00NSNVSZ2/kudre', Icon: FaAmazon },
];

const releases = [
  { title: 'Strawberry Lace', href: 'https://open.spotify.com/track/2hl9RVkwpTpI7eZaHkSKlA', service: 'Spotify' },
  { title: 'My Design', href: 'https://distrokid.com/hyperfollow/kudre/my-design', service: 'Listen', article: 'https://www.metalmusic.uk/kudre-my-design/' },
  { title: 'Pink', href: 'https://open.spotify.com/track/5PfBap4t2yRbOxWOMqTPSQ', service: 'Spotify', article: 'https://iamur.one/kudre-pink/' },
];

export default function Music() {
  return (
    <div className="wrap inner-page">
      <h1>Music</h1>
      <section className="feature" aria-labelledby="single-title">
        <img src="/assets/music-covers/pow.jpeg" width="1280" height="1280" alt="POW! cover" />
        <div>
          <h2 id="single-title">POW!</h2>
          <a className="button" href="https://music.apple.com/us/album/pow-single/1894685810" target="_blank" rel="noopener noreferrer">
            Listen on Apple Music <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="platforms" aria-labelledby="platforms-title">
        <h2 id="platforms-title">Stream Kudre</h2>
        <div className="platform-list">
          {platforms.map(({ name, href, Icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden="true" /> {name}
            </a>
          ))}
        </div>
      </section>
      <section aria-labelledby="releases-title">
        <h2 id="releases-title">More singles</h2>
        {releases.map(({ title, href, service, article }) => (
          <div key={title} className="single">
            <strong>{title}</strong>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${service} – ${title}`}>
              {service} <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
            {article && (
              <a href={article} target="_blank" rel="noopener noreferrer" aria-label={`Read about ${title}`}>
                Read more <FaArrowUpRightFromSquare aria-hidden="true" />
              </a>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
