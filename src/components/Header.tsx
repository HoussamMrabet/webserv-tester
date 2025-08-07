import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Server, TestTube } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Server className="w-8 h-8 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">Webserv</h1>
            <span className="text-sm text-gray-500">C++ HTTP Server</span>
          </div>
          
          <nav className="flex space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Project Overview
            </Link>
            <Link
              to="/test"
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                isActive('/test') 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <TestTube className="w-4 h-4" />
              <span>Test Server</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;