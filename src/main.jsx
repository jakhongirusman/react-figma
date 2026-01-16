import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import NavbarComp from "./navbar";
import BodyComponent from "./opacity-body";
import ServicesComp from "./services";
import AboutComp from "./about";
import OurProjectsComp from "./our-prts";
import FurnituresComp from "./furnitures";
import TestimComp from "./testimonial";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NavbarComp />
    <BodyComponent />
    <ServicesComp />
    <AboutComp />
    <OurProjectsComp />
    <FurnituresComp />
    <TestimComp />
  </StrictMode>
);
