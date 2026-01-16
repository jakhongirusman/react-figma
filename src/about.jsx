import React from "react";

const AboutComp = () => {
  return (
    <div className="about-part">
      <div>
        <img
          style={{ height: "450px", width: "600px" }}
          src="./src/assets/about-image.jpg"
          alt=""
        />
      </div>

      <div
        style={{
          height: "300px",
          width: "400px",
          textAlign: "left",
          marginBottom: "50px",
        }}
      >
        <h1 style={{ marginBottom: "15px" }}>About Us</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis vitae
          doloribus fuga nostrum nihil eveniet tempore, nisi cupiditate sint
          consequatur voluptatibus quos ratione architecto repudiandae magnam
          autem cum odit dolorem aperiam cumque accusamus incidunt. Soluta,
          dicta? Temporibus fringilla vel amet ipsum!
        </p>
        <button
          style={{
            border: "none",
            textDecoration: "underline",
            background: "none",
            fontSize: "20px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          Read More
        </button>
      </div>
    </div>
  );
};

export default AboutComp;
