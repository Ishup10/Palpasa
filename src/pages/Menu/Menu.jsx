import React from "react";
import Hero from "../../components/ui/Hero";
import { menuSections } from "../../data/menuData";
import MenuSection from "../../components/common/MenuSection";
import PageTransition from "../../components/common/PageTransition";
import PromoSection from "../../components/ui/PromoSection";
import menu from "../../assets/menu/menu.webp";
import menu1 from "../../assets/menu/menu1.webp";
import hero from "../../assets/home/hero/hero.webp"

const Menu = () => {
  return (
    <>
      <PageTransition>
        <Hero
      bgImage={hero}
      title="Menu"
      subtitle="Taste of Elegance"
      className="text-center"
    />
        {menuSections.map((section) => (
          <MenuSection
            key={section.id}
            title={section.title}
            subtitle={section.subtitle}
            items={section.items}
          />
        ))}
        <PromoSection
          bgImage={menu} // background image
          sideImage={menu1} // left or right image
          title="Reserve Your Table Today"
          desc="Skip the wait and save your favorite seat! Book a table at Palpasa Café, where vibrant flavors, smooth brews, and good vibes are always on the menu."
          buttonText="Reservation"
        />
      </PageTransition>
    </>
  );
};

export default Menu;
