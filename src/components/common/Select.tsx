import React from "react";

interface SelectProps {
  label: string;
  name: string;
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  errors: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  name,
  id,
  value,
  onChange,
  options,
  errors,
}) => {
  return (
    <div>
      <label className="text-sm capitalize">{label}</label>
      <select
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        className={`border ${errors && "border-2 border-red-500"} rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-primary-color/20 focus:border-primary-color transition-all bg-white`}
      >
        <option value="">Select {label}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {errors && <p className="text-red-500 text-sm">{errors}</p>}
    </div>
  );
};
