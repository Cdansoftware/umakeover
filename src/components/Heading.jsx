import React from "react";

const Heading = ({ heading }) => {
  return (
    <div className="flex flex-col justify-center items-center w-full py-10 mx-auto">
      <h1 className="sm:text-3xl text-2xl font-medium title-font mb-2 text-gray-900">
        {heading}
      </h1>
      <div className="h-1.5 w-[30%] bg-pink-700 rounded mb-2"></div>
    </div>
  );
};

export default Heading;
