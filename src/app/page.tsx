"use client";
import React from "react";

const HomePage = () => {
  return (
    <div>
    
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-10">
        <div className="bg-white shadow-lg rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6">
          {/* Photo */}
          <img
            src="/faisal.jpg"  
            alt="My Photo"
            className="w-40 h-40 rounded-full object-cover border-4 border-blue-500"
          />

          {/* Text */}
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-800">
              Hi, I’m <span className="text-blue-600">Faisal</span>
            </h1>
            <p className="text-gray-600 mt-3 text-lg">
              I’m a Next.js Developer. I build modern and responsive websites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
