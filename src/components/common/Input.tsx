import React, { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

interface InputProps {
  label?: string;
  name: string;
  type: string;
  placeholder: string;
  value?: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errors?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  errors,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mb-3 relative">
      <label className="text-sm capitalize">{label}</label>
      <input
        type={type === "password" ? (showPassword ? "text" : "password") : type}
        name={name}
        {...(type !== "file" && { value })}
        onChange={onChange}
        placeholder={placeholder}
        className={`border ${errors && "border-2 border-red-500"} rounded-md p-2 w-full`}
      />
      {type === "password" && (
        <button
          type="button"
          className="absolute right-3 top-3"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? (
            <IoMdEye className="w-5 h-5" />
          ) : (
            <IoMdEyeOff className="w-5 h-5" />
          )}
        </button>
      )}
      {errors && <p className="text-red-500 text-sm">{errors}</p>}
    </div>
  );
};
