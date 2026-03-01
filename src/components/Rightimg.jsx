import React from "react";
import Img from "../assets/hairspa.jpeg";

const Rightimg = () => {
  return (
    <section className="bg-gradient-to-r from-pink-50 via-white to-pink-100 text-gray-700 body-font">
      <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">

        {/* Text Section */}
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">

          <h1 className="title-font sm:text-4xl text-3xl mb-6 font-bold text-gray-900">
            Nourish Your Hair <br className="hidden lg:inline-block" />
            With Our Luxury Hair Spa
          </h1>

          <p className="mb-6 leading-relaxed text-gray-600">
            Our professional hair spa treatment deeply nourishes your scalp,
            reduces hair fall, controls dandruff, and restores natural shine.
            It repairs damaged hair and provides complete relaxation through
            a soothing head massage.
          </p>

          <ul className="mb-8 space-y-2 text-gray-700">
            <li>✨ Deep nourishment & hydration</li>
            <li>💆‍♀️ Reduces hair fall & strengthens roots</li>
            <li>🌿 Controls dandruff & dryness</li>
            <li>💎 Restores natural shine & softness</li>
            <li>👑 Perfect for pre-bridal hair care</li>
          </ul>

          <div className="flex justify-center md:justify-start">
            <button className="inline-flex text-white bg-pink-600 border-0 py-2 px-6 focus:outline-none hover:bg-pink-700 rounded-lg text-lg transition duration-300 shadow-md">
              Book Appointment
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <img
            className="object-cover object-center rounded-3xl shadow-xl"
            alt="Hair Spa"
            src={Img}
            loading="lazy"
          />
        </div>

      </div>
    </section>
  );
};

export default Rightimg;