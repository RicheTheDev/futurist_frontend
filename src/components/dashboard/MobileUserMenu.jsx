import React, { useContext } from 'react';
import { FaBell, FaEnvelope, FaCog, FaUser } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import LogoutButton from '../common/LogoutButton';
import { AuthContext } from '../../contexts/AuthContext';

const MobileUserMenu = ({ mobileUserMenuOpen, setMobileUserMenuOpen }) => {
  const { user } = useContext(AuthContext); // ⚡ récupération du user depuis le contexte

  if (!user) return null; // ⚡ empêche les erreurs si l'user n'est pas encore chargé

  return (
    <div 
      className={`fixed inset-0 z-50 transition-opacity ${mobileUserMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      <div 
        className="absolute inset-0 bg-black bg-opacity-50" 
        onClick={() => setMobileUserMenuOpen(false)}
      ></div>
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-lg shadow-xl p-4">
        {/* User Profile */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
            {user.first_name[0].toUpperCase()}{user.last_name[0].toUpperCase()}
          </div>
          <div>
            <div className="font-medium">{user.first_name} {user.last_name}</div>
            <div className="text-xs text-gray-500">{user.role}</div>
          </div>
        </div>
        <div className="space-y-2">
          <Link 
            to="/auth/profile" 
            onClick={() => setMobileUserMenuOpen(false)}
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <FaUser className="inline mr-3" /> Mon profil
          </Link>
          <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <FaBell className="inline mr-3" /> Notifications 
            <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 inline-flex items-center justify-center ml-2">3</span>
          </a>
          <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <FaEnvelope className="inline mr-3" /> Messages 
            <span className="bg-blue-500 text-white text-xs rounded-full h-5 w-5 inline-flex items-center justify-center ml-2">5</span>
          </a>
          <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <FaCog className="inline mr-3" /> Paramètres
          </a>
          <div className="border-t border-gray-200 my-2"></div>
          <LogoutButton className="block px-4 py-2 text-red-600 hover:bg-gray-100 rounded-lg w-full text-left" />
        </div>
      </div>
    </div>
  );
};

export default MobileUserMenu;
