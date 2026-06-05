import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { getAllJobs, createJob, updateJob, deleteJob } from '../services/api';

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    department: '',
    location: '',
    type: 'Full-time',
    salary: '',
    requiredSkills: [],
    description: '',
    status: 'Open'
  });
  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getAllJobs();
      setJobs(data);
    } catch (error) {
      toast.error('Failed to load jobs');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim() && !newJob.requiredSkills.includes(skillInput.trim())) {
      setNewJob({ ...newJob, requiredSkills: [...newJob.requiredSkills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setNewJob({ ...newJob, requiredSkills: newJob.requiredSkills.filter(s => s !== skillToRemove) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newJob.title || !newJob.company) {
      toast.error('Please fill in title and company');
      return;
    }
    
    try {
      if (editingJob) {
        const updated = await updateJob(editingJob._id, newJob);
        setJobs(jobs.map(job => job._id === editingJob._id ? updated : job));
        toast.success('Job updated successfully');
      } else {
        const created = await createJob(newJob);
        setJobs([created, ...jobs]);
        toast.success('Job posted successfully');
      }
      
      setShowForm(false);
      setEditingJob(null);
      setNewJob({
        title: '',
        company: '',
        department: '',
        location: '',
        type: 'Full-time',
        salary: '',
        requiredSkills: [],
        description: '',
        status: 'Open'
      });
    } catch (error) {
      toast.error(error.message || 'Failed to save job');
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setNewJob({
      title: job.title,
      company: job.company,
      department: job.department || '',
      location: job.location || '',
      type: job.type,
      salary: job.salary || '',
      requiredSkills: job.requiredSkills || [],
      description: job.description || '',
      status: job.status
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await deleteJob(id);
        setJobs(jobs.filter(job => job._id !== id));
        toast.success('Job deleted successfully');
      } catch (error) {
        toast.error('Failed to delete job');
      }
    }
  };

  const toggleStatus = async (job) => {
    const newStatus = job.status === 'Open' ? 'Closed' : 'Open';
    try {
      await updateJob(job._id, { ...job, status: newStatus });
      setJobs(jobs.map(j => j._id === job._id ? { ...j, status: newStatus } : j));
      toast.success(`Job ${newStatus.toLowerCase()}`);
    } catch (error) {
      toast.error('Failed to update status');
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
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Manage Jobs</h1>
            <p className="text-purple-100">Create, edit, and manage job postings</p>
          </div>
          <button onClick={() => { setShowForm(true); setEditingJob(null); setNewJob({ title: '', company: '', department: '', location: '', type: 'Full-time', salary: '', requiredSkills: [], description: '', status: 'Open' }); }} className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition">
            + Post New Job
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <h2 className="text-xl font-bold mb-4">{editingJob ? 'Edit Job' : 'Create New Job Posting'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Job Title *" className="border p-2 rounded" value={newJob.title} onChange={(e) => setNewJob({...newJob, title: e.target.value})} required />
              <input type="text" placeholder="Company Name *" className="border p-2 rounded" value={newJob.company} onChange={(e) => setNewJob({...newJob, company: e.target.value})} required />
              <input type="text" placeholder="Department" className="border p-2 rounded" value={newJob.department} onChange={(e) => setNewJob({...newJob, department: e.target.value})} />
              <input type="text" placeholder="Location" className="border p-2 rounded" value={newJob.location} onChange={(e) => setNewJob({...newJob, location: e.target.value})} />
              <select className="border p-2 rounded" value={newJob.type} onChange={(e) => setNewJob({...newJob, type: e.target.value})}>
                <option>Full-time</option><option>Part-time</option><option>Contract</option>
              </select>
              <input type="text" placeholder="Salary Range" className="border p-2 rounded" value={newJob.salary} onChange={(e) => setNewJob({...newJob, salary: e.target.value})} />
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Required Skills</label>
                <div className="flex gap-2 mb-2">
                  <input type="text" placeholder="Add skill (e.g., React)" className="flex-1 border p-2 rounded" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())} />
                  <button type="button" onClick={handleAddSkill} className="bg-purple-600 text-white px-4 rounded">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {newJob.requiredSkills.map((skill, i) => (
                    <span key={i} className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-sm flex items-center gap-1">
                      {skill}
                      <button type="button" onClick={() => handleRemoveSkill(skill)} className="text-red-500">×</button>
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <textarea placeholder="Job Description" rows="3" className="w-full border p-2 rounded" value={newJob.description} onChange={(e) => setNewJob({...newJob, description: e.target.value})}></textarea>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded">{editingJob ? 'Update Job' : 'Post Job'}</button>
              <button type="button" onClick={() => { setShowForm(false); setEditingJob(null); }} className="bg-gray-400 text-white px-4 py-2 rounded">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {jobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No jobs posted yet. Click "Post New Job" to get started.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">Job Title</th>
                <th className="px-6 py-3 text-left">Company</th>
                <th className="px-6 py-3 text-left">Location</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job._id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium">{job.title}</td>
                  <td className="px-6 py-3">{job.company}</td>
                  <td className="px-6 py-3">{job.location || 'Remote'}</td>
                  <td className="px-6 py-3">{job.type}</td>
                  <td className="px-6 py-3">
                    <button onClick={() => toggleStatus(job)} className={`px-2 py-1 rounded-full text-xs ${job.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {job.status}
                    </button>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(job)} className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Edit</button>
                      <button onClick={() => handleDelete(job._id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ManageJobs;