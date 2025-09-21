import React, { useState, useEffect } from 'react';
/* import { useContext } from 'react'; */
import { Link, useNavigate } from 'react-router-dom';
/* import DataContext from '../../context/DataContext'; */

export default function NotFound({ NAVBAR_HEIGHT }) {
  const navigate = useNavigate();
  const [canGoBack, setCanGoBack] = useState(false);

  /* const { NAVBAR_HEIGHT } = useContext(DataContext); */

  useEffect(() => {
    try {
      const referrer = document.referrer;
      const refHost = referrer ? new URL(referrer).host : '';
      if (referrer && refHost === window.location.host) {
        setCanGoBack(true);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <div style={{minHeight: `calc(100vh - ${NAVBAR_HEIGHT})`}} className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 p-6 overflow-hidden">
      {/* Subtle background radial gradients */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 40% 40%, rgba(251,146,60,0.1) 100px, transparent 101px),
            radial-gradient(circle at 60% 60%, rgba(251,146,60,0.1) 100px, transparent 101px)
          `,
        }}
      />

      <div className="relative z-10 flex flex-col items-center space-y-6">
        <h1 className="text-7xl font-extrabold text-orange-500 animate-bounce">
          404
        </h1>

        <p className="text-lg text-orange-400 text-center">
          Oops! We can't find the page you're looking for.
        </p>

        <div className="flex space-x-4">
          <Link
            to="/"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg shadow-lg transform hover:scale-105 transition"
          >
            Go Home
          </Link>

          {canGoBack && (
            <button
              onClick={() => navigate(-1)}
              className="inline-block bg-white hover:bg-gray-100 text-orange-500 font-bold py-2 px-6 rounded-lg shadow-inner transition"
            >
              Go Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}