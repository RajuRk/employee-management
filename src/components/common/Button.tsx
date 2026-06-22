import React from "react";

export interface ButtonProps {
  label?: string;
  type?: "submit" | "reset" | "button";
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ label, type, onClick }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-[#2563eb] w-full text-white px-4 py-2 rounded-md"
    >
      {label}
    </button>
  );
};
