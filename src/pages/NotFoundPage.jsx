import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
      <div className="text-9xl font-black text-gray-200 mb-4">404</div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Page Not Found</h1>
      <p className="text-gray-500 mb-8 max-w-md">The page you are looking for might have been moved, deleted, or never existed.</p>
      <Link 
        to="/dashboard" 
        className="bg-dark-blue text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20"
      >
        Go to Dashboard
      </Link>
    </div>
  );
};

export default NotFoundPage;
