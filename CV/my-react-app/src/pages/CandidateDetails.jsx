import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function CandidateDetails() {
  const { candidateId } = useParams();
  const navigate = useNavigate();

  const candidate = {
    id: candidateId,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+92 300 1234567",
    location: "Islamabad, Pakistan",
    experience: "5 years",
    currentRole: "Frontend Developer",
    matchScore: 92,
    skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Redux"],
    missingSkills: ["Node.js", "MongoDB"],
    education: "BS Computer Science - COMSATS University",
    summary: "Experienced frontend developer with 5 years of experience building responsive web applications.",
    resumeUrl: "#",
    appliedDate: "2026-02-15"
  };

  const handleShortlist = () => {
    toast.success(`${candidate.name} has been shortlisted!`);
    navigate('/admin/applicants/1');
  };

  const handleReject = () => {
    toast.warning(`${candidate.name} has been rejected.`);
    navigate('/admin/applicants/1');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Candidate Details</h1>
        <p className="text-purple-100">Review candidate information and AI analysis</p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Match Score Banner */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 border-b">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{candidate.name}</h2>
              <p className="text-gray-600">{candidate.currentRole} • {candidate.experience} experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">{candidate.matchScore}%</div>
              <p className="text-gray-500">AI Match Score</p>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><p className="text-sm text-gray-500">Email</p><p className="font-medium">{candidate.email}</p></div>
            <div><p className="text-sm text-gray-500">Phone</p><p className="font-medium">{candidate.phone}</p></div>
            <div><p className="text-sm text-gray-500">Location</p><p className="font-medium">{candidate.location}</p></div>
            <div><p className="text-sm text-gray-500">Applied on</p><p className="font-medium">{candidate.appliedDate}</p></div>
          </div>

          {/* Skills Comparison */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Skills Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="font-semibold text-green-800 mb-2">✓ Matched Skills ({candidate.skills.length})</p>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map(skill => <span key={skill} className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm">{skill}</span>)}
                </div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="font-semibold text-red-800 mb-2">✗ Missing Skills ({candidate.missingSkills.length})</p>
                <div className="flex flex-wrap gap-2">
                  {candidate.missingSkills.map(skill => <span key={skill} className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm">{skill}</span>)}
                </div>
              </div>
            </div>
          </div>

          {/* Education & Summary */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Education</h3>
            <p className="text-gray-700">{candidate.education}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Professional Summary</h3>
            <p className="text-gray-700">{candidate.summary}</p>
          </div>

          {/* Resume */}
          <div className="border-t pt-6">
            <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200">
              📄 Download Resume
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <button onClick={handleShortlist} className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              ✓ Shortlist Candidate
            </button>
            <button onClick={handleReject} className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition">
              ✗ Reject Candidate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CandidateDetails;

