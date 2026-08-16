import { useState } from "react";

function Header() {
  const [darkMode, setDarkMode] = useState(false);

  function toggleTheme() {
    setDarkMode((current) => {
      const next = !current;

      document.documentElement.setAttribute(
        "data-theme",
        next ? "dark" : "light"
      );

      return next;
    });
  }

  return (
    <header>
      <div className="container">
        <a href="/" className="logo">
          Teclados
        </a>

        <nav>
          <a href="/">Início</a>

          <button
            type="button"
            className="theme-button"
            onClick={toggleTheme}
            aria-label="Alternar modo escuro"
            title="Alternar modo escuro"
          >
            {darkMode ? "☀" : "☾"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;