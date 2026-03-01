import React from "react";
import Img from "../assets/images.jpg";
import Head from "../components/Heading";

const Testimonial = () => {

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Bridal Client",
      image: Img,
    },
    {
      name: "Anjali Verma",
      role: "Hair Spa Client",
      image: Img,
    },
    {
      name: "Riya Kapoor",
      role: "Makeup Client",
      image: Img,
    },
  ];

  return (
    <section className="text-white body-font bg-gradient-to-r from-pink-100 via-rose-100 to-pink-200">
      <div className="container px-5 py-10 mx-auto">
        <Head heading="We Make ready you" />

        <div className="flex flex-wrap -m-4">
          {testimonials?.map((item, i) => (
            <div key={i} className="lg:w-1/3 lg:mb-0 mb-6 p-4">
              <div className="h-full text-center">
                <img
                  alt="testimonial"
                  className=" mb-8 object-cover object-center rounded-full inline-block border-2 border-gray-200 bg-gray-100"
                  src={item.image}
                />
                <span className="inline-block h-1 w-10 rounded bg-indigo-500 mt-6 mb-4"></span>
                <h2 className="text-gray-900 font-medium title-font tracking-wider text-sm">
                  {item.name}
                </h2>
                <p className="text-gray-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
