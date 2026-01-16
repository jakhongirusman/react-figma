import React from "react";

const ServicesComp = () => {
  return (
    <div style={{ height: "380px", padding: "40px" }}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <h1>Our Services</h1>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
        }}
      >
        <div className="services">
          <img
            className="icon-services"
            src="./src/assets/planning.svg"
            alt="image"
          />
          <h3>Planning</h3>
          <p>Lorem ipsum dolor sit amet consectetur.</p>
        </div>
        <div className="services">
          <img
            className="icon-services"
            src="./src/assets/interior.svg"
            alt="image"
          />
          <h3>Interior</h3>
          <p>Lorem ipsum dolor sit amet consectetur.</p>
        </div>
        <div className="services">
          <img
            className="icon-services"
            src="./src/assets/exterior.svg"
            alt="image"
          />
          <h3>Exterior</h3>
          <p>Lorem ipsum dolor sit amet consectetur.</p>
        </div>
      </div>
    </div>
  );
};

export default ServicesComp;
