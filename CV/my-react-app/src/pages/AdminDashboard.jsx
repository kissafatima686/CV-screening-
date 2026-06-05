// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { getAdminStats, getAllJobs, getApplicantsForJob } from '../services/api';
// import { toast } from 'react-toastify';

// function AdminDashboard({ userName }) {
//   const displayName = userName || localStorage.getItem('userName') || 'Admin';
//   const navigate = useNavigate();
//   const [stats, setStats] = useState({ totalApplicants: 0, openJobs: 0, shortlisted: 0, pendingReview: 0 });
//   const [candidates, setCandidates] = useState([]);
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       // Fetch stats
//       const statsData = await getAdminStats();
//       setStats(statsData);

//       // Fetch all jobs
//       const jobsData = await getAllJobs();
//       setJobs(jobsData);

//       // Fetch applicants from all jobs and combine
//       const allApplicants = [];
//       for (const job of jobsData) {
//         try {
//           const applicants = await getApplicantsForJob(job._id);
//           applicants.forEach(app => {
//             allApplicants.push({ ...app, jobTitle: job.title });
//           });
//         } catch (e) {}
//       }

//       // Sort by match score and take top 5
//       allApplicants.sort((a, b) => b.matchScore - a.matchScore);
//       setCandidates(allApplicants.slice(0, 5));
//     } catch (error) {
//       toast.error('Failed to load dashboard data');
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="bg-white rounded-2xl shadow-xl p-8">
//         <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
//         <p className="text-gray-600">Welcome back, {displayName}!</p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <div className="bg-white rounded-xl shadow p-6 text-center">
//           <div className="text-3xl font-bold text-purple-600">{stats.totalApplicants}</div>
//           <div className="text-gray-600">Total Applicants</div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-6 text-center">
//           <div className="text-3xl font-bold text-green-600">{stats.openJobs}</div>
//           <div className="text-gray-600">Open Jobs</div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-6 text-center">
//           <div className="text-3xl font-bold text-blue-600">{stats.shortlisted}</div>
//           <div className="text-gray-600">Shortlisted</div>
//         </div>
//         <div className="bg-white rounded-xl shadow p-6 text-center">
//           <div className="text-3xl font-bold text-orange-600">{stats.pendingReview}</div>
//           <div className="text-gray-600">Pending Review</div>
//         </div>
//       </div>

//       {/* Jobs with View Applicants buttons */}
//       <div className="bg-white rounded-2xl shadow-xl p-8">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-2xl font-bold text-gray-800">📋 Job Postings</h2>
//           <button
//             onClick={() => navigate('/admin/manage-jobs')}
//             className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition"
//           >
//             + Post New Job
//           </button>
//         </div>
//         {jobs.length === 0 ? (
//           <p className="text-gray-500 text-center py-8">No jobs posted yet</p>
//         ) : (
//           <div className="space-y-3">
//             {jobs.map(job => (
//               <div key={job._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
//                 <div>
//                   <p className="font-semibold text-gray-800">{job.title}</p>
//                   <p className="text-sm text-gray-500">{job.company} • {job.location || 'Remote'} • {job.type}</p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <span className={`px-2 py-1 rounded-full text-xs font-medium ${job.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
//                     {job.status}
//                   </span>
//                   {/* <button
//                     onClick={() => navigate(`/admin/applicants/${job._id}`)}
//                     className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition"
//                   >
//                     View CV Results
//                   </button> */}
//                   <button
//                     onClick={() => navigate(`/admin/applicants/${job._id}`)}
//                     className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition"
//                   >
//                     View CV Results
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Top Ranked Candidates */}
//       <div className="bg-white rounded-2xl shadow-xl p-8">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">🏆 Top Ranked Candidates</h2>
//         {candidates.length === 0 ? (
//           <div className="text-center py-8">
//             <p className="text-gray-500">No applicants yet</p>
//             <p className="text-sm text-gray-400 mt-1">Candidates will appear here once they apply for jobs</p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-4 py-3 text-left">Rank</th>
//                   <th className="px-4 py-3 text-left">Name</th>
//                   <th className="px-4 py-3 text-left">Applied For</th>
//                   <th className="px-4 py-3 text-left">Match Score</th>
//                   <th className="px-4 py-3 text-left">Status</th>
//                   <th className="px-4 py-3 text-left">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {candidates.map((candidate, idx) => (
//                   <tr key={candidate.id} className="border-t hover:bg-gray-50">
//                     <td className="px-4 py-3 text-xl">
//                       {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
//                     </td>
//                     <td className="px-4 py-3 font-medium">{candidate.name}</td>
//                     <td className="px-4 py-3 text-sm text-gray-600">{candidate.jobTitle}</td>
//                     <td className="px-4 py-3">
//                       <div className="flex items-center gap-2">
//                         <div className="w-20 bg-gray-200 rounded-full h-2">
//                           <div className="bg-purple-600 rounded-full h-2" style={{ width: `${candidate.matchScore}%` }}></div>
//                         </div>
//                         <span className="font-semibold">{candidate.matchScore}%</span>
//                       </div>
//                     </td>
//                     <td className="px-4 py-3">
//                       <span className={`px-2 py-1 rounded-full text-xs ${
//                         candidate.status === 'Shortlisted' ? 'bg-green-100 text-green-700' :
//                         candidate.status === 'Under Review' ? 'bg-yellow-100 text-yellow-700' :
//                         'bg-red-100 text-red-700'
//                       }`}>{candidate.status}</span>
//                     </td>
//                     <td className="px-4 py-3">
//                       {/* <button
//                         onClick={() => navigate(`/admin/candidate/${candidate.id}`)}
//                         className="bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700"
//                       >
//                         View Details
//                       </button> */}
//                       <button
//                         onClick={() => window.open(`/admin/candidate/${candidate.id || candidate._id}`, '_blank', 'noopener,noreferrer')}
//                         className="bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700"
//                       >
//                         View Details
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminStats, getAllJobs, getApplicantsForJob } from '../services/api';
import { toast } from 'react-toastify';

