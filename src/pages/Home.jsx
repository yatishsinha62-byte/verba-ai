import Navbar from "../components/Navbar";
import Translator from "../components/Translator";

function Home() {
  return (
    <div className="app">
      <Navbar />

      <main className="home">
        <section className="hero">
          <div className="hero-badge">💡 SMART LANGUAGE ENGINE</div>

          <h1>
            Break Language
            <span> Barriers.</span>
          </h1>

          <p>
            Translate your words instantly with the help of Verba AI.
          </p>

          <div className="features">
            <span>🌐 13+ Languages</span>
            <span>⚡ Easy To Use</span>
            <span>🔊 Voice Support</span>
          </div>

          <a href="#translator" className="start-btn">
            Start Translating →
          </a>
        </section>

        <section id="translator" className="translator-section">
          <div className="section-heading">
            <span>✨</span>
            <h2>AI Translator</h2>
            <p>
              Enter your text and let <strong>Verba AI</strong> do the rest.
            </p>
          </div>

          <Translator />
        </section>
      </main>
    </div>
  );
}

export default Home;