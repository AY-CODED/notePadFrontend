import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, Notebook } from 'lucide-react';

const Navbar = () => {
  const { logout } = useAuth();

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Notebook className="h-8 w-8 text-blue-600 mr-2" />
            <span className="text-xl font-bold text-gray-900">NotesApp</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center text-gray-600 hover:text-gray-900 font-medium"
          >
            <LogOut className="h-5 w-5 mr-1" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
