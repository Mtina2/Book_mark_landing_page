import { useState } from 'react';


const FEATURES_DATA = [
  {
    title: "Bookmark in one click",
    desc: "Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favourite sites.",
    image: "/images/illustration-features-tab-1.svg"
  },
  {
    title: "Intelligent search",
    desc: "Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.",
    image: "/images/illustration-features-tab-2.svg"
  },
  {
    title: "Share your bookmarks",
    desc: "Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.",
    image: "/images/illustration-features-tab-3.svg"
  }
];

export default function Features() {
  // We use index 0 as the default layout value (First Tab)
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="features" className="container">
      
      {/* Intro section headings */}
      <div className="features-intro">
        <h2>Features</h2>
        <p>Our aim is to make it quick and easy for you to access your favourite websites. Your bookmarks sync between your devices so you can access them on the go.</p>
      </div>

      
      <div className="tab-headers">
        <button 
          className={`tab-btn ${activeTab === 0 ? 'active' : ''}`}
          onClick={() => setActiveTab(0)}
        >
          Simple Bookmarking
        </button>
        <button 
          className={`tab-btn ${activeTab === 1 ? 'active' : ''}`}
          onClick={() => setActiveTab(1)}
        >
          Speedy Searching
        </button>
        <button 
          className={`tab-btn ${activeTab === 2 ? 'active' : ''}`}
          onClick={() => setActiveTab(2)}
        >
          Easy Sharing
        </button>
      </div>

      
      <div className="tab-panel">
        <div className="tab-image-box">
          <img 
            src={FEATURES_DATA[activeTab].image} 
            alt="" 
            className="tab-img"
          />
        </div>
        <div className="tab-text-box">
          <h3>{FEATURES_DATA[activeTab].title}</h3>
          <p>{FEATURES_DATA[activeTab].desc}</p>
          <button type ="button" className="btn btn-blue">More Info</button>
        </div>
      </div>

    </section>
  );
}
