import { FaArrowUpRightFromSquare } from 'react-icons/fa6';

export default function Shows() {
  return (
    <div className="wrap inner-page">
      <h1>Upcoming shows</h1>
      <section className="feature" aria-labelledby="show-title">
        <a href="https://link.dice.fm/a9921a0162aa">
          <img src="/assets/temp-images/1-400.webp" alt="Jaguar Shoes gig poster" width="400" height="551" />
        </a>
        <div>
          <h2 id="show-title">Jaguar Shoes</h2>
          <p>Headline show · 15th August</p>
          <a className="button" href="https://link.dice.fm/a9921a0162aa">
            Tickets <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
