import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import clx from "classnames";

const PromoSection = ({
  bgImage,
  sideImage,
  logo, // 🆕 logo prop
  title,
  desc,
  buttonText,
  link,
  reverse,
  centered = false,
  headingColor = "text-white",
}) => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-20 md:py-28 text-white"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/50" /> {/* overlay */}

      <div
        className={clx(
          "relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 px-[5%]",
          {
            "md:flex-row-reverse": reverse,
            "justify-center text-center": centered,
          }
        )}
      >
        {/* === Image (optional) === */}
        {sideImage && (
          <motion.div
            initial={{ opacity: 0, x: reverse ? 100 : -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className={clx("w-full md:w-1/2 flex justify-center", {
              "md:w-auto": centered,
            })}
          >
            <img
              src={sideImage}
              alt="Promo"
              className="shadow-lg w-full max-w-md object-cover h-[320px]"
            />
          </motion.div>
        )}

        {/* === Text / Logo Content === */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
          className={clx("w-full md:w-1/2", {
            "text-center md:text-center flex flex-col items-center": centered,
            "text-center md:text-left": !centered,
          })}
        >
          {/* 🆕 Logo (optional) */}
          {logo && (
            <motion.img
              src={logo}
              alt="Logo"
              className="w-24  mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            />
          )}

          <h2
            className={clx(
              "font-secondary text-3xl md:text-4xl font-bold mb-4 leading-tight",
              headingColor
            )}
          >
            {title}
          </h2>

          <p className="text-base md:text-lg mb-6 leading-relaxed max-w-lg mx-auto md:mx-0 text-[#eeeeeed0]">
            {desc}
          </p>

          {buttonText && <Button variant="primary">{buttonText}</Button>}
        </motion.div>
      </div>
    </section>
  );
};

PromoSection.propTypes = {
  bgImage: PropTypes.string,
  sideImage: PropTypes.string,
  logo: PropTypes.string, // 🆕 added logo prop type
  title: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  buttonText: PropTypes.string,
  link: PropTypes.string,
  reverse: PropTypes.bool,
  centered: PropTypes.bool,
  headingColor: PropTypes.string,
};

export default PromoSection;
