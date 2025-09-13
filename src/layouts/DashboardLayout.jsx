import React, { useState } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Topbar from '../components/dashboard/Topbar';
import MobileUserMenu from '../components/dashboard/MobileUserMenu';

const DashboardLayout = ({ children, user }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileUserMenuOpen, setMobileUserMenuOpen] = useState(false);

  return (
    <div className="bg-gray-100 font-sans min-h-screen">
      <div className="flex min-h-screen">
        <Sidebar 
          user={user} 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
        />
        
        {/* Main Content avec condition pour la marge */}
        <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : ''}`}>
          <Topbar 
            user={user} 
            setSidebarOpen={setSidebarOpen} 
            setMobileUserMenuOpen={setMobileUserMenuOpen} 
          />
          
          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
            {children}
          </main>
        </div>
      </div>

      <MobileUserMenu 
        user={user} 
        mobileUserMenuOpen={mobileUserMenuOpen} 
        setMobileUserMenuOpen={setMobileUserMenuOpen} 
      />
    </div>
  );
};

export default DashboardLayout;