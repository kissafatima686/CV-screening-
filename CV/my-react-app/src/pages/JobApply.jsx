import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { applyForJob, getJob } from '../services/api';

function JobApply() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [uploading, setUploading] = useState(false);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobDetails();
  }, [jobId]);

  const fetchJobDetails = async () => {
    try {
      const data = await getJob(jobId);
      setJob(data);
    } catch (error) {
      toast.error('Failed to load job details');
      navigate('/jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      toast.error('Please upload PDF or DOCX file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }
    setResume(file);
    toast.success('Resume uploaded successfully');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) {
      toast.error('Please upload your resume');
      return;
    }
    setUploading(true);
    const formData = new FormData();
    formData.append('resume', resume);
    formData.append('coverLetter', coverLetter);
    try {
      const result = await applyForJob(jobId, formData);
      toast.success(`Application submitted! Match Score: ${result.application.matchScore}%`);
      setTimeout(() => {
        toast.info(`🎯 AI Match Score: ${result.application.matchScore}%`);
      }, 500);
      navigate('/my-applications');
    } catch (error) {
      toast.error(error.message || 'Failed to submit application');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!job) {
    return <div className="text-center py-12"><p className="text-red-500">Job not found</p></div>;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Apply for {job.title}</h1>
          <p className="text-gray-600">{job.company}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(job.requiredSkills || []).map((skill, i) => (
              <span key={i} className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full">
                Required: {skill}
              </span>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Resume Upload */}
          <div
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-500 transition cursor-pointer"
            onClick={() => fileInputRef.current.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              accept=".pdf,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="text-5xl mb-3">📄</div>
            <p className="text-gray-600 mb-2">Upload your resume (PDF or DOCX)</p>
            <p className="text-sm text-gray-400">Max file size: 5MB</p>
            {resume ? (
              <p className="mt-3 text-green-600 font-medium">✓ {resume.name}</p>
            ) : (
              <span className="mt-4 inline-block bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">
                Browse Files
              </span>
            )}
          </div>

          {/* Cover Letter */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Cover Letter (Optional)</label>
            <textarea
              rows="5"
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Write a brief cover letter explaining why you're a good fit..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
            >
              {uploading ? 'Processing Resume...' : 'Submit Application'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/jobs')}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            🤖 <strong>AI-Powered Screening:</strong> Your resume will be automatically analyzed for skills,
            experience, and match score against job requirements.
          </p>
        </div>
      </div>
    </div>
  );
}

export default JobApply;