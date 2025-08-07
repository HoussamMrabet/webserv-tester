import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Loader } from 'lucide-react';

const ErrorTest = () => {
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  
  const errorTests = [
    { code: '404', path: '/nonexistent-page', description: 'Page Not Found' },
    { code: '403', path: '/forbidden', description: 'Forbidden Access' },
    { code: '500', path: '/server-error', description: 'Internal Server Error' },
    { code: '405', path: '/method-not-allowed', description: 'Method Not Allowed' }
  ];

  const handleTest = async (errorCode: string, path: string) => {
    setLoading(prev => ({ ...prev, [errorCode]: true }));
    
    try {
      const serverUrl = localStorage.getItem('webserv-url') || 'http://localhost:8080';
      const fullUrl = `${serverUrl}${path}`;
      
      const res = await fetch(fullUrl, {
        method: 'GET',
        mode: 'cors'
      });
      
      const text = await res.text();
      const responseText = `Status: ${res.status} ${res.statusText}\n\nHeaders:\n${JSON.stringify(Object.fromEntries(res.headers), null, 2)}\n\nContent:\n${text}`;
      setResponses(prev => ({ ...prev, [errorCode]: responseText }));
    } catch (error) {
      const errorText = `Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
      setResponses(prev => ({ ...prev, [errorCode]: errorText }));
    }
    
    setLoading(prev => ({ ...prev, [errorCode]: false }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <AlertTriangle className="w-5 h-5 text-yellow-600" />
        <h3 className="text-lg font-semibold text-gray-900">Error Response Test</h3>
      </div>
      
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Test your server's custom error pages and proper HTTP status codes.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {errorTests.map((test) => (
            <div key={test.code} className="border border-gray-200 rounded-md p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{test.code} Error</h4>
                <span className="text-xs text-gray-500">{test.description}</span>
              </div>
              <p className="text-xs text-gray-600 mb-3">{test.path}</p>
              
              <button
                onClick={() => handleTest(test.code, test.path)}
                disabled={loading[test.code]}
                className="w-full bg-yellow-600 text-white py-2 px-3 rounded-md hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2 text-sm"
              >
                {loading[test.code] ? (
                  <>
                    <Loader className="w-3 h-3 animate-spin" />
                    <span>Testing...</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3 h-3" />
                    <span>Test {test.code}</span>
                  </>
                )}
              </button>
              
              {responses[test.code] && (
                <div className="mt-3">
                  <pre className="bg-gray-50 p-2 rounded text-xs overflow-x-auto border max-h-32 overflow-y-auto">
                    {responses[test.code]}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ErrorTest;