import React from "react";

const TestimComp = () => {
  return (
    <div className="testimonial">
      <h1 style={{ fontSize: "50px" }}>Testimonial</h1>
      <div
        style={{
          display: "flex",
          justifyContent: "space-evenly",
        }}
      >
        <div className="testimonial-content">
          <div>
            <img src="./src/assets/james.svg" alt="img" />
          </div>
          <div>
            <h1>James Passaquindici Arcand</h1>
            <p>
              Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit ut{" "}
              <br />
              aliquam, purus sit amet luctus venenatis
            </p>
          </div>
          <div>
            <img src="./src/assets/abram.svg" alt="img" />
          </div>
          <div>
            <h1>Abram Schleifer</h1>
            <p>
              Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit ut{" "}
              <br />
              aliquam, purus sit amet luctus venenatis
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimComp;
