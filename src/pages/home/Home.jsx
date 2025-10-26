import React from "react";
import Hero from "./HomeHero";
import AboutPreview from "./AboutPreview";
import roomImg from "../../assets/home/hero/room.webp";
import PromoSection from "../../components/ui/PromoSection";
import PageTransition from "../../components/common/PageTransition";
import HomeHero from "./HomeHero";

const Home = () => {
  return (
    <>
    <PageTransition >
      <HomeHero />
      <AboutPreview />
      <PromoSection
        bgImage={roomImg} 
        sideImage={roomImg} 
        title="Book Your Stay with Us"
        desc="Plan a relaxing escape at Hotel Palpasa. Reserve your room in advance and enjoy thoughtful comforts, serene surroundings, and friendly hospitality."
        buttonText="Reservation"
        
        
      />
      </PageTransition>
    </>
  );
};

export default Home;
