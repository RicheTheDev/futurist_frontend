import React from 'react';
import { FaBook, FaClock, FaCheckCircle, FaCertificate } from 'react-icons/fa';

const StatsCards = () => {
  const stats = [
    {
      title: "Cours en cours",
      value: "3",
      icon: <FaBook className="text-xl" />,
      color: "indigo",
      link: "Voir tous les cours"
    },
    {
      title: "Heures étudiées",
      value: "24.5",
      icon: <FaClock className="text-xl" />,
      color: "green",
      link: "Voir la progression"
    },
    {
      title: "Tâches complétées",
      value: "12/15",
      icon: <FaCheckCircle className="text-xl" />,
      color: "yellow",
      link: "Voir les tâches"
    },
    {
      title: "Certificats",
      value: "2",
      icon: <FaCertificate className="text-xl" />,
      color: "purple",
      link: "Voir les certificats"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">{stat.title}</p>
              <h3 className="text-xl sm:text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-full bg-${stat.color}-100 text-${stat.color}-600`}>
              {stat.icon}
            </div>
          </div>
          <div className={`mt-4 text-sm text-${stat.color}-600 font-medium`}>
            <a href="#" className="hover:underline">{stat.link}</a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;