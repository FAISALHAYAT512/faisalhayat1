"use client";
import React from "react";

const Contact = () => {
  return (
    <div>
    
      <div className="p-10 text-center">
        <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
        <p className="text-gray-600 mb-6">
          You can reach me via email at:  
          <span className="font-semibold text-blue-600"> faisalhayath98@gmail.com </span>
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Send Message
        </button>
      </div>
    </div>
  );
};

export default Contact;
