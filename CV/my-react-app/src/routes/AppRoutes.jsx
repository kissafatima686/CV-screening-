// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';

// // Import all pages
// import LandingPage from '../pages/LandingPage';
// import LoginPage from '../pages/LoginPage';
// import RegisterPage from '../pages/RegisterPage';
// import UserDashboard from '../pages/UserDashboard';
// import AdminDashboard from '../pages/AdminDashboard';
// import JobListings from '../pages/JobListings';
// import JobApply from '../pages/JobApply';
// import MyApplications from '../pages/MyApplications';
// import ProfilePage from '../pages/ProfilePage';
// import ManageJobs from '../pages/ManageJobs';
// import ApplicantsList from '../pages/ApplicantsList';
// import CandidateDetails from '../pages/CandidateDetails';
// import Analytics from '../pages/Analytics';

// // Protected Route Component
// const ProtectedRoute = ({ children, isAuthenticated, userRole, requiredRole }) => {
//   if (!isAuthenticated) {
//     return <Navigate to="/login" />;
//   }
  
//   if (requiredRole && userRole !== requiredRole) {
//     return <Navigate to="/" />;
//   }
  
//   return children;
// };

// function AppRoutes({ isAuthenticated, userRole, onLogin }) {
//   return (
//     <Routes>
//       {/* Public Routes */}
//       <Route path="/" element={<LandingPage />} />
//       <Route path="/login" element={<LoginPage onLogin={onLogin} />} />
//       <Route path="/register" element={<RegisterPage />} />
      
//       {/* Protected User Routes (Applicant) */}
//       <Route 
//         path="/user/dashboard" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
//             <UserDashboard userName={localStorage.getItem('userName')} />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/jobs" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
//             <JobListings />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/apply/:jobId" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
//             <JobApply />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/my-applications" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
//             <MyApplications />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/profile" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
//             <ProfilePage />
//           </ProtectedRoute>
//         } 
//       />
      
//       {/* Protected Admin Routes (Recruiter) */}
//       <Route 
//         path="/admin/dashboard" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
//             <AdminDashboard userName={localStorage.getItem('userName')} />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/admin/manage-jobs" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
//             <ManageJobs />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/admin/applicants/:jobId" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
//             <ApplicantsList />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/admin/candidate/:candidateId" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
//             <CandidateDetails />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/admin/analytics" 
//         element={
//           <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
//             <Analytics />
//           </ProtectedRoute>
//         } 
//       />
      
//       {/* Catch all - 404 */}
//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// }

// export default AppRoutes;

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import all pages
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import UserDashboard from '../pages/UserDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import JobListings from '../pages/JobListings';
import JobApply from '../pages/JobApply';
import MyApplications from '../pages/MyApplications';
import ProfilePage from '../pages/ProfilePage';
import ManageJobs from '../pages/ManageJobs';
import ApplicantsList from '../pages/ApplicantsList';
import CandidateDetails from '../pages/CandidateDetails';
import Analytics from '../pages/Analytics';

// Protected Route Component
const ProtectedRoute = ({ children, isAuthenticated, userRole, requiredRole }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" />;
  }
  
  return children;
};

function AppRoutes({ isAuthenticated, userRole, onLogin }) {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage onLogin={onLogin} />} />
      <Route path="/register" element={<RegisterPage />} />
      
      {/* Protected User Routes (Applicant) */}
      <Route 
        path="/user/dashboard" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
            <UserDashboard userName={localStorage.getItem('userName')} />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/jobs" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
            <JobListings />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/apply/:jobId" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
            <JobApply />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/my-applications" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="user">
            <MyApplications />
          </ProtectedRoute>
        } 
      />
      
      {/* FIXED: Protected Shared Route (Accessible by both 'user' and 'admin' profiles) */}
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole}>
            <ProfilePage />
          </ProtectedRoute>
        } 
      />
      
      {/* Protected Admin Routes (Recruiter) */}
      <Route 
        path="/admin/dashboard" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
            <AdminDashboard userName={localStorage.getItem('userName')} />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/admin/manage-jobs" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
            <ManageJobs />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/admin/applicants/:jobId" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
            <ApplicantsList />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/admin/candidate/:candidateId" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
            <CandidateDetails />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/admin/analytics" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
            <Analytics />
          </ProtectedRoute>
        } 
      />
      
      {/* Catch all - 404 */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default AppRoutes;