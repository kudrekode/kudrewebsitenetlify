import { useEffect } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6';
import Home from './pages/Home';
import Music from './pages/Music';
import Shows from './pages/Shows';
import Contact from './pages/Contact';
import './App.css';

const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/kudreofficial/', Icon: FaInstagram },
  { name: 'Facebook', href: 'https://www.facebook.com/KudreOfficial/', Icon: FaFacebookF },
  { name: 'TikTok', href: 'https://www.tiktok.com/@jameskudrecrick', Icon: FaTiktok },
  { name: 'YouTube', href: 'https://www.youtube.com/@kudreofficial', Icon: FaYoutube },
];

function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social media">
      {socials.map(({ name, href, Icon }) => (
        <a key={name} href={href} aria-label={name} target="_blank" rel="noopener noreferrer">
          <Icon aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}

function Header() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <Link className="brand" to="/" onClick={() => window.scrollTo(0, 0)}>
          <img src="/assets/band-misc/kudre.jpeg" width="1600" height="1068" alt="Kudre home" />
        </Link>
        <nav className="page-links" aria-label="Main navigation">
          <NavLink to="/music">Music</NavLink>
          <NavLink to="/shows">Shows</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <SocialLinks />
      </div>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/music" element={<Music />} />
          <Route path="/shows" element={<Shows />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="wrap site-footer">
        <Link to="/">Kudre</Link>
        <SocialLinks />
      </footer>
    </BrowserRouter>
  );
}
