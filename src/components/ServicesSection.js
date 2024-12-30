import React, { useState } from "react";
import "../ServicesSection.css";
import { FaBox, FaPaintBrush, FaWrench, FaShippingFast, FaCogs } from "react-icons/fa";  // Importing icons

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
      { title: "Packaging Audit", icon: <FaBox /> },
      { title: "Packaging Strategy", icon: <FaPaintBrush /> },
      { title: "Cost Optimization", icon: <FaWrench /> },
      { title: "Supply Chain Optimization", icon: <FaShippingFast /> },
    ],
    tab2: [
      { title: "Design Concept", icon: <FaPaintBrush /> },
      { title: "3D Modeling", icon: <FaWrench /> },
      { title: "Graphic Design", icon: <FaBox /> },
      { title: "Brand Identity", icon: <FaBox /> },
    ],
    tab3: [
      { title: "Prototyping Techniques", icon: <FaWrench /> },
      { title: "Material Testing", icon: <FaCogs /> },
      { title: "Iterative Designs", icon: <FaPaintBrush /> },
      { title: "Proof of Concept", icon: <FaBox /> },
    ],
    tab4: [
      { title: "Manufacturing Process", icon: <FaWrench /> },
      { title: "Quality Control", icon: <FaCogs /> },
      { title: "Mass Production", icon: <FaShippingFast /> },
      { title: "Efficiency Analysis", icon: <FaCogs /> },
    ],
    tab5: [
      { title: "Logistics Planning", icon: <FaShippingFast /> },
      { title: "Warehousing", icon: <FaBox /> },
      { title: "Inventory Management", icon: <FaCogs /> },
      { title: "Shipping Optimization", icon: <FaShippingFast /> },
    ],
    tab6: [
      { title: "Process Refinement", icon: <FaCogs /> },
      { title: "Resource Allocation", icon: <FaBox /> },
      { title: "Sustainability Efforts", icon: <FaWrench /> },
      { title: "Efficiency Upgrades", icon: <FaCogs /> },
    ],
  };

  return (
    <div className="services-section">
        <div className="container">

      <h2>Services that meet your packaging needs</h2>
      <p>
        Our <strong>360 Design Packaging approach</strong> delivers all the services you need to
        create the best packaging<br/> solutions your products and business need in
        order to achieve <strong>total packaging success.</strong>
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
            <div className="icon">{item.icon}</div>  {/* Displaying the icon */}
            <h3>{item.title}</h3>
            <p>Details about {item.title}</p>
          </div>
        ))}
      </div>
    </div>
    </div>

  );
};

export default App;
