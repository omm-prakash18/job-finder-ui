import { FaBookmark, FaMoon, FaSun } from 'react-icons/fa';
import './Header.css';

const Header = ({ savedCount = 0, savedOnly = false, onShowSaved, theme = 'light', onToggleTheme, onLogin }) => {
  return (
    <header className="app-header">
      <a className="header-logo" href="#jobs">
        <span aria-hidden="true">🚀</span> JobFinder
      </a>
      <nav className="header-nav" aria-label="Main">
        <a href="#jobs" className="nav-link">Find Jobs</a>
        <button
          type="button"
          className={`nav-saved ${savedOnly ? 'active' : ''}`}
          aria-pressed={savedOnly}
          aria-label={`Saved jobs (${savedCount})`}
          onClick={onShowSaved}
        >
          <FaBookmark aria-hidden="true" />
          <span className="nav-saved-label" aria-hidden="true">Saved</span>
          <span className="badge" aria-hidden="true">{savedCount}</span>
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
        </button>
        <button type="button" className="login-btn" onClick={onLogin}>Login</button>
      </nav>
    </header>
  );
};

export default Header;
