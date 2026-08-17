function Hero({ onShop }) {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-glow glow-a" />
      <div className="hero-glow glow-b" />

      <div className="hero-content">
        <p className="eyebrow">NOIRÉ — MODERN ESSENTIALS</p>
        <h1>Modern.<br /><em>Essential.</em></h1>
        <p className="hero-copy">
          Curated pieces for a refined, modern lifestyle.
          Designed with intention. Made to last.
        </p>
        <div className="hero-actions">
          <button className="btn btn-light" onClick={onShop}>Shop Collection</button>
          <a className="text-link" href="#collection">Discover More <span>↗</span></a>
        </div>
      </div>

      <div className="hero-meta">
        <span>EST. 2026</span>
        <span>JAKARTA / INDONESIA</span>
      </div>
    </section>
  );
}

export default Hero;