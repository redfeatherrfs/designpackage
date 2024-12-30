import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../DoubleImage.css"; // Custom styling
import service1 from "../images/Home/Background+Shadow.png";
import service2 from "../images/Home/Background+Shadow-1.png";

const DoubleImage = () => {
  const services = [
    {
      heading: (
        <>
          Packaging in an eco-friendly fashion is to limit the harm to our environment in terms of waste and conservation of resources.
        </>
      ), // Using JSX to handle <br />
      subheading: "Reduced Environmental Impact", // Subheading for the first service
      image: service1,
      buttonText: "Browse products", // Dynamic button text
    },
    {
      heading: (
        <>
          Adopting green packaging proportionately enhances brand image because it signifies a commitment to sustainability and appeals to environmentally aware consumers.
        </>
      ), // Using JSX to handle <br />
      subheading: "Enhances Brand Image", // Subheading for the second service
      image: service2,
      buttonText: "Learn how we do it", // Dynamic button text
    },
  ];

  return (
    <div className="creative-services-section">
      {/* Row 1: Centered Heading and Subheading */}
      <div className="container">
      <div className="row">
        <div className="col-12 text-left"> {/* Aligning to the left */}
          <h2 className="section-heading">
            Let’s create a sustainable future together
          </h2>
          <p className="section-description">
            Grow your business with eco-friendly alternatives to packaging.
          </p>
        </div>
      </div>

      {/* Row 2: Left and Right Image Layout */}
      <div className="row mt-4">
        {services.map((service, index) => (
          <div className="col-md-6 text-center" key={index}>
            <div className="vv-service-card">
              <img src={service.image} alt={service.subheading} className="img-fluid" />
              <div className="service-content">
                <h4 className="service-subheading-vv">{service.subheading}</h4> {/* Subheading for each service */}
                <h3 className="service-heading-vv">{service.heading}</h3> {/* Heading for each service */}
                <button className="service-button-vv">{service.buttonText}</button> {/* Dynamic Button Text */}
              </div>
            </div>
          </div>
          
        ))}
      </div>
    </div>
    </div>

  );
};

export default DoubleImage;
