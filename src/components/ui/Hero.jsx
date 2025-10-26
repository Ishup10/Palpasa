import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";

const Hero = ({ bgImage, title, subtitle, className, overlay }) => {
  return (
    <section
      className={clsx(
        "relative flex items-center justify-center bg-cover bg-[20%_70%] text-white",
        "h-[50vh] md:h-[60vh] select-none",
        className
      )}
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* 🔲 Optional Overlay */}
      {overlay && <div className="absolute inset-0 bg-[#393E4680]" />}

      {/* ✨ Text Content */}
      <div className="relative z-10 text-center px-4">
        <h1
          className={clsx(
            "font-secondary mb-3 bg-gradient-to-b from-[#A0A0A0] via-[#F9F9F9] to-[#A0A0A0] bg-clip-text text-transparent",
            "text-4xl md:text-6xl"
          )}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className={clsx(
              "font-sofia font-normal leading-[100%] tracking-[0em] text-[#EEEEEE]",
              "text-lg md:text-xl max-w-2xl mx-auto"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

// ✅ PropTypes Validation
Hero.propTypes = {
  bgImage: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  className: PropTypes.string,
  overlay: PropTypes.bool,
};

// ✅ Default Props
Hero.defaultProps = {
  subtitle: "",
  className: "",
  overlay: true,
};

export default Hero;
