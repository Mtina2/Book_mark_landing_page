import React from 'react';

export default function DownloadExtension() {
  return (
    <section className="download" id="download">
      <div className="download-container">
        <h2>Download the extension</h2>
        <p>We’ve got more browsers in the pipeline. Please do let us know if you’ve got a favorite you’d like us to prioritize.</p>
        
        <div className="download-cards">
          {/* Chrome Card */}
          <div className="card card-chrome">
            <img src="images/logo-chrome.svg" alt="Chrome Logo" />
            <h3>Add to Chrome</h3>
            <p>Minimum version 62</p>
            <hr className="bg-dots" />
            <a href="#" className="btn btn-primary">Add & Install Extension</a>
          </div>

          {/* Firefox Card */}
          <div className="card card-firefox">
            <img src="images/logo-firefox.svg" alt="Firefox Logo" />
            <h3>Add to Firefox</h3>
            <p>Minimum version 55</p>
            <hr className="bg-dots" />
            <a href="#" className="btn btn-primary">Add & Install Extension</a>
          </div>

          {/* Opera / Edge Card */}
          <div className="card card-opera">
            <img src="images/logo-opera.svg" alt="Opera Logo" />
            <h3>Add to Opera</h3>
            <p>Minimum version 46</p>
            <hr className="bg-dots" />
            <a href="#" className="btn btn-primary">Add & Install Extension</a>
          </div>
        </div>
      </div>
    </section>
  );
}
