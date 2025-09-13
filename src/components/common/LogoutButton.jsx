import React from 'react';
import { FaSignOutAlt } from 'react-icons/fa';
import Swal from 'sweetalert2';

const LogoutButton = ({ className = '' }) => {
  const handleLogout = (event) => {
    event.preventDefault();
    Swal.fire({
      title: 'Déconnexion',
      text: 'Voulez-vous vraiment vous déconnecter ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, se déconnecter',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        // Logique de déconnexion
        console.log('Utilisateur déconnecté');
        // window.location.href = '/login';
      }
    });
  };

  return (
    <button 
      onClick={handleLogout}
      className={`${className} focus:outline-none`}
    >
      <FaSignOutAlt className="inline mr-3" /> Déconnexion
    </button>
  );
};

export default LogoutButton;