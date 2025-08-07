import React, { useState } from 'react';
import { Terminal, CheckCircle, XCircle, Loader } from 'lucide-react';

const CgiTest = () => {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [scriptType, setScriptType] = useState('python');
  const [inputData, setInputData] = useState('Hello from CGI test!');
  const [scriptPath, setScriptPath] = useState('/cgi-bin/test.py');

  const handleTest = async () => {
    setLoading(true);
    setStatus('idle');
    
    try {
      const serverUrl = localStorage.getItem('webserv-url') || 'http://localhost:8080';
      const fullUrl = `${serverUrl}${scriptPath}`;
      
      const res = await fetch(fullUrl, {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ input: inputData })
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

  const updateScriptPath = (type: string) => {
    setScriptType(type);
    if (type === 'python') {
      setScriptPath('/cgi-bin/test.py');
    } else if (type === 'bash') {
      setScriptPath('/cgi-bin/test.sh');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <Terminal className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-gray-900">CGI Script Test</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Script Type:</label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                value="python"
                checked={scriptType === 'python'}
                onChange={(e) => updateScriptPath(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm">Python</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="bash"
                checked={scriptType === 'bash'}
                onChange={(e) => updateScriptPath(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm">Bash</span>
            </label>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Script Path:</label>
          <input
            type="text"
            value={scriptPath}
            onChange={(e) => setScriptPath(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Input Data:</label>
          <textarea
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Data to send to CGI script"
          />
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
          <p className="text-sm text-blue-700">
            💡 Make sure your Webserv server has CGI enabled and the script is executable.
          </p>
        </div>
        
        <button
          onClick={handleTest}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              <span>Executing CGI...</span>
            </>
          ) : (
            <>
              <Terminal className="w-4 h-4" />
              <span>Execute CGI Script</span>
            </>
          )}
        </button>
        
        {response && (
          <div className="mt-4">
            <div className="flex items-center space-x-2 mb-2">
              {status === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
              {status === 'error' && <XCircle className="w-4 h-4 text-red-500" />}
              <span className="text-sm font-medium text-gray-700">CGI Output:</span>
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

export default CgiTest;