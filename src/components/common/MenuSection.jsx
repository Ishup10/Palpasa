import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const MenuSection = ({ title, subtitle, items }) => {
  return (
    <section className="py-8 md:py-16 px-[3%] md:px-[7%]">
      {/* 🏷️ Header */}
      <div className="flex flex-row items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-secondary text-primary mb-2">
            {title}
          </h2>
          <p className="text-darkbg/70 max-w-[200px] md:max-w-[300px] font-primary">
            {subtitle}
          </p>
        </div>
        <div>
          <Button variant="primary">See All</Button>
        </div>
      </div>

      {/* 🧩 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="rounded-2xl overflow-hidden transition hover:shadow-xl"
            style={{
              boxShadow: "0px 4px 30px 0px #0000000D",
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            {/* 🖼️ Image Wrapper */}
            <div className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover"
              />

              {/* 🌫️ Frosted Info Row (overlay on image bottom) */}
              <div className="absolute bottom-0 left-0 right-0 px-4 py-3 
                              bg-white/70 backdrop-blur-xs 
                              flex flex-row items-center justify-between
                              ">
                {Object.entries(item.icons).map(([key, svg], idx) => (
                  <div key={idx} className="flex flex-row items-center gap-2">
                    <span
                      className="flex-shrink-0 items-center justify-center"
                      dangerouslySetInnerHTML={{ __html: svg }}
                    />
                    <p className="font-primary font-semibold text-base leading-none text-[#046E1B]">
                      {item[key]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 📛 Item Name */}
            <div className="p-5 h-24 flex items-center">
              <h2 className="font-primary font-semibold text-[1.75rem] md:text-[2rem] leading-none text-[#4C3C2E]">
                {item.name}
              </h2>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
