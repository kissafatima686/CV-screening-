import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getMyApplications } from '../services/api';

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getMyApplications();
      setApplications(data);
    } catch (error) {
      toast.error('Failed to load applications');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Shortlisted': return 'bg-green-100 text-green-700';
      case 'Under Review': return 'bg-yellow-100 text-yellow-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <div className="text-purple-600 text-xl">Loading your applications...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">My Applications</h1>
        <p className="text-purple-100">Track your application status and AI match scores</p>
      </div>

      <div className="grid gap-4">
        {applications.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-lg">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-500 text-lg">No applications yet</p>
            <p className="text-gray-400 text-sm mt-2">Browse jobs and submit your first application!</p>
          </div>
        ) : (
          applications.map((app) => (
            <div key={app._id} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800">{app.jobId?.title || 'Unknown Job'}</h2>
                  <p className="text-gray-600">{app.jobId?.company || 'Unknown Company'}</p>
                  <p className="text-sm text-gray-500 mt-1">Applied on: {new Date(app.appliedAt).toLocaleDateString()}</p>
                  <div className="mt-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                      {app.status || 'Pending'}
                    </span>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="relative w-20 h-20">
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle cx="40" cy="40" r="35" stroke="#e5e7eb" strokeWidth="5" fill="none" />
                      <circle 
                        cx="40" cy="40" r="35" 
                        stroke="url(#gradient)" 
                        strokeWidth="5" 
                        fill="none"
                        strokeDasharray={`${(app.matchScore || 0) * 2.2} 220`}
                      />
                    </svg>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#9333ea" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xl font-bold text-purple-600">{app.matchScore || 0}%</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Match Score</p>
                </div>
              </div>

              {(app.suggestions && app.suggestions.length > 0) && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="font-semibold text-blue-800 mb-2">💡 Suggestions to Improve Your Profile:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {app.suggestions.map((suggestion, idx) => (
                      <li key={idx} className="text-blue-700 text-sm">{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Matched vs Missing Skills */}
              {app.matchedSkills && app.missingSkills && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-green-800">✓ Matched Skills ({app.matchedSkills.length})</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {app.matchedSkills.slice(0, 5).map((skill, i) => (
                        <span key={i} className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">{skill}</span>
                      ))}
                      {app.matchedSkills.length > 5 && (
                        <span className="text-xs text-gray-500">+{app.matchedSkills.length - 5} more</span>
                      )}
                    </div>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-red-800">✗ Missing Skills ({app.missingSkills.length})</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {app.missingSkills.slice(0, 5).map((skill, i) => (
                        <span key={i} className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full">{skill}</span>
                      ))}
                      {app.missingSkills.length > 5 && (
                        <span className="text-xs text-gray-500">+{app.missingSkills.length - 5} more</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyApplications;