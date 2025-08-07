import React, { useState } from 'react';
import { Trash2, CheckCircle, XCircle, Loader } from 'lucide-react';

const DeleteTest = () => {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [resourcePath, setResourcePath] = useState('/temp/test-file.txt');

  const handleTest = async () => {
    setLoading(true);
    setStatus('idle');
    
    try {
      const serverUrl = localStorage.getItem('webserv-url') || 'http://localhost:8080';
      const fullUrl = `${serverUrl}${resourcePath}`;
      
      const res = await fetch(fullUrl, {
        method: 'DELETE',
        mode: 'cors'
      });
      
      const text = await res.text();
      setResponse(`Status: ${res.status} ${res.statusText}\n\nHeaders:\n${JSON.stringify(Object.fromEntries(res.headers), null, 2)}\n\nContent:\n${text}`);
      setStatus(res.ok ? 'success' : 'error');
    } catch (error) {
      setResponse(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setStatus('error');
    }
    
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <Trash2 className="w-5 h-5 text-red-600" />
        <h3 className="text-lg font-semibold text-gray-900">DELETE Request Test</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Resource Path:</label>
          <input
            type="text"
            value={resourcePath}
            onChange={(e) => setResourcePath(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500"
            placeholder="/temp/test-file.txt"
          />
        </div>
        
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-sm text-red-600">
            ⚠️ Warning: This will attempt to delete the specified resource on the server.
          </p>
        </div>
        
        <button
          onClick={handleTest}
          disabled={loading}
          className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              <span>Deleting...</span>
            </>
          ) : (
            <>
              <Trash2 className="w-4 h-4" />
              <span>Send DELETE Request</span>
            </>
          )}
        </button>
        
        {response && (
          <div className="mt-4">
            <div className="flex items-center space-x-2 mb-2">
              {status === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
              {status === 'error' && <XCircle className="w-4 h-4 text-red-500" />}
              <span className="text-sm font-medium text-gray-700">Response:</span>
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

export default DeleteTest;