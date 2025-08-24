"use client";
import React from "react";

const ProjectsPage = () => {
  return (
    <div>
      
      <div className="p-10 text-center">
        <h1 className="text-3xl font-bold mb-4">My Projects</h1>
        <ul className="space-y-4">
          <li className="bg-gray-100 p-4 rounded-lg shadow">
            🚀 Portfolio Website with Next.js
          </li>
          <li className="bg-gray-100 p-4 rounded-lg shadow">
            📱 React Native Mobile App
          </li>
          <li className="bg-gray-100 p-4 rounded-lg shadow">
            🛒 E-commerce Store with Tailwind + Next.js
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProjectsPage;
