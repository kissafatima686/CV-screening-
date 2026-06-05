

// import React, { useState, useEffect } from 'react';
// // REMOVE: import { BrowserRouter as Router } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import AppRoutes from './routes/AppRoutes';

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [userRole, setUserRole] = useState(null);
//   const [userName, setUserName] = useState('');

//   useEffect(() => {
//     const auth = localStorage.getItem('isAuthenticated');
//     const role = localStorage.getItem('userRole');
//     const name = localStorage.getItem('userName');
    
//     if (auth === 'true') {
//       setIsAuthenticated(true);
//       setUserRole(role);
//       setUserName(name);
//     }
//   }, []);

//   const handleLogin = (role, name) => {
//     setIsAuthenticated(true);
//     setUserRole(role);
//     setUserName(name);
//     localStorage.setItem('isAuthenticated', 'true');
//     localStorage.setItem('userRole', role);
//     localStorage.setItem('userName', name);
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     setUserRole(null);
//     setUserName('');
//     localStorage.removeItem('isAuthenticated');
//     localStorage.removeItem('userRole');
//     localStorage.removeItem('userName');
//   };

//   return (
//     // REMOVE: <Router> wrapper
//     <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
//       <Navbar 
//         isAuthenticated={isAuthenticated} 
//         userRole={userRole} 
//         userName={userName} 
//         onLogout={handleLogout} 
//       />
//       <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
//         <AppRoutes 
//           isAuthenticated={isAuthenticated} 
//           userRole={userRole} 
//           onLogin={handleLogin} 
//         />
//       </main>
//       <Footer />
//       <ToastContainer position="top-right" autoClose={3000} />
//     </div>
//     // REMOVE: </Router>
//   );
// }

// export default App;

import React, { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {
  // Synchronously initialize state straight from localStorage on application load
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('userRole') || null;
  });

  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('userName') || '';
  });

  const handleLogin = (role, name) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setUserName(name);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', name);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setUserName('');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
      <Navbar 
        isAuthenticated={isAuthenticated} 
        userRole={userRole} 
        userName={userName} 
        onLogout={handleLogout} 
      />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        <AppRoutes 
          isAuthenticated={isAuthenticated} 
          userRole={userRole} 
          onLogin={handleLogin} 
        />
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;