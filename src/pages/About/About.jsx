import React from "react";
import hero from "../../assets/home/hero/hero.webp";
import Hero from "../../components/ui/Hero";
import aboutbg from "../../assets/about/chef.webp";
import logo from "../../assets/about/logo.png";
import PageTransition from "../../components/common/PageTransition";
import AboutStorySection from "./AboutStorySection";
import About1 from "./About1";
import About2 from "./About2";
import PromoSection from "../../components/ui/PromoSection";

const About = () => {
  return (
    <>
      <PageTransition>
        <Hero
          bgImage={hero}
          title={"About"}
          subtitle={"Excellence in every detail"}
        />
        <AboutStorySection />
        <About1 />
        <About2 />
        <PromoSection
          bgImage={aboutbg}
          title={"Master Class from our Chef"}
          desc={
            "It’s a revolution in fine dining where chefs iuse nio chemistry to create new and exotic dishes."
          }
          centered // centers all text + image
          headingColor="text-[#D4A74E]"
          logo={logo}
        />
      </PageTransition>
    </>
  );
};

export default About;
