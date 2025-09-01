// CustomButton.jsx
import React from "react";

export const Button = ({ text, onClick}) => {
  return (
    <button
      onClick={onClick}
      type="submit"
      className=""
    >
      {text}
    </button>
  );
};
