import React from "react";
import { NavButton } from "./styles/navStyles";

const NavbarComp = () => (
  <div>
    <div
      style={{
        height: "100px",
        width: "100%",
        backgroundColor: "#FFFFFF",
        boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <img src="./src/assets/Archi-icon.svg" alt="icon" />
      <NavButton>Home</NavButton>
      <NavButton>Projects</NavButton>
      <NavButton>About</NavButton>
      <NavButton>Contact</NavButton>
      <img
        style={{ cursor: "pointer" }}
        src="./src/assets/Vector.png"
        alt="find-icon"
      />
    </div>
  </div>
);

export default NavbarComp;
