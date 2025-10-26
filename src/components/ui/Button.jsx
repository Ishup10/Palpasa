import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";

/**
 * Reusable Button Component
 *
 * Props:
 * - variant: "primary" | "secondary" | "outline"
 * - size: "sm" | "md" | "lg"
 * - children: Button text
 * - className: Extra custom classes
 * - onClick: Click handler
 */

const Button = ({
  variant = "primary",
  size = "md",
  children,
  className,
  onClick,
  ...props
}) => {
  // Base button styles
  const baseStyles =
    "font-primary  transition duration-200 focus:outline-none";

  // Variants (color styles)
  const variantStyles = {
    primary: "bg-[#355E3B] text-white hover:bg-opacity-90",
    secondary: "bg-white text-primary hover:bg-opacity-90",
    outline: "bg-transparent border-2 border-[#355E3B] text-[#1f2122] font-medium hover:bg-white hover:text-primary",
  };

  // Sizes
  const sizeStyles = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-8 py-3 text-lg",
  };

  // Combine styles
  const classes = clsx(baseStyles, variantStyles[variant], sizeStyles[size], className);

  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary", "outline"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  onClick: PropTypes.func,
};

export default Button;
