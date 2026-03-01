import React from "react";
import Carousel from "../components/Carousel";
import Leftimg from "../components/Leftimg";
import Testimonial from "../components/Testimonial";
import Rightimg from "../components/Rightimg";
import Circletestimonial from "../components/Circletestimonial";

const Home = () => {
  return (
    <div>
      <Carousel />
      <Circletestimonial />
      <Leftimg />
      <Testimonial />
      <Rightimg />
    </div>
  );
};

export default Home;
