import React, { useState, useEffect } from 'react';
import { getAnalytics } from '../services/api';
import { toast } from 'react-toastify';

function Analytics() {
  const [stats, setStats] = useState({
    totalApplicants: 0,
    openJobs: 0,
    shortlisted: 0,
    pendingReview: 0,
    averageMatchScore: 0,
    topSkills: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const data = await getAnalytics();
      setStats(data);
    } catch (error) {
      toast.error('Failed to load analytics');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-purple-100">Overview of recruitment metrics and insights</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-purple-600">{stats.totalApplicants}</div>
          <div className="text-gray-600 text-sm">Total Applicants</div>
        </div>
        <div className="bg-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-green-600">{stats.openJobs}</div>
          <div className="text-gray-600 text-sm">Open Jobs</div>
        </div>
        <div className="bg-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-blue-600">{stats.shortlisted}</div>
          <div className="text-gray-600 text-sm">Shortlisted</div>
        </div>
        <div className="bg-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-yellow-600">{stats.pendingReview}</div>
          <div className="text-gray-600 text-sm">Pending Review</div>
        </div>
        <div className="bg-white rounded-xl p-6 text-center shadow-lg">
          <div className="text-3xl font-bold text-indigo-600">{stats.averageMatchScore}%</div>
          <div className="text-gray-600 text-sm">Avg Match Score</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-800 mb-4">🔝 Top Required Skills</h2>
          {stats.topSkills.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No data yet</p>
          ) : (
            <div className="space-y-3">
              {stats.topSkills.map((skill, idx) => (
                <div key={skill.skill}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill.skill}</span>
                    <span className="text-gray-500">{skill.count} applicants</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 rounded-full h-2" style={{ width: `${(skill.count / stats.topSkills[0]?.count) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📊 Quick Insights</h2>
          <div className="space-y-4">
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-purple-800">
                <strong>Shortlisting Rate:</strong> {stats.totalApplicants > 0 ? Math.round((stats.shortlisted / stats.totalApplicants) * 100) : 0}%
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Average Match Score:</strong> {stats.averageMatchScore}% across all applications
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>Job Openings:</strong> {stats.openJobs} positions currently accepting applications
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;