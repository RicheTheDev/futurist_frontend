import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import StatsCards from '../../components/dashboard/StatsCards';
import CoursesProgress from '../../components/dashboard/CoursesProgress';
import EventsList from '../../components/dashboard/EventsList';
import RecentActivity from '../../components/dashboard/RecentActivity';

const ParticipantDashboard = ({ user = { first_name: 'Marie', last_name: 'Dupont', role: { value: 'Participant' } } }) => {
  return (
    <DashboardLayout user={user}>
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-4 sm:p-6 text-white mb-6 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl sm:text-2xl font-bold mb-2">Bonjour, {user.first_name} !</h2>
            <p className="opacity-90 text-sm sm:text-base">Vous avez 3 cours en cours et 2 tâches à compléter aujourd'hui.</p>
          </div>
          <button className="bg-white text-indigo-600 px-4 sm:px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition">
            Voir mes cours
          </button>
        </div>
      </div>
      
      <StatsCards />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <CoursesProgress />
        <EventsList />
      </div>
      
      <RecentActivity />
    </DashboardLayout>
  );
};

export default ParticipantDashboard;