function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">🌐</span>
        <span>Verba <b>AI</b></span>
      </div>

      <div className="nav-links">
        <a href="#translator">Translator</a>
        <a href="#translator">Languages</a>
      </div>
    </nav>
  );
}

export default Navbar;