function AdminDashboard({ userName }) {
  const displayName = userName || localStorage.getItem('userName') || 'Admin';
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalApplicants: 0, openJobs: 0, shortlisted: 0, pendingReview: 0 });
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch stats
      const statsData = await getAdminStats();
      setStats(statsData);

      // Fetch all jobs
      const jobsData = await getAllJobs();
      setJobs(jobsData);

      // Fetch applicants from all jobs and combine
      const allApplicants = [];
      for (const job of jobsData) {
        try {
          const applicants = await getApplicantsForJob(job._id);
          applicants.forEach(app => {
            allApplicants.push({ 
              ...app, 
              id: app._id || app.id, // Ensure internal table mapping uses a valid id
              jobTitle: job.title 
            });
          });
        } catch (e) {}
      }

      // Sort by match score and take top 5
      allApplicants.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
      setCandidates(allApplicants.slice(0, 5));
    } catch (error) {
      toast.error('Failed to load dashboard data');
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
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back, {displayName}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-3xl font-bold text-purple-600">{stats.totalApplicants}</div>
          <div className="text-gray-600">Total Applicants</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-3xl font-bold text-green-600">{stats.openJobs}</div>
          <div className="text-gray-600">Open Jobs</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.shortlisted}</div>
          <div className="text-gray-600">Shortlisted</div>
        </div>
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <div className="text-3xl font-bold text-orange-600">{stats.pendingReview}</div>
          <div className="text-gray-600">Pending Review</div>
        </div>
      </div>

      {/* Jobs with View Applicants buttons */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">📋 Job Postings</h2>
          <button
            onClick={() => navigate('/admin/manage-jobs')}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition"
          >
            + Post New Job
          </button>
        </div>
        {jobs.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No jobs posted yet</p>
        ) : (
          <div className="space-y-3">
            {jobs.map(job => (
              <div key={job._id || job.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                <div>
                  <p className="font-semibold text-gray-800">{job.title}</p>
                  <p className="text-sm text-gray-500">{job.company} • {job.location || 'Remote'} • {job.type}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${job.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {job.status}
                  </span>
                  
                  {/* FIXED: Modified to correctly initialize a fresh tab */}
                  <button
                    onClick={() => window.open(`/admin/applicants/${job._id || job.id}`, '_blank', 'noopener,noreferrer')}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-700 transition"
                  >
                    View CV Results
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Top Ranked Candidates */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">🏆 Top Ranked Candidates</h2>
        {candidates.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No applicants yet</p>
            <p className="text-sm text-gray-400 mt-1">Candidates will appear here once they apply for jobs</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left">Rank</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Applied For</th>
                  <th className="px-4 py-3 text-left">Match Score</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {candidates.map((candidate, idx) => (
                  <tr key={candidate._id || candidate.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3 text-xl">
                      {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
                    </td>
                    <td className="px-4 py-3 font-medium">{candidate.name || candidate.fullName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{candidate.jobTitle}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 rounded-full h-2" style={{ width: `${candidate.matchScore}%` }}></div>
                        </div>
                        <span className="font-semibold">{candidate.matchScore}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        candidate.status === 'Shortlisted' ? 'bg-green-100 text-green-700' :
                        candidate.status === 'Under Review' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>{candidate.status || 'Under Review'}</span>
                    </td>
                    <td className="px-4 py-3">
                      {/* FIXED: Handled ID structural safety to prevent broken paths routing to home */}
                      <button
                        onClick={() => window.open(`/admin/candidate/${candidate._id || candidate.id}`, '_blank', 'noopener,noreferrer')}
                        className="bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700"
                      >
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

export default AdminDashboard;