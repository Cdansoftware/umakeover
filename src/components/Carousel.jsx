import React, { useState, useEffect } from "react";
import vid from "../assets/Videos/vid2.mp4";

const Carousel = () => {
  const texts = [
    "Book Your Bridal Makeup",
    "Look Stunning On Your Special Day",
    "HD & Airbrush Makeup Available",
    "Make Your Wedding Memorable",
  ];

  const [currentText, setCurrentText] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <video src={vid} autoPlay loop muted playsInline style={styles.video} />

      {/* Overlay */}
      <div style={styles.overlay}>
        <h1
          key={currentText}
          style={styles.heading}
          className="animate-textFade"
        >
          {texts[currentText]}
        </h1>

        <p style={styles.text}>Professional Bridal & Party Makeup Services</p>

        <button style={styles.button}>Book Now</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    position: "relative",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  overlay: {
    position: "absolute",
    top: "60%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    textAlign: "center",
    color: "white",
    background: "rgba(0,0,0,0.4)",
    padding: "20px 40px",
    borderRadius: "10px",
  },
  heading: {
    fontSize: "3rem",
    marginBottom: "10px",
  },
  text: {
    fontSize: "1.2rem",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "1rem",
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    borderRadius: "5px",
    // cursor: "pointer",
  },
};

export default Carousel;
