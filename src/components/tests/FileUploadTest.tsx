import React, { useState } from 'react';
import { Upload, CheckCircle, XCircle, Loader } from 'lucide-react';

const FileUploadTest = () => {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [file, setFile] = useState<File | null>(null);
  const [endpoint, setEndpoint] = useState('/upload');

  const handleTest = async () => {
    if (!file) {
      setResponse('Error: Please select a file to upload');
      setStatus('error');
      return;
    }

    setLoading(true);
    setStatus('idle');
    
    try {
      const serverUrl = localStorage.getItem('webserv-url') || 'http://localhost:8080';
      const fullUrl = `${serverUrl}${endpoint}`;
      
      const formData = new FormData();
      formData.append('file', file);
      formData.append('filename', file.name);
      
      const res = await fetch(fullUrl, {
        method: 'POST',
        mode: 'cors',
        body: formData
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    setFile(selectedFile || null);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center space-x-2 mb-4">
        <Upload className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">File Upload Test</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Upload Endpoint:</label>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            placeholder="/upload"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select File:</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 file:mr-4 file:py-1 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
          />
          {file && (
            <p className="text-sm text-gray-600 mt-1">
              Selected: {file.name} ({(file.size / 1024).toFixed(1)} KB)
            </p>
          )}
        </div>
        
        <button
          onClick={handleTest}
          disabled={loading || !file}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>Upload File</span>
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

export default FileUploadTest;