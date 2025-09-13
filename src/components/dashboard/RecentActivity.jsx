import React from 'react';
import { FaBook, FaCheckCircle, FaCommentAlt, FaCertificate } from 'react-icons/fa';

const RecentActivity = () => {
  const activities = [
    {
      icon: <FaBook />,
      color: "indigo",
      title: "Vous avez terminé un module",
      time: "Aujourd'hui, 10:45",
      description: "Module 3: Stratégies de marketing digital"
    },
    {
      icon: <FaCheckCircle />,
      color: "green",
      title: "Tâche complétée",
      time: "Hier, 16:30",
      description: "Projet: Site web responsive"
    },
    {
      icon: <FaCommentAlt />,
      color: "yellow",
      title: "Nouveau commentaire",
      time: "Hier, 12:15",
      description: "Sur votre devoir de la semaine 4"
    },
    {
      icon: <FaCertificate />,
      color: "purple",
      title: "Certificat obtenu",
      time: "Lundi, 14:00",
      description: "Introduction au HTML/CSS"
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow p-4 sm:p-6 mb-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-lg font-bold text-gray-800">Activité récente</h3>
        <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
          Voir tout
        </button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className={`bg-${activity.color}-100 text-${activity.color}-600 p-2 rounded-full`}>
              {activity.icon}
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h4 className="font-medium text-sm sm:text-base">{activity.title}</h4>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;