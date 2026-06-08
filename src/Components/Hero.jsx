export default function Hero() {
  return (
    <section className="hero container">
      
      
      <div className="hero-content">
        <h1 className="hero-title">
          A Simple Bookmark Manager
        </h1>
        <p className="hero-text">
          A clean and simple interface to organize your favourite websites. Open a new 
          browser tab and see your sites load instantly. Try it for free.
        </p>
        <div className="hero-actions">
            
          <a href="#" className="btn btn-blue">Get it on Chrome</a>
          <a href="#" className="btn btn-gray">Get it on Firefox</a>
        </div>
      </div>

      
      <div className="hero-image-box">
        <img 
          src="/images/illustration-hero.svg" 
          alt="Illustration of Bookmark Manager dashboard interface" 
          className="hero-img" 
        />
      </div>

    </section>
  );
}
