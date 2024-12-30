import React, { useState } from "react";
import "../ServicesSection.css";  // Make sure to include your custom CSS for styling
import Brand from '../images/Brand Identity Design.png';
import Digital from '../images/Digital Design Services.png';
import Character from '../images/Illustration & Character Design.png';
import Packaging from '../images/Packaging Design & Development.png';




const App = () => {
  const [activeTab, setActiveTab] = useState("tab1");

  const tabs = [
    { id: "tab1", label: "Consultation" },
    { id: "tab2", label: "Design" },
    { id: "tab3", label: "Prototype" },
    { id: "tab4", label: "Production" },
    { id: "tab5", label: "Logistic" },
    { id: "tab6", label: "Optimize" },
  ];

  const content = {
    tab1: [
      { 
        title: "Brand Identity Design", 
        icon: Brand, 
        description: "This comprises everything from logo design to character and mascot creation to illustration and stationery design in visual brand communication."
      },
      { 
        title: "Digital Design Services", 
        icon: Digital, 
        description: "Such activities include web designs, images designed specifically for Amazon product photography, and print designs for marketing materials like brochures and flyers."
      },
      { 
        title: "Packaging Design & Development", 
        icon: Packaging,
        description: "The focus here will be on designing and creating effective packaging solutions including structural design, graphic design for packaging, and selection of suitable materials."
      },
      { 
        title: "Illustration & Character Design", 
        icon: Character, 
        description: "This focuses on creating unique and catchy visual pieces-including illustrations, characters, and mascots-that can be used across various marketing and branding materials."
      },
    ],
    tab2: [
      { title: "Design Concept", icon: "path/to/your/design-concept-icon.png" },
      { title: "3D Modeling", icon: "path/to/your/3d-modeling-icon.png" },
      { title: "Graphic Design", icon: "path/to/your/graphic-design-icon.png" },
      { title: "Brand Identity", icon: "path/to/your/brand-identity-icon.png" },
    ],
    tab3: [
      { title: "Prototyping Techniques", icon: "path/to/your/prototyping-icon.png" },
      { title: "Material Testing", icon: "path/to/your/material-testing-icon.png" },
      { title: "Iterative Designs", icon: "path/to/your/iterative-designs-icon.png" },
      { title: "Proof of Concept", icon: "path/to/your/proof-of-concept-icon.png" },
    ],
    tab4: [
      { title: "Manufacturing Process", icon: "path/to/your/manufacturing-icon.png" },
      { title: "Quality Control", icon: "path/to/your/quality-control-icon.png" },
      { title: "Mass Production", icon: "path/to/your/mass-production-icon.png" },
      { title: "Efficiency Analysis", icon: "path/to/your/efficiency-analysis-icon.png" },
    ],
    tab5: [
      { title: "Logistics Planning", icon: "path/to/your/logistics-planning-icon.png" },
      { title: "Warehousing", icon: "path/to/your/warehousing-icon.png" },
      { title: "Inventory Management", icon: "path/to/your/inventory-management-icon.png" },
      { title: "Shipping Optimization", icon: "path/to/your/shipping-optimization-icon.png" },
    ],
    tab6: [
      { title: "Process Refinement", icon: "path/to/your/process-refinement-icon.png" },
      { title: "Resource Allocation", icon: "path/to/your/resource-allocation-icon.png" },
      { title: "Sustainability Efforts", icon: "path/to/your/sustainability-efforts-icon.png" },
      { title: "Efficiency Upgrades", icon: "path/to/your/efficiency-upgrades-icon.png" },
    ],
  };

  return (
    <div className="services-section">
      <div className="container">
        <h2>Design and Packaging Service Company</h2>
        <p>
          As a leading Design and Packaging Service Company, we offer a comprehensive range of<br/>
          services to help businesses elevate their brands and optimize their products.
        </p>

        {/* Tabs */}
        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? "active-tab" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {content[activeTab].map((item, index) => (
            <div key={index} className="service-box">
              <div className="icon">
                <img src={item.icon} alt={item.title} />  {/* Displaying the custom icon */}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p> {/* Displaying the description */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
