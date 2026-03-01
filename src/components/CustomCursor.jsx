import { useEffect, useState } from "react";
import logo from "../assets/cursor.png";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[9999]"
      style={{
        left: position.x - 20,
        top: position.y - 20,
      }}
    >
      <img
        src={logo}
        alt="cursor"
        className="w-10 h-10 object-contain animate-pulse"
      />
    </div>
  );
};

export default CustomCursor;