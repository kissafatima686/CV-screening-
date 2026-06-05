

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  // If already logged in, redirect to the right dashboard
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    const role = localStorage.getItem('userRole');

    if (isAuthenticated === 'true') {
      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    }
  }, []);

  const features = [
    { icon: "📄", title: "AI-Powered CV Analysis", desc: "Automatic text extraction and skill matching" },
    { icon: "🎯", title: "Smart Matching", desc: "Get match scores and improvement suggestions" },
    { icon: "📊", title: "Candidate Ranking", desc: "Recruiters can rank applicants by AI scores" },
    { icon: "⚡", title: "Fast Screening", desc: "Process resumes in under 5 seconds" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-white p-12 mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Smart AI-Based CV Screening System
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-95">
          Automate recruitment with intelligent resume analysis
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/login')}
            className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition"
          >
            Login
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-4">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LandingPage;