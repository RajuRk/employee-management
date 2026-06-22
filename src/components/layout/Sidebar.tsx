import React from "react";
import { Navbar } from "../common/Navbar";

export const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-[#1e293b] text-white p-4">
      <div>
        <h1 className="text-xl font-bold">Employee Management</h1>
      </div>
      <Navbar />
    </div>
  );
};
