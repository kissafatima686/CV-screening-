# CV Screening Application

A full-stack web application for managing job postings, applications, and CV screening with automated skill matching and resume parsing.

## Features

- **Job Management**: Create, update, and manage job listings
- **Application System**: Candidates can apply for jobs with resume upload
- **Resume Parsing**: Automatic extraction of skills and information from resumes
- **Skill Matching**: AI-powered matching between candidate skills and job requirements
- **Admin Dashboard**: Comprehensive dashboard for managing applicants and jobs
- **User Authentication**: Secure login and registration system
- **Candidate Profiles**: Detailed candidate profile management
- **Analytics**: Track applications and hiring metrics

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication tokens
- **Multer** - File upload handling

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS** - Styling

## Project Structure

```
CV/
├── back-end/
│   ├── models/              # MongoDB schemas
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   │   └── Profile.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── jobs.js
│   │   ├── applications.js
│   │   ├── profile.js
│   │   └── admin.js
│   ├── middleware/          # Custom middleware
│   │   ├── auth.js          # JWT verification
│   │   ├── upload.js        # File upload handler
│   │   └── errorHandler.js
│   ├── utils/               # Utility functions
│   │   ├── resumeParser.js  # Resume parsing
│   │   └── skillMatcher.js  # Skill matching algorithm
│   ├── uploads/             # Uploaded files (resumes)
│   ├── server.js            # Main server file
│   ├── seed.js              # Database seeding
│   └── package.json
│
├── my-react-app/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── JobListings.jsx
│   │   │   ├── JobApply.jsx
│   │   │   ├── MyApplications.jsx
│   │   │   ├── ApplicantsList.jsx
│   │   │   ├── CandidateDetails.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── ManageJobs.jsx
│   │   │   └── Analytics.jsx
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── services/        # API services
│   │   │   └── api.js
│   │   ├── routes/
│   │   │   └── AppRoutes.jsx
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd back-end
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

4. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd my-react-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

### For Job Seekers
1. Register a new account
2. Complete your profile
3. Browse available job listings
4. Apply for jobs with your resume
5. Track your applications from the dashboard

### For Employers/Admin
1. Login with admin credentials
2. Create and manage job postings
3. View applicants and their details
4. Review skill-matched candidates
5. Analyze hiring metrics from the analytics dashboard

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job details
- `POST /api/jobs` - Create job (admin only)
- `PUT /api/jobs/:id` - Update job (admin only)
- `DELETE /api/jobs/:id` - Delete job (admin only)

### Applications
- `GET /api/applications` - Get applications
- `POST /api/applications` - Submit application
- `PUT /api/applications/:id` - Update application status

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update profile

### Admin
- `GET /api/admin/applicants` - List all applicants
- `GET /api/admin/analytics` - Get analytics data

## Resume Parser

The application includes automatic resume parsing that extracts:
- Personal information
- Contact details
- Skills
- Experience
- Education

## Skill Matcher

The skill matching algorithm:
- Compares candidate skills with job requirements
- Calculates compatibility scores
- Prioritizes candidates based on match percentage

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@cvscreening.com or open an issue on GitHub.

## Authors

- Kissa Fatima

---

**Repository**: https://github.com/kissafatima686/CV-screening-.git
