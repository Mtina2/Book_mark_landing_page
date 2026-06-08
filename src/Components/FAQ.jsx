import { useState } from 'react';

// Dataset structure containing questions and matching responses
const FAQ_DATA = [
  {
    question: "What is Bookmark?",
    answer: "A bookmark is a physical marker (like a ribbon or piece of paper) placed between the pages of a book to easily find a stopping point later"
  },
  {
    question: "How can I request a new browser?",
    answer: "To request or install a new browser, you can easily download a new option for free directly from the developer's official website using your current browser."
  },
  {
    question: "Is there a mobile app?",
    answer: "Sed consectetur quam id neque fermentum accumsan. Praesent luctus vestibulum dolor, ut condimentum urna vulputate eget. Cras in fringilla lectus."
  },
  {
    question: "What about other Chromium browsers?",
    answer: "Chromium is the open-source engine developed by Google that powers the vast majority of modern web browsers. Because they share the same foundational engine, they all support Chrome extensions and offer rapid page speeds. However, different browsers tweak the engine to focus on distinct user needs."
  }
];

export default function FAQ() {
  return (
    <section className="faq-section container">
      
      
      <div className="faq-intro">
        <h2>Frequently Asked Questions</h2>
        <p>Here are some of our FAQs. If you have any other questions you'd like answered please feel free to email us.</p>
      </div>

      
      <div className="accordion-wrapper">
        {FAQ_DATA.map((item, index) => (
          <FAQItem 
            key={index} 
            question={item.question} 
            answer={item.answer} 
          />
        ))}
      </div>

      
      <div className="faq-cta-box">
        <a href="#" className="btn btn-blue">More Info</a>
      </div>

    </section>
  );
}

// Child helper sub-component managing its individual expansion state
function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
      <button 
        className="accordion-trigger" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        <svg 
          className="arrow-icon" 
          xmlns="http://w3.org" 
          width="18" 
          height="12"
        >
          <path 
            className="arrow-path"
            fill="none" 
            stroke="#5267DF" 
            strokeWidth="3" 
            d="M1 1l8 8 8-8"
          />
        </svg>
      </button>

      {/* Short-circuit evaluation layout: Only displays markup panel block if state flag is true */}
      {isOpen && (
        <div className="accordion-content">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}
