import React, { useState } from "react";
import Button from "../../components/ui/Button";

const dummyImages = Array.from({ length: 16 }, (_, i) => 
  `https://picsum.photos/400/300?random=${i + 1}`
);


const categories = {
  Spaces: dummyImages.slice(0, 16),
  Moments: dummyImages.slice(4, 16),
  Team: dummyImages.slice(8, 16),
  Cuisine: dummyImages.slice(10, 16),
};

const GalleryGrid = () => {
  const [activeCategory, setActiveCategory] = useState("Spaces");

  return (
    <section className="py-16 px-[5%] md:px-[8%] bg-[#FAF8F5] select-none">
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {Object.keys(categories).map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "primary" : "outline"}
           
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories[activeCategory].map((img, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-2xl group cursor-pointer"
          >
            <img
              src={img}
              alt={`${activeCategory} ${i + 1}`}
              className="w-full h-56 md:h-64 object-cover transform group-hover:scale-110 transition duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GalleryGrid;
