# CampusConnect Backend API

Production-ready backend for **CampusConnect** - The Verified Campus Network. A college-exclusive talent verification and alumni referral platform.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Student, Alumni, Admin)
  - Secure password hashing with bcrypt

- **Student Features**
  - Profile management
  - Project portfolio
  - Skill assessment and verification
  - Badge system (Bronze, Silver, Gold)
  - Resume upload

- **Alumni Features**
  - Advanced student search with filters
  - Referral system
  - Student profile viewing

- **Admin Features**
  - User management
  - Verification approval system
  - Question bank management
  - Dashboard statistics

- **File Management**
  - Cloudinary integration for file uploads
  - Profile images, resumes, and project images
  - Automatic file deletion on update

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **File Storage**: Cloudinary
- **Security**: Helmet, CORS, Express Rate Limit
- **Validation**: Express Validator
- **Logging**: Morgan

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.js                 # MongoDB configuration
│   │   └── cloudinary.js         # Cloudinary configuration
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── studentController.js  # Student operations
│   │   ├── alumniController.js   # Alumni operations
│   │   ├── adminController.js    # Admin operations
│   │   └── uploadController.js   # File upload handling
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Project.js           # Project model
│   │   ├── Assessment.js        # Assessment model
│   │   ├── Referral.js          # Referral model
│   │   └── Question.js          # Question model
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   ├── studentRoutes.js     # Student endpoints
│   │   ├── alumniRoutes.js      # Alumni endpoints
│   │   ├── adminRoutes.js       # Admin endpoints
│   │   └── uploadRoutes.js      # Upload endpoints
│   ├── middlewares/
│   │   ├── auth.js              # Authentication middleware
│   │   └── errorHandler.js      # Error handling
│   ├── services/
│   │   ├── authService.js       # Auth business logic
│   │   ├── studentService.js    # Student business logic
│   │   ├── alumniService.js     # Alumni business logic
│   │   ├── adminService.js      # Admin business logic
│   │   ├── verificationService.js # Assessment logic
│   │   ├── searchService.js     # Search functionality
│   │   └── cloudinaryService.js # File operations
│   ├── validations/
│   │   ├── authValidation.js    # Auth validators
│   │   ├── studentValidation.js # Student validators
│   │   ├── alumniValidation.js  # Alumni validators
│   │   └── adminValidation.js   # Admin validators
│   ├── utils/
│   │   ├── ErrorResponse.js     # Custom error class
│   │   ├── asyncHandler.js      # Async error wrapper
│   │   ├── ApiResponse.js       # Response formatter
│   │   ├── jwtUtils.js          # JWT utilities
│   │   └── validationHelper.js  # Validation helper
│   ├── app.js                   # Express app setup
│   └── server.js                # Server entry point
├── .env.example                 # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🔧 Installation

### Prerequisites

- Node.js >= 18.0.0
- MongoDB Atlas account
- Cloudinary account

### Steps

1. **Clone the repository**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
PORT=5000
NODE_ENV=development

MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=30d

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

ASSESSMENT_PASS_THRESHOLD=70
ASSESSMENT_RETRY_DAYS=7
```

4. **Start the server**

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user | Private |
| POST | `/logout` | Logout user | Private |

### Student Routes (`/api/students`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/me` | Get student profile | Student |
| PUT | `/update-profile` | Update profile | Student |
| POST | `/add-project` | Add project | Student |
| GET | `/projects` | Get projects | Student |
| PUT | `/projects/:id` | Update project | Student |
| DELETE | `/projects/:id` | Delete project | Student |
| POST | `/take-assessment` | Take assessment | Student |
| GET | `/assessment-history` | Get assessment history | Student |

### Alumni Routes (`/api/alumni`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/search` | Search students | Alumni |
| POST | `/send-referral` | Send referral | Alumni |
| GET | `/referrals` | Get referrals | Alumni |
| GET | `/students/:id` | Get student profile | Alumni |
| GET | `/departments` | Get departments | Alumni |
| GET | `/skills` | Get skills | Alumni |

### Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/users` | Get all users | Admin |
| GET | `/verification-attempts` | Get assessments | Admin |
| PUT | `/approve-verification/:userId` | Approve verification | Admin |
| POST | `/add-question` | Add question | Admin |
| PUT | `/update-question/:id` | Update question | Admin |
| DELETE | `/delete-question/:id` | Delete question | Admin |
| GET | `/questions` | Get questions | Admin |
| GET | `/dashboard-stats` | Get statistics | Admin |

### Upload Routes (`/api/upload`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/profile-image` | Upload profile image | Private |
| POST | `/resume` | Upload resume | Student |
| POST | `/project-image` | Upload project image | Student |

## 🔒 Security Features

- **Helmet**: Sets secure HTTP headers
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Protects against brute force attacks
- **JWT Authentication**: Stateless authentication
- **Password Hashing**: bcrypt with salt rounds
- **Input Validation**: Express Validator
- **Error Handling**: Centralized error management

## 📊 Database Models

### User
- Authentication credentials
- Profile information
- Skills and verification status
- Badge level
- Projects and referrals

### Project
- Project details
- Links (GitHub, Demo)
- Images
- Associated user

### Assessment
- User assessments
- Score and status
- Questions and answers
- Badge awarded

### Referral
- Alumni to student referrals
- Message and status
- Timestamps

### Question
- Skill-based questions
- Multiple choice options
- Difficulty levels
- Active status

## 🎯 Verification System

The verification engine evaluates students based on:
- Skill assessments
- Score thresholds (default: 70%)
- Badge assignment:
  - **Bronze**: 70-79%
  - **Silver**: 80-89%
  - **Gold**: 90-100%
- Retry restriction (7 days by default)

## 🔍 Search & Filtering

Alumni can search students with:
- Text search (name, skills)
- Department filter
- Graduation year filter
- Verification status filter
- Gold badge filter
- Sorting options (latest, gold first, most referrals)

## 📝 Logging

- Development: Detailed request logging
- Production: Combined Apache-style logs
- Error tracking with stack traces

## 🚨 Error Handling

All errors are handled consistently with:
- HTTP status codes
- Descriptive messages
- Stack traces (development only)
- Mongoose error translation

## 🧪 Testing

Test the API using:
- Postman
- Thunder Client
- cURL
- Any HTTP client

Health check endpoint:
```bash
curl http://localhost:5000/health
```

## 📦 Dependencies

### Production
- express
- mongoose
- jsonwebtoken
- bcrypt
- cloudinary
- express-fileupload
- express-validator
- helmet
- cors
- morgan
- express-rate-limit
- dotenv

### Development
- nodemon

## 🤝 Contributing

1. Follow the existing code structure
2. Use meaningful commit messages
3. Test all endpoints before committing
4. Update documentation as needed

## 📄 License

MIT

## 👨‍💻 Author

CampusConnect Development Team

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ for connecting campus talent with opportunities**
