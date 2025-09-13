import React, { useState, useRef, useEffect, useContext } from 'react';
import { FaBars, FaBell, FaEnvelope, FaCog, FaUser } from 'react-icons/fa';
import LogoutButton from '../common/LogoutButton';
import { AuthContext } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Topbar = ({ setSidebarOpen, setMobileUserMenuOpen }) => {
  const { user } = useContext(AuthContext);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const UserAvatar = ({ size = 8 }) => (
    <div className={`w-${size} h-${size} rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm`}>
      {user.first_name[0].toUpperCase()}{user.last_name[0].toUpperCase()}
    </div>
  );

  return (
    <header className="bg-white shadow-sm z-40">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center space-x-4">
          <button 
            className="text-gray-500 hover:text-gray-700 focus:outline-none lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <FaBars className="text-xl" />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Tableau de bord</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button className="text-gray-500 hover:text-gray-700 focus:outline-none relative">
              <FaBell className="text-xl" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </button>
          </div>
          <div className="relative">
            <button className="text-gray-500 hover:text-gray-700 focus:outline-none relative">
              <FaEnvelope className="text-xl" />
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">5</span>
            </button>
          </div>
          
          {/* Menu utilisateur desktop */}
          <div className="relative hidden md:block" ref={userMenuRef}>
            <button 
              className="flex items-center space-x-2 focus:outline-none"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
            >
              <UserAvatar size={8} />
              <span className="font-medium">{user.first_name}</span>
            </button>
            
            {userMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{user.first_name} {user.last_name}</p>
                  <p className="text-xs text-gray-500">{user.role?.value || user.role || 'Utilisateur'}</p>
                </div>
                <Link to="/auth/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  <FaUser className="inline mr-2" /> Mon profil
                </Link>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  <FaCog className="inline mr-2" /> Paramètres
                </a>
                <div className="border-t border-gray-100 my-1"></div>
                <div className="px-4 py-2">
                  <LogoutButton className="text-sm text-red-600 hover:text-red-800 w-full text-left" />
                </div>
              </div>
            )}
          </div>

          <div className="relative md:hidden">
            <button 
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
              onClick={() => setMobileUserMenuOpen(true)}
            >
              <UserAvatar size={8} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
