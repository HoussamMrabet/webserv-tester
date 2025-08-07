import React, { useState } from 'react';
import { Settings, Server } from 'lucide-react';

const ServerConfig = () => {
  const [serverUrl, setServerUrl] = useState('http://localhost:8080');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSave = () => {
    localStorage.setItem('webserv-url', serverUrl);
    setIsExpanded(false);
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('serverUrlChanged', { detail: serverUrl }));
  };

  React.useEffect(() => {
    const saved = localStorage.getItem('webserv-url');
    if (saved) {
      setServerUrl(saved);
    }
  }, []);

  return (
    <div className="mb-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div 
          className="p-4 cursor-pointer flex items-center justify-between"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center space-x-3">
            <Settings className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-900">Server Configuration</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Server className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600">{serverUrl}</span>
            </div>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
              {isExpanded ? '−' : '+'}
            </button>
          </div>
        </div>
        
        {isExpanded && (
          <div className="border-t border-gray-200 p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="url"
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                placeholder="http://localhost:8080"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Save
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Configure your Webserv server URL. Make sure your server is running and accessible.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServerConfig;