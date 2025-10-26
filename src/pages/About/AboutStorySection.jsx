import React from "react";
import Button from "../../components/ui/Button";
import aboutImg from "../../assets/about/about.jpg";

const AboutStorySection = () => {
  return (
    <section className="py-16 md:py-24 px-[3%] md:px-[7%] bg-white text-darkbg">
      {/* 🖼️ Image + Text Row */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-12">
        <div className="flex-1 w-full">
          <img
            src={aboutImg}
            alt="Our Story"
            className="rounded-2xl w-full h-[250px] md:h-[600px] lg:h-[450px] shadow-lg object-cover"
          />
        </div>

        <div className="flex-1">
          <h2 className="text-3xl text-[#355E3B] md:text-4xl lg:text-5xl font-secondary font-semibold leading-[200%] tracking-[0.01em] ">
            Our Story
          </h2>
          <p className="text-lg md:text-xl font-primary font-medium leading-[200%] tracking-[0.01em] mb-8">
            Our story is one of passion and refinement, where each dish is a
            carefully curated masterpiece. Elegance graces every detail,
            inviting you into a world where exquisite flavors and sophisticated
            ambiance harmonize, creating an unforgettable dining experience.
            Welcome to the epitome of gastronomic delight.
          </p>
        </div>
      </div>

      {/* 🧭 Divider + Button Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6">
        {/* Divider Line */}
        <div className="flex-1 min-w-[150px] h-[2px] border-b-2 border-[#355E3B]" />

        {/* Button */}
        <Button variant="outline" className="whitespace-nowrap">
          About Us
        </Button>
      </div>
    </section>
  );
};

export default AboutStorySection;
