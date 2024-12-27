import React from "react";
import "../ProductPackagingSec.css"; // Add CSS here
import Article1 from '../images/Home/folding-carton-boxes.webp.png';
import Article2 from '../images/Home/corrugated-boxes.webp.png';
import Article3 from '../images/Home/rigid-boxes.webp.png';
import Article4 from '../images/Home/box-packaging-inserts.webp.png';
import Article5 from '../images/Home/paper-shopping-bags.webp.png';
import Article6 from '../images/Home/reusable-bags.webp.png';
import Article7 from '../images/Home/mailer-bags.webp.png';
import Article8 from '../images/Home/flexible-pouches.webp.png';
import Article9 from '../images/Home/tin-containers.webp.png';
import Article10 from '../images/Home/pop-displays.webp.png';
import Article11 from '../images/Home/stickers-and-labels.webp.png';
import Article12 from '../images/Home/tissue-paper-and-liners.webp.png';
import Article13 from '../images/Home/packing-tape.webp.png';
import Article14 from '../images/Home/card-inserts.webp.png';



const ProductPackagingSec = () => {
  return (
    <div className="custom-product-packaging-wrapper">
      {/* First Container with Heading, Description, and Button */}
      <div className="custom-container my-5">
        <div className="row">
          {/* Left Column with Heading and Description */}
          <div className="col-8">
            <h2 className="custom-section-heading">One for all solution, for custom printed packaging</h2>
            <p className="custom-section-description">
              Get everything custom packaging your business needs all in one place.
            </p>
          </div>

          {/* Right Column with Button */}
          <div className="col-4 d-flex align-items-center justify-content-end">
            <button className="custom-section-button">Browse full catalog</button>
          </div>
        </div>
      </div>

      {/* Second Container with Image Boxes */}
      <div className="custom-container my-5">
        <div className="row">
          {/* First Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article1} className="custom-img-fluid" alt="Image 1" />
              <h4 className="custom-image-heading">Heading 1</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Second Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article2} className="custom-img-fluid" alt="Image 2" />
              <h4 className="custom-image-heading">Heading 2</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Third Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article3} className="custom-img-fluid" alt="Image 3" />
              <h4 className="custom-image-heading">Heading 3</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Fourth Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article4} className="custom-img-fluid" alt="Image 4" />
              <h4 className="custom-image-heading">Heading 4</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>
        </div>
      </div>



       {/* Second Container with Image Boxes */}
       <div className="custom-container ">
        <div className="row">
          {/* First Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article5} className="custom-img-fluid" alt="Image 1" />
              <h4 className="custom-image-heading">Heading 1</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Second Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article6} className="custom-img-fluid" alt="Image 2" />
              <h4 className="custom-image-heading">Heading 2</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Third Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article7} className="custom-img-fluid" alt="Image 3" />
              <h4 className="custom-image-heading">Heading 3</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Fourth Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article8} className="custom-img-fluid" alt="Image 4" />
              <h4 className="custom-image-heading">Heading 4</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>
        </div>
      </div>



       {/* Second Container with Image Boxes */}
       <div className="custom-container">
        <div className="row">
          {/* First Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article9} className="custom-img-fluid" alt="Image 1" />
              <h4 className="custom-image-heading">Heading 1</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Second Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article10} className="custom-img-fluid" alt="Image 2" />
              <h4 className="custom-image-heading">Heading 2</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Third Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article11} className="custom-img-fluid" alt="Image 3" />
              <h4 className="custom-image-heading">Heading 3</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Fourth Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article12} className="custom-img-fluid" alt="Image 4" />
              <h4 className="custom-image-heading">Heading 4</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Second Container with Image Boxes */}
      <div className="custom-container">
        <div className="row">
          {/* First Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article13} className="custom-img-fluid" alt="Image 1" />
              <h4 className="custom-image-heading">Heading 1</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Second Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article14} className="custom-img-fluid" alt="Image 2" />
              <h4 className="custom-image-heading">Heading 2</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div>

          {/* Third Column with Image Box */}
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box-vv text-center">
              {/* <img src={Article11} className="custom-img-fluid" alt="Image 3" /> */}
              <h4 className="custom-image-heading-vv">Looking for something else? We can help.</h4>
              <button className="custom-section-button-vv">Request a custom quote</button>
            </div>
          </div>

          {/* Fourth Column with Image Box
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 custom-col-img">
            <div className="custom-image-box text-center">
              <img src={Article12} className="custom-img-fluid" alt="Image 4" />
              <h4 className="custom-image-heading">Heading 4</h4>
              <p className="custom-image-description">Standard cardstock boxes made from thin, flexible paperboard.</p>
            </div>
          </div> */}
        </div>
      </div>





    </div>
  );
};

export default ProductPackagingSec;
