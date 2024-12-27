import React from "react";
import "../DoubleImage.css";
import bg1 from "../images/Home/Background+Shadow-1.png";
import bg2 from "../images/Home/Background+Shadow.png";

const DoubleImage = () => {
  return (
    <section className="sustainable-future-section">
      <div className="container">
        <h2 className="section-heading">Let’s create a sustainable future together</h2>
        <p className="section-description">
          Join us in building a world that thrives on sustainability, innovation, and collaboration.
        </p>

        <div className="row align-items-center">
          {/* Left Column */}
          <div className="col-md-6 text-center">
            <div
              className="image-content-box left-box"
              style={{ backgroundImage: `url(${bg1})` }}
            >
              <div className="overlay-content">
                <h3 className="image-heading">Innovative Solutions</h3>
                <p className="content-description">
                  Discover how we implement forward-thinking strategies to drive progress and create a sustainable impact for generations to come.
                </p>
                <button className="btn btn-primary">Learn More</button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="col-md-6 text-center">
            <div
              className="image-content-box right-box"
              style={{ backgroundImage: `url(${bg2})` }}
            >
              <div className="overlay-content">
                <h3 className="image-heading">Empowering Change</h3>
                <p className="content-description">
                  Join us in creating opportunities that empower communities and foster collaboration for a better future.
                </p>
                <button className="btn btn-primary">Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoubleImage;
