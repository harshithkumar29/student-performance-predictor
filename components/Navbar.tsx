
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClasses = "px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-academic-blue-dark transition-colors";
  const activeNavLinkClasses = "bg-academic-blue-dark";

  return (
    <nav className="bg-academic-blue shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 text-white font-bold text-xl">
              SPP
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {user?.role === Role.Student && (
                  <>
                    <NavLink to="/" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`} end>Dashboard</NavLink>
                    <NavLink to="/predict" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>Predict</NavLink>
                  </>
                )}
                {user?.role === Role.Admin && (
                   <NavLink to="/admin" className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}>Admin Panel</NavLink>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center">
             <span className="text-white mr-4">Welcome, {user?.username}</span>
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-md text-sm font-medium text-academic-blue bg-white hover:bg-academic-gray-light transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
