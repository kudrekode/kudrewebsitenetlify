import { Link } from 'react-router-dom';
import { FaArrowDown, FaArrowRight } from 'react-icons/fa6';
import Videos from '../components/Videos';
import Carousel from '../components/Carousel';
import './Home.css';

const photos = [
  { name: 'bandpicedit', alt: 'Kudre band portrait' },
  { name: 'bandpic3', alt: 'All four members of Kudre in the rehearsal room' },
  { name: 'theboys', alt: 'Three members of Kudre backstage' },
  { name: 'twopalmsaudience', alt: 'The crowd at Two Palms' },
  { name: 'spotifycover3', alt: 'Kudre against a graffiti wall' },
  { name: 'jacksonandjames', alt: 'Jackson and James at Two Palms' },
  { name: 'will', alt: 'Will at Two Palms' },
  { name: 'jackson_james_rehearse', alt: 'Jackson and James rehearsing in New Cross' },
];

export default function Home() {
  return (
    <>
      <section className="release" aria-labelledby="release-title">
        <div className="wrap release-inner">
          <div className="release-copy">
            <span className="release-label">New single</span>
            <h1 id="release-title">POW!</h1>
            <div className="release-actions">
              <Link className="button" to="/music">
                Listen now <FaArrowRight aria-hidden="true" />
              </Link>
              <a className="watch-link" href="#videos">
                Watch <FaArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="record">
            <div className="vinyl" aria-hidden="true" />
            <img src="/assets/music-covers/pow.jpeg" alt="POW! by Kudre, two green toy soldiers on red"
              width="1280" height="1280" fetchPriority="high" />
          </div>
        </div>
      </section>
      <Videos />
      <section className="wrap band" aria-labelledby="band-title">
        <div>
          <h2 id="band-title">The band</h2>
          <p>
            Will works in a pub. Jackson works in an office. James retrofits stainless steel woks
            with fucking lasers. Joe. One of these is a lie. Together, it is a truth.
          </p>
          <p>Kudre is southeast London’s hottest new boy band.</p>
        </div>
        <Carousel photos={photos} />
      </section>
    </>
  );
}
