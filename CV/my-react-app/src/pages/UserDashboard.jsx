import React, { useState, useEffect } from 'react';
import { getMyApplications } from '../services/api';
import { toast } from 'react-toastify';

function UserDashboard({ userName }) {
  const displayName = userName || localStorage.getItem('userName') || 'User';
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, avgScore: 0, suggestions: 0 });

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getMyApplications();
      setApplications(data);
      
      // Calculate stats
      const total = data.length;
      const avgScore = total > 0 
        ? Math.round(data.reduce((sum, app) => sum + (app.matchScore || 0), 0) / total)
        : 0;
      const totalSuggestions = data.reduce((sum, app) => sum + (app.suggestions?.length || 0), 0);
      
      setStats({ total, avgScore, suggestions: totalSuggestions });
    } catch (error) {
      toast.error('Failed to load applications');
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {displayName}! 👋</h1>
        <p className="text-gray-600">Track your applications and improve your match scores</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-3xl font-bold text-purple-600">{stats.total}</div>
          <div className="text-gray-600">Applications</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-3xl font-bold text-green-600">{stats.avgScore}%</div>
          <div className="text-gray-600">Avg Match Score</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.suggestions}</div>
          <div className="text-gray-600">Improvement Tips</div>
        </div>
      </div>

      {/* Applications */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">My Applications</h2>
        {applications.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No applications yet. Browse jobs and apply!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Job Title</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Match Score</th>
                  <th className="px-4 py-3 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app, idx) => (
                  <tr key={app._id || idx} className="border-t">
                    <td className="px-4 py-3">{app.jobId?.title || 'Unknown'}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(app.status)}`}>
                        {app.status || 'Pending'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 rounded-full h-2" style={{ width: `${app.matchScore || 0}%` }}></div>
                        </div>
                        <span>{app.matchScore || 0}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{new Date(app.appliedAt).toLocaleDateString()}</td>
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

export default UserDashboard;

// import React from 'react';

// function UserDashboard({ userName }) {
//   // Get userName from localStorage if not passed as prop
//   const displayName = userName || localStorage.getItem('userName') || 'User';
  
//   // Mock data
//   const applications = [
//     { job: "Frontend Developer", status: "Under Review", matchScore: 85, date: "2026-02-15" },
//     { job: "React Developer", status: "Rejected", matchScore: 45, date: "2026-02-10" },
//     { job: "Full Stack Engineer", status: "Shortlisted", matchScore: 92, date: "2026-02-05" }
//   ];

//   const suggestions = [
//     "Add TypeScript to your skills",
//     "Include React Hooks experience",
//     "Add Tailwind CSS expertise"
//   ];

//   return (
//     <div className="space-y-6">
//       <div className="bg-white rounded-2xl shadow-xl p-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {displayName}! 👋</h1>
//         <p className="text-gray-600">Track your applications and improve your match scores</p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white rounded-xl shadow p-6 text-center">
//           <div className="text-3xl font-bold text-purple-600">{applications.length}</div>
//           <div className="text-gray-600">Applications</div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-6 text-center">
//           <div className="text-3xl font-bold text-green-600">74%</div>
//           <div className="text-gray-600">Avg Match Score</div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-6 text-center">
//           <div className="text-3xl font-bold text-blue-600">3</div>
//           <div className="text-gray-600">Skills to Add</div>
//         </div>
//       </div>

//       {/* Applications */}
//       <div className="bg-white rounded-2xl shadow-xl p-8">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">My Applications</h2>
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-4 py-3 text-left">Job Title</th>
//                 <th className="px-4 py-3 text-left">Status</th>
//                 <th className="px-4 py-3 text-left">Match Score</th>
//                 <th className="px-4 py-3 text-left">Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {applications.map((app, idx) => (
//                 <tr key={idx} className="border-t">
//                   <td className="px-4 py-3">{app.job}</td>
//                   <td className="px-4 py-3">
//                     <span className={`px-2 py-1 rounded-full text-xs ${
//                       app.status === 'Shortlisted' ? 'bg-green-100 text-green-700' :
//                       app.status === 'Under Review' ? 'bg-yellow-100 text-yellow-700' :
//                       'bg-red-100 text-red-700'
//                     }`}>
//                       {app.status}
//                     </span>
//                   </td>
//                   <td className="px-4 py-3">
//                     <div className="flex items-center gap-2">
//                       <div className="w-20 bg-gray-200 rounded-full h-2">
//                         <div className="bg-purple-600 rounded-full h-2" style={{ width: `${app.matchScore}%` }}></div>
//                       </div>
//                       <span>{app.matchScore}%</span>
//                     </div>
//                   </td>
//                   <td className="px-4 py-3">{app.date}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Suggestions */}
//       <div className="bg-white rounded-2xl shadow-xl p-8">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">💡 Suggestions to Improve</h2>
//         <div className="space-y-2">
//           {suggestions.map((suggestion, idx) => (
//             <div key={idx} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
//               <span className="text-blue-600">➡️</span>
//               <span className="text-gray-700">{suggestion}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default UserDashboard;