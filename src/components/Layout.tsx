import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import GridBackground from './GridBackground';
import MouseGlow from './MouseGlow';
import logoImg from '../assets/logo.png';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Layout() {
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  // ScrollSpy listener
  useEffect(() => {
    // Only perform scroll spy on standard routes that render the main single-page Home
    const isErrorOrUnknown = !['/', '/about', '/projects', '/contact'].includes(location.pathname);
    if (isErrorOrUnknown) return;

    const handleScroll = () => {
      // Offset by viewport size to feel responsive and accurate (1/3rd down from screen top)
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            // Dynamically replace browser address bar state to match actual scroll section
            const path = item.id === 'home' ? '/' : `/${item.id}`;
            if (window.location.pathname !== path) {
              window.history.replaceState(null, '', path);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run initially
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const path = id === 'home' ? '/' : `/${id}`;
      window.history.pushState(null, '', path);
      setActiveSection(id);
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('home');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', '/');
      setActiveSection('home');
    }
  };

  return (
    <>
      <GridBackground />
      <MouseGlow />
      <div className="noise-overlay" />

      <div className="layout-container">
        <header className="site-header">
          <div className="header-left">
            <a href="/" onClick={handleLogoClick} className="brand-logo">
              <img src={logoImg} alt="Logo" className="brand-logo-img" />
              antigravity
            </a>
          </div>

          <div className="header-right">
            <nav className="site-nav">
              <ul>
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id} className="nav-item">
                      <a
                        href={item.id === 'home' ? '/' : `/${item.id}`}
                        onClick={(e) => handleNavClick(item.id, e)}
                        className={`nav-link ${isActive ? 'active' : ''}`}
                      >
                        {isActive && (
                          <motion.div
                            className="nav-active-pill"
                            layoutId="nav-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          />
                        )}
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <ThemeToggle />
          </div>
        </header>

        <div className="header-spacer" />

        <main className="main-content">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname}>
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="site-footer">
          <div className="footer-content">
            <p>&copy; {new Date().getFullYear()} antigravity</p>
            <div className="footer-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
