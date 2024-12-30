import React from 'react';
import '../Banner Sec.css'; // Ensure to import the CSS file
import bannerimg from "../images/Home/bg123 2.png";

const BannerSection = () => {
  return (
    <section className="how-it-works">
      <div className="container">
        <section className="banner-section row align-items-center">
          {/* Left side content */}
          <div className="col-lg-6 banner-content text-white">
            <h1>Premier Design And<br /> Packaging Solutions</h1>
             
            <p>
            Make your brand stand out with visually stunning design and packaging service. Create enduring box experiences that strengthen your brand.
            </p>
            <button data-bs-toggle="modal" data-bs-target="#popupForm" className="banner-button">Request a Quote</button> 
            <button data-bs-toggle="modal" data-bs-target="#popupForm" className="banner-button-v2">Choose Packaging style</button>
          </div>

          {/* Right side image */}
          {/* <div className="col-lg-6 banner-image">
            <img src={bannerimg} alt="App Design" className="img-fluid" />
          </div> */}
        </section>
      </div>
    </section>
  );
};

export default BannerSection;
 