import React from 'react';

const CoursesProgress = () => {
  const courses = [
    { name: "Introduction au Marketing Digital", progress: 75, color: "indigo" },
    { name: "Développement Web Avancé", progress: 45, color: "green" },
    { name: "Gestion de Projet Agile", progress: 90, color: "yellow" },
    { name: "Data Science Fondamentaux", progress: 30, color: "purple" }
  ];

  return (
    <div className="bg-white rounded-xl shadow p-4 sm:p-6 lg:col-span-2">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-lg font-bold text-gray-800">Progression des cours</h3>
        <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option>Ce mois-ci</option>
          <option>Ce trimestre</option>
          <option>Cette année</option>
        </select>
      </div>
      
      <div className="space-y-4">
        {courses.map((course, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>{course.name}</span>
              <span>{course.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`bg-${course.color}-600 h-2 rounded-full`} 
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesProgress;