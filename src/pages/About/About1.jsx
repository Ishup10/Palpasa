import React from "react";
import aboutimg1 from "../../assets/about/about1.webp";
import aboutimg2 from "../../assets/about/about2.webp";

const About1 = () => {
  return (
    <div className="w-full px-[3%] md:px-[7%] py-20 space-y-24">
      {/* Section 1 */}
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
        {/* Left text */}
        <div className="md:w-1/2 ">
          <h2 className="text-3xl  text-[#355E3B] sm:text-4xl md:text-5xl font-bold text-primary mb-5">
            Quality & Balanced Food
          </h2>
          <p className="text-gray-700 text-base sm:text-lg md:text-xl">
            We ensure every meal is crafted with fresh ingredients and perfect
            nutrition balance, giving you a healthy and delightful dining
            experience every time.
          </p>
        </div>

        {/* Right images */}
        <div className="md:w-1/2 relative flex justify-center md:justify-start">
          <img
            src={aboutimg1}
            alt="Food 1"
            className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 shadow-lg object-cover rounded-lg"
          />
          <img
            src={aboutimg2}
            alt="Food 2"
            className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 shadow-lg object-cover rounded-lg absolute top-10 md:top-16 left-10 md:left-2/3 lg:left-1/2 transform md:-translate-x-1/2"
          />
        </div>
      </div>

      {/* Section 2 (reverse layout) */}
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-20">
        {/* Left images */}
        <div className="md:w-1/2 relative flex justify-center md:justify-start">
          <img
            src={aboutimg1}
            alt="Food 1"
            className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 shadow-lg object-cover rounded-lg"
          />
          <img
            src={aboutimg2}
            alt="Food 2"
            className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 shadow-lg object-cover rounded-lg absolute top-10 md:top-16 left-10 md:left-2/3 lg:left-1/2 transform md:-translate-x-1/2"
          />
        </div>

        {/* Right text */}
        <div className="md:w-1/2">
          <h2 className="text-3xl  text-[#355E3B] sm:text-4xl md:text-5xl font-bold text-primary mb-5">
            Fresh & Delicious
          </h2>
          <p className="text-gray-700 text-base sm:text-lg md:text-xl">
            Our dishes are prepared daily with love and care, ensuring freshness
            and rich flavors in every bite. Taste the difference with our
            wholesome meals.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About1;
