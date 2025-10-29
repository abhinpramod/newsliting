import React from 'react';

const Navbar = ({ onLogout }) => {
  return (
    <nav className="bg-white shadow-md py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
   
        <h1 className="text-2xl font-bold text-gray-800">News Portal</h1>

  
        <div className="flex items-center space-x-4">
      
          <a
            href="/news/create
            "
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300"
          >
            Add News
          </a>

       
          <button
            onClick={onLogout}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;