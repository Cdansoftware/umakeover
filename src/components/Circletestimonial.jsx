import React from "react";
import Head from "../components/Heading";
import Img from "../assets/images.jpg";

const Circletestimonial = () => {
  const services = [
    { name: "Threading", image: Img },
    { name: "Bleach", image: Img },
    { name: "Waxing", image: Img },
    { name: "Body Polishing", image: Img },
    { name: "Manicure & Pedicure", image: Img },
    { name: "Facial", image: Img },
    { name: "Hair Spa", image: Img },
    { name: "Hair Straightening", image: Img },
    { name: "Hair Smoothing", image: Img },
    { name: "Keratin Treatment", image: Img },
  ];

  return (
    <div className="w-full">
      <Head heading="Book by Category" />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col items-center group"
          >
            <div className="w-36 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shadow-md group-hover:shadow-xl transition duration-300 border-4 border-pink-100 group-hover:border-pink-400">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
            </div>

            <p className="mt-4 text-gray-700 font-medium text-center group-hover:text-pink-600 transition duration-300">
              {service.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Circletestimonial;
