import React from "react";
import { Link } from "react-router-dom";

const Button = ({ onClick, title, icon, link, className = "", ...props }) => {
  if (link) {
    return (
      <Link to={link} onClick={onClick} className={`${className}`}>
        {icon}
        {title}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${className}`} {...props}>
      {icon}
      {title}
    </button>
  );
};

export default Button;
