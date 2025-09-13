import React, { useContext } from 'react';
import { FaHome, FaBook, FaCalendarAlt, FaTasks, FaChartLine, FaCertificate, FaCog, FaSignOutAlt, FaGraduationCap, FaTimes } from 'react-icons/fa';
import LogoutButton from '../common/LogoutButton';
import { AuthContext } from '../../contexts/AuthContext';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user } = useContext(AuthContext); // ⚡ Récupération de l'utilisateur connecté

  if (!user) return null; // ⚡ Évite les erreurs si user n'est pas encore chargé

  return (
    <>
      {/* Overlay pour mobile */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300 ${
          sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
      />
      
      {/* Sidebar */}
      <div 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-indigo-800 text-white transition-transform duration-300 ease-in-out shadow-lg lg:static lg:z-auto lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 border-b border-indigo-700">
            <div className="flex items-center space-x-3">
              <FaGraduationCap className="text-2xl" />
              <span className="text-xl font-bold">TechFuturists</span>
            </div>
            <button 
              className="text-white focus:outline-none lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <FaTimes />
            </button>
          </div>
          
          {/* User Profile */}
         {/* User Profile */}
            <div className="user-info p-4 flex items-center space-x-3 border-b border-indigo-700">
              <div className="relative">
                {/* Avatar généré avec initiales */}
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm border-2 border-white">
                  {user.first_name[0].toUpperCase()}{user.last_name[0].toUpperCase()}
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
              </div>
              <div>
                <div className="font-medium">{user.first_name} {user.last_name}</div>
                <div className="text-xs text-indigo-200">{user.role}</div>
              </div>
            </div>
          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <div className="space-y-1 px-2">
              <a href="#" className="flex items-center space-x-3 px-4 py-3 bg-indigo-700 rounded-lg text-white">
                <FaHome />
                <span>Tableau de bord</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition">
                <FaBook />
                <span>Mes ressources</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition">
                <FaBook />
                <span>Mes rapports</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition">
                <FaCalendarAlt />
                <span>Calendrier</span>
                <span className="ml-auto bg-red-500 text-xs px-2 py-0.5 rounded-full">3</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition">
                <FaTasks />
                <span>Tâches</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition">
                <FaChartLine />
                <span>Progression</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition">
                <FaCertificate />
                <span>Certificats</span>
              </a>
            </div>
          </nav>
          
          {/* Bottom Section */}
          <div className="p-4 border-t border-indigo-700">
            <a href="#" className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition">
              <FaCog />
              <span>Paramètres</span>
            </a>
            <LogoutButton className="flex items-center space-x-3 px-4 py-3 hover:bg-indigo-700 rounded-lg text-indigo-100 hover:text-white transition w-full text-left" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
