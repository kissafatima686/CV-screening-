import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getJobs } from '../services/api';

function JobListings() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getJobs();
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      toast.error(error.message || 'Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = searchTerm === '' || 
      job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || job.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleApply = (jobId) => {
    navigate(`/apply/${jobId}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <div className="text-purple-600 text-xl">Loading jobs...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Browse Available Jobs</h1>
        <p className="text-purple-100">Find your dream job and apply with AI-powered CV screening</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search jobs by title or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="grid gap-4">
        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <p className="text-gray-500">No jobs found matching your criteria</p>
          </div>
        ) : (
          filteredJobs.map(job => (
            <div key={job._id || job.id} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                      {job.type || 'Full-time'}
                    </span>
                    {job.status === 'Closed' && (
                      <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                        Closed
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mb-2">{job.company} • {job.location || 'Remote'}</p>
                  <p className="text-purple-600 font-semibold mb-3">{job.salary || 'Competitive'}</p>
                  <div className="flex flex-wrap gap-2">
                    {(job.requiredSkills || job.skills || []).map((skill, i) => (
                      <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleApply(job._id || job.id)}
                    disabled={job.status === 'Closed'}
                    className={`px-6 py-2 rounded-lg transition ${
                      job.status === 'Closed'
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-lg'
                    } text-white`}
                  >
                    {job.status === 'Closed' ? 'Closed' : 'Apply Now'}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      {/* Stats */}
      {jobs.length > 0 && (
        <div className="bg-white rounded-xl p-4 text-center text-gray-500 text-sm">
          Showing {filteredJobs.length} of {jobs.length} jobs
        </div>
      )}
    </div>
  );
}

export default JobListings;