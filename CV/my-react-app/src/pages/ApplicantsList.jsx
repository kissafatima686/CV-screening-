import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getApplicantsForJob } from '../services/api';
import { toast } from 'react-toastify';

function ApplicantsList() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchSkill, setSearchSkill] = useState('');

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const fetchApplicants = async () => {
    try {
      const data = await getApplicantsForJob(jobId);
      setApplicants(data);
    } catch (error) {
      toast.error('Failed to load applicants');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredApplicants = applicants.filter(app => 
    searchSkill === '' || (app.skills && app.skills.some(skill => skill.toLowerCase().includes(searchSkill.toLowerCase())))
  );

  const getRankIcon = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}`;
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
        <h1 className="text-3xl font-bold mb-2">Applicants</h1>
        <p className="text-purple-100">View and rank candidates based on AI match scores</p>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-lg">
        <input
          type="text"
          placeholder="Filter by skill (e.g., React, TypeScript)..."
          value={searchSkill}
          onChange={(e) => setSearchSkill(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {filteredApplicants.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No applicants found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Rank</th>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Match Score</th>
                  <th className="px-6 py-3 text-left">Experience</th>
                  <th className="px-6 py-3 text-left">Skills</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplicants.map((app, idx) => (
                  <tr key={app.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 text-xl">{getRankIcon(idx)}</td>
                    <td className="px-6 py-4 font-medium">{app.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 rounded-full h-2" style={{ width: `${app.matchScore}%` }}></div>
                        </div>
                        <span className="font-bold text-purple-600">{app.matchScore}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{app.experience}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {(app.skills || []).slice(0, 3).map((skill, i) => (
                          <span key={i} className="bg-gray-100 px-2 py-1 rounded-full text-xs">{skill}</span>
                        ))}
                        {(app.skills || []).length > 3 && (
                          <span className="text-xs text-gray-400">+{app.skills.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        app.status === 'Shortlisted' ? 'bg-green-100 text-green-700' :
                        app.status === 'Under Review' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>{app.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => navigate(`/admin/candidate/${app.id}`)} className="bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ApplicantsList;