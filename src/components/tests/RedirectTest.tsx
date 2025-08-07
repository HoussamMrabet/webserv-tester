import React, { useState } from 'react';
import { ArrowRight, CheckCircle, XCircle, Loader } from 'lucide-react';

const RedirectTest = () => {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [redirectPath, setRedirectPath] = useState('/redirect-me');
  const [followRedirects, setFollowRedirects] = useState(false);

  const handleTest = async () => {
    setLoading(true);
    setStatus('idle');
    
    try {
      const serverUrl = localStorage.getItem('webserv-url') || 'http://localhost:8080';
      const fullUrl = `${serverUrl}${redirectPath}`;
      
      const res = await fetch(fullUrl, {
        method: 'GET',
        mode: 'cors',
        redirect: followRedirects ? 'follow' : 'manual'
      });
      
      const text = await res.text();
      const locationHeader = res.headers.get('Location');
      
      let responseText = `Status: ${res.status} ${res.statusText}\n\nHeaders:\n${JSON.stringify(Object.fromEntries(res.headers), null, 2)}`;
      
      if (locationHeader) {
        responseText += `\n\nRedirect Location: ${locationHeader}`;
      }
      
      responseText += `\n\nContent:\n${text}`;
      
      setResponse(responseText);
      setStatus((res.status >= 300 && res.status < 400) || res.ok ? 'success' : 'error');
    } catch (error) {
      setResponse(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setStatus('error');
    }
    
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <ArrowRight className="w-5 h-5 text-pink-600" />
        <h3 className="text-lg font-semibold text-gray-900">Redirect Test</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Redirect Path:</label>
          <input
            type="text"
            value={redirectPath}
            onChange={(e) => setRedirectPath(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            placeholder="/redirect-me"
          />
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="followRedirects"
            checked={followRedirects}
            onChange={(e) => setFollowRedirects(e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="followRedirects" className="text-sm text-gray-700">
            Follow redirects automatically
          </label>
        </div>
        
        <div className="bg-pink-50 border border-pink-200 rounded-md p-3">
          <p className="text-sm text-pink-700">
            🔀 This test checks if your server can send proper 301/302 redirect responses.
          </p>
        </div>
        
        <button
          onClick={handleTest}
          disabled={loading}
          className="w-full bg-pink-600 text-white py-2 px-4 rounded-md hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              <span>Testing Redirect...</span>
            </>
          ) : (
            <>
              <ArrowRight className="w-4 h-4" />
              <span>Test Redirect</span>
            </>
          )}
        </button>
        
        {response && (
          <div className="mt-4">
            <div className="flex items-center space-x-2 mb-2">
              {status === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
              {status === 'error' && <XCircle className="w-4 h-4 text-red-500" />}
              <span className="text-sm font-medium text-gray-700">Redirect Response:</span>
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

export default RedirectTest;