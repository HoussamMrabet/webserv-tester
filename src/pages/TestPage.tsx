import React from 'react';
import GetTest from '../components/tests/GetTest';
import PostTest from '../components/tests/PostTest';
import DeleteTest from '../components/tests/DeleteTest';
import FileUploadTest from '../components/tests/FileUploadTest';
import CookieTest from '../components/tests/CookieTest';
import CgiTest from '../components/tests/CgiTest';
import ErrorTest from '../components/tests/ErrorTest';
import AutoindexTest from '../components/tests/AutoindexTest';
import RedirectTest from '../components/tests/RedirectTest';
import ServerConfig from '../components/ServerConfig';

const TestPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Webserv Testing Suite</h1>
        <p className="text-lg text-gray-600 mb-6">
          Test all the features of your C++ HTTP server directly from the browser
        </p>
      </div>

      {/* Server Configuration */}
      <ServerConfig />

      {/* Test Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GetTest />
        <PostTest />
        <DeleteTest />
        <FileUploadTest />
        <CookieTest />
        <CgiTest />
        <ErrorTest />
        <AutoindexTest />
        <RedirectTest />
      </div>
    </div>
  );
};

export default TestPage;