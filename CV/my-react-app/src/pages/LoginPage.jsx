// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import { login } from '../services/api';

// function LoginPage({ onLogin }) {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('user');
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
    
//     try {
//       const data = await login({ email, password, role });
      
//       // Store token and user info
//       localStorage.setItem('token', data.token);
//       localStorage.setItem('userRole', data.user.role);
//       localStorage.setItem('userName', data.user.fullName);
//       localStorage.setItem('userId', data.user.id);
      
//       onLogin(data.user.role, data.user.fullName);
//       toast.success('Login successful!');
      
//       // Redirect based on role
//       if (data.user.role === 'admin') {
//         navigate('/admin/dashboard');
//       } else {
//         navigate('/user/dashboard');
//       }
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
//       <div className="bg-white rounded-lg shadow-sm border border-gray-100 w-full max-w-md p-10">
        
//         {/* Header Section */}
//         <div className="mb-8">
//           <p className="text-gray-400 text-sm font-medium">Please enter your details</p>
//           <h1 className="text-3xl font-bold text-gray-900 mt-1">Welcome back</h1>
//         </div>

//         {/* Role Toggle */}
//         <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
//           <button
//             type="button"
//             onClick={() => setRole('user')}
//             className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
//               role === 'user' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
//             }`}
//           >
//             Job Seeker
//           </button>
//           <button
//             type="button"
//             onClick={() => setRole('admin')}
//             className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
//               role === 'admin' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
//             }`}
//           >
//             Recruiter
//           </button>
//         </div>

//         {/* Login Form */}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="relative">
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Email address"
//               className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
//               required
//             />
//           </div>

//           <div className="relative">
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Password"
//               className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
//               required
//             />
//           </div>

//           <div className="flex items-center justify-between text-sm">
//             <label className="flex items-center text-gray-600 cursor-pointer">
//               <input type="checkbox" className="mr-2 h-4 w-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500" />
//               Remember for 30 days
//             </label>
//             <button type="button" className="text-blue-600 font-semibold hover:text-blue-700">
//               Forgot password
//             </button>
//           </div>

//           {/* FIXED: Changed from "Sign up" to "Sign in" */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-[#3b82f6] text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition shadow-sm disabled:opacity-50"
//           >
//             {loading ? 'Signing in...' : 'Sign in'}
//           </button>

//           {/* Social Login Button */}
//           <button
//             type="button"
//             className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-3 rounded-md font-semibold hover:bg-gray-50 transition"
//           >
//             <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" alt="Google" className="w-5 h-5" />
//             Sign in with Google
//           </button>
//         </form>

//         {/* Footer */}
//         <div className="mt-8 text-center text-sm text-gray-600">
//           Don't have an account?{' '}
//           <Link to="/register" className="text-blue-600 font-bold hover:underline">
//             Sign up
//           </Link>
//         </div>

//         {/* Demo Credentials */}
//         <div className="mt-6 pt-6 border-t border-gray-100">
//           <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center">
//             Demo: user@example.com / user123
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { login } from '../services/api';

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const data = await login({ email, password, role });
      
      // Store token, user info, and explicit authentication state flag
      localStorage.setItem('token', data.token);
      localStorage.setItem('userRole', data.user.role);
      localStorage.setItem('userName', data.user.fullName);
      localStorage.setItem('userId', data.user.id);
      localStorage.setItem('isAuthenticated', 'true'); // <-- FIXED: Added this line to keep session on reload
      
      onLogin(data.user.role, data.user.fullName);
      toast.success('Login successful!');
      
      // Redirect based on role
      if (data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 w-full max-w-md p-10">
        
        {/* Header Section */}
        <div className="mb-8">
          <p className="text-gray-400 text-sm font-medium">Please enter your details</p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">Welcome back</h1>
        </div>

        {/* Role Toggle */}
        <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
          <button
            type="button"
            onClick={() => setRole('user')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
              role === 'user' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Job Seeker
          </button>
          <button
            type="button"
            onClick={() => setRole('admin')}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition ${
              role === 'admin' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Recruiter
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
              required
            />
          </div>

          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition placeholder-gray-400"
              required
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-600 cursor-pointer">
              <input type="checkbox" className="mr-2 h-4 w-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500" />
              Remember for 30 days
            </label>
            <button type="button" className="text-blue-600 font-semibold hover:text-blue-700">
              Forgot password
            </button>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3b82f6] text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition shadow-sm disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>

          {/* Social Login Button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-3 rounded-md font-semibold hover:bg-gray-50 transition"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" alt="Google" className="w-5 h-5" />
            Sign in with Google
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 font-bold hover:underline">
            Sign up
          </Link>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 pt-6 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center">
            Demo: user@example.com / user123
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;