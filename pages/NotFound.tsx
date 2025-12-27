
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <h1 className="text-9xl font-black text-slate-200">404</h1>
      <div className="relative -top-12">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Page not found</h2>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link 
          to="/" 
          className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:bg-indigo-700 transition-all"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
