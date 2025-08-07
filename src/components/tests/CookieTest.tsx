import React, { useState, useEffect } from 'react';
import { Cookie, CheckCircle, XCircle, Loader } from 'lucide-react';

const CookieTest = () => {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [cookieName, setCookieName] = useState('test_cookie');
  const [cookieValue, setCookieValue] = useState('webserv_test_value');
  const [currentCookies, setCurrentCookies] = useState<string>('');

  const getCookies = () => {
    return document.cookie;
  };

  const setCookie = (name: string, value: string) => {
    document.cookie = `${name}=${value}; path=/; max-age=3600`;
    setCurrentCookies(getCookies());
  };

  const deleteCookie = (name: string) => {
    document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    setCurrentCookies(getCookies());
  };

  const handleServerCookieTest = async () => {
    setLoading(true);
    setStatus('idle');
    
    try {
      const serverUrl = localStorage.getItem('webserv-url') || 'http://localhost:8080';
      const fullUrl = `${serverUrl}/cookie-test`;
      
      const res = await fetch(fullUrl, {
        method: 'GET',
        mode: 'cors',
        credentials: 'include'
      });
      
      const text = await res.text();
      setResponse(`Status: ${res.status} ${res.statusText}\n\nHeaders:\n${JSON.stringify(Object.fromEntries(res.headers), null, 2)}\n\nContent:\n${text}`);
      setStatus(res.ok ? 'success' : 'error');
      
      // Update current cookies display
      setCurrentCookies(getCookies());
    } catch (error) {
      setResponse(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setStatus('error');
    }
    
    setLoading(false);
  };

  useEffect(() => {
    setCurrentCookies(getCookies());
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <Cookie className="w-5 h-5 text-orange-600" />
        <h3 className="text-lg font-semibold text-gray-900">Cookie Test</h3>
      </div>
      
      <div className="space-y-4">
        <div className="bg-gray-50 p-3 rounded-md">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Current Cookies:</h4>
          <p className="text-xs text-gray-600 font-mono">
            {currentCookies || 'No cookies set'}
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cookie Name:</label>
            <input
              type="text"
              value={cookieName}
              onChange={(e) => setCookieName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cookie Value:</label>
            <input
              type="text"
              value={cookieValue}
              onChange={(e) => setCookieValue(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCookie(cookieName, cookieValue)}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
          >
            Set Cookie
          </button>
          <button
            onClick={() => deleteCookie(cookieName)}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm"
          >
            Delete Cookie
          </button>
          <button
            onClick={() => setCurrentCookies(getCookies())}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors text-sm"
          >
            Refresh
          </button>
        </div>
        
        <button
          onClick={handleServerCookieTest}
          disabled={loading}
          className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              <span>Testing Server Cookies...</span>
            </>
          ) : (
            <>
              <Cookie className="w-4 h-4" />
              <span>Test Server Cookie Handling</span>
            </>
          )}
        </button>
        
        {response && (
          <div className="mt-4">
            <div className="flex items-center space-x-2 mb-2">
              {status === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
              {status === 'error' && <XCircle className="w-4 h-4 text-red-500" />}
              <span className="text-sm font-medium text-gray-700">Server Response:</span>
            </div>
            <pre className="bg-gray-50 p-3 rounded-md text-xs overflow-x-auto border max-h-60 overflow-y-auto">
              {response}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieTest;