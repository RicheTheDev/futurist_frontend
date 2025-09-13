import React from 'react';

const EventsList = () => {
  const events = [
    { 
      day: "15", 
      month: "MAI", 
      title: "Examen final", 
      description: "Marketing Digital - 10h00",
      color: "indigo"
    },
    { 
      day: "18", 
      month: "MAI", 
      title: "Session de mentorat", 
      description: "Développement Web - 14h30",
      color: "green"
    },
    { 
      day: "20", 
      month: "MAI", 
      title: "Date limite projet", 
      description: "Gestion de Projet - 23h59",
      color: "yellow"
    },
    { 
      day: "22", 
      month: "MAI", 
      title: "Webinaire", 
      description: "Data Science - 18h00",
      color: "purple"
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-lg font-bold text-gray-800">Événements à venir</h3>
        <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
          Voir tout
        </button>
      </div>
      
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className={`bg-${event.color}-100 text-${event.color}-800 p-2 rounded-lg text-center min-w-[3rem]`}>
              <div className="font-bold">{event.day}</div>
              <div className="text-xs">{event.month}</div>
            </div>
            <div>
              <h4 className="font-medium text-sm sm:text-base">{event.title}</h4>
              <p className="text-xs sm:text-sm text-gray-500">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsList;