# CampusConnect API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication
Most endpoints require authentication using JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 📌 Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Access:** Public

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "department": "Computer Science",
  "graduationYear": 2024
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "student",
      "department": "Computer Science",
      "graduationYear": 2024,
      "verificationStatus": "not_attempted",
      "badgeLevel": "none"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 2. Login User
**POST** `/auth/login`

**Access:** Public

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### 3. Get Current User
**GET** `/auth/me`

**Access:** Private

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User retrieved successfully",
  "data": {
    "user": { ... }
  }
}
```

---

## 👨‍🎓 Student Endpoints

### 1. Get Student Profile
**GET** `/students/me`

**Access:** Private (Student only)

**Response (200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "student",
      "department": "Computer Science",
      "graduationYear": 2024,
      "skills": ["JavaScript", "React", "Node.js"],
      "projects": [...],
      "verificationStatus": "verified",
      "badgeLevel": "gold"
    }
  }
}
```

### 2. Update Profile
**PUT** `/students/update-profile`

**Access:** Private (Student only)

**Request Body:**
```json
{
  "name": "John Updated",
  "department": "Software Engineering",
  "skills": ["JavaScript", "React", "Node.js", "MongoDB"]
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "user": { ... }
  }
}
```

### 3. Add Project
**POST** `/students/add-project`

**Access:** Private (Student only)

**Request Body:**
```json
{
  "title": "E-Commerce Platform",
  "description": "A full-stack e-commerce platform built with MERN stack",
  "githubLink": "https://github.com/user/project",
  "demoLink": "https://demo.example.com",
  "projectImage": "https://cloudinary.com/image.jpg"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Project added successfully",
  "data": {
    "project": {
      "_id": "...",
      "userId": "...",
      "title": "E-Commerce Platform",
      "description": "...",
      "githubLink": "...",
      "demoLink": "...",
      "projectImage": "...",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### 4. Take Assessment
**POST** `/students/take-assessment`

**Access:** Private (Student only)

**Request Body:**
```json
{
  "skills": ["javascript", "react"],
  "answers": ["option1", "option2", "option3", "option4", "option5"]
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Assessment completed successfully",
  "data": {
    "assessment": { ... },
    "passed": true,
    "score": 85,
    "badgeAwarded": "silver",
    "totalQuestions": 10,
    "correctAnswers": 8
  }
}
```

### 5. Get Assessment History
**GET** `/students/assessment-history?page=1&limit=10`

**Access:** Private (Student only)

**Response (200):**
```json
{
  "success": true,
  "message": "Assessment history retrieved successfully",
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

---

## 🎓 Alumni Endpoints

### 1. Search Students
**GET** `/alumni/search?verifiedOnly=true&goldBadge=false&department=Computer Science&page=1&limit=10&sortBy=goldFirst`

**Access:** Private (Alumni only)

**Query Parameters:**
- `verifiedOnly` (boolean): Filter verified students only
- `goldBadge` (boolean): Filter gold badge holders
- `department` (string): Filter by department
- `graduationYear` (number): Filter by graduation year
- `skill` (string): Filter by skill
- `searchText` (string): Text search on name and skills
- `page` (number): Page number
- `limit` (number): Items per page
- `sortBy` (string): Sort option (latest, goldFirst, mostReferrals)

**Response (200):**
```json
{
  "success": true,
  "message": "Students retrieved successfully",
  "data": [
    {
      "_id": "...",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "department": "Computer Science",
      "graduationYear": 2024,
      "skills": ["Python", "Django", "ML"],
      "verificationStatus": "gold",
      "badgeLevel": "gold",
      "projects": [...]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### 2. Send Referral
**POST** `/alumni/send-referral`

**Access:** Private (Alumni only)

**Request Body:**
```json
{
  "toUserId": "student_user_id",
  "message": "I would like to refer you for a position at our company. Your skills align well with our requirements."
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Referral sent successfully",
  "data": {
    "referral": {
      "_id": "...",
      "fromUser": { ... },
      "toUser": { ... },
      "message": "...",
      "status": "pending",
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

### 3. Get Referrals Sent
**GET** `/alumni/referrals?status=pending&page=1&limit=10`

**Access:** Private (Alumni only)

**Query Parameters:**
- `status` (string): Filter by status (pending, accepted, rejected)
- `page` (number): Page number
- `limit` (number): Items per page

**Response (200):**
```json
{
  "success": true,
  "message": "Referrals retrieved successfully",
  "data": [...],
  "pagination": { ... }
}
```

---

## 👨‍💼 Admin Endpoints

### 1. Get All Users
**GET** `/admin/users?role=student&verificationStatus=verified&page=1&limit=10`

**Access:** Private (Admin only)

**Query Parameters:**
- `role` (string): Filter by role (student, alumni, admin)
- `verificationStatus` (string): Filter by verification status
- `department` (string): Filter by department
- `page` (number): Page number
- `limit` (number): Items per page

**Response (200):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": [...],
  "pagination": { ... }
}
```

### 2. Add Question
**POST** `/admin/add-question`

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "skill": "javascript",
  "questionText": "What is the output of typeof null?",
  "options": ["null", "undefined", "object", "number"],
  "correctAnswer": "object",
  "difficulty": "medium"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Question added successfully",
  "data": {
    "question": { ... }
  }
}
```

### 3. Approve Verification
**PUT** `/admin/approve-verification/:userId`

**Access:** Private (Admin only)

**Request Body:**
```json
{
  "verificationStatus": "gold",
  "badgeLevel": "gold"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User verification updated successfully",
  "data": {
    "user": { ... }
  }
}
```

### 4. Get Dashboard Stats
**GET** `/admin/dashboard-stats`

**Access:** Private (Admin only)

**Response (200):**
```json
{
  "success": true,
  "message": "Dashboard statistics retrieved successfully",
  "data": {
    "stats": {
      "totalUsers": 150,
      "totalStudents": 100,
      "totalAlumni": 45,
      "verifiedStudents": 60,
      "goldBadgeStudents": 20,
      "totalAssessments": 85,
      "totalQuestions": 200,
      "verificationRate": "60.00"
    }
  }
}
```

---

## 📤 Upload Endpoints

### 1. Upload Profile Image
**POST** `/upload/profile-image`

**Access:** Private

**Content-Type:** `multipart/form-data`

**Form Data:**
- `profileImage`: Image file (JPEG, PNG, WEBP, max 5MB)

**Response (200):**
```json
{
  "success": true,
  "message": "Profile image uploaded successfully",
  "data": {
    "profileImage": "https://res.cloudinary.com/..."
  }
}
```

### 2. Upload Resume
**POST** `/upload/resume`

**Access:** Private (Student only)

**Content-Type:** `multipart/form-data`

**Form Data:**
- `resume`: PDF file (max 10MB)

**Response (200):**
```json
{
  "success": true,
  "message": "Resume uploaded successfully",
  "data": {
    "resumeUrl": "https://res.cloudinary.com/..."
  }
}
```

### 3. Upload Project Image
**POST** `/upload/project-image`

**Access:** Private (Student only)

**Content-Type:** `multipart/form-data`

**Form Data:**
- `projectImage`: Image file (JPEG, PNG, WEBP, max 5MB)

**Response (200):**
```json
{
  "success": true,
  "message": "Project image uploaded successfully",
  "data": {
    "projectImage": "https://res.cloudinary.com/..."
  }
}
```

---

## ❌ Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error message here",
  "error": "Detailed error information (development only)"
}
```

### Common Status Codes:
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

---

## 🔐 Role-Based Access

| Role | Permissions |
|------|------------|
| **Student** | Manage own profile, projects, take assessments, view referrals received |
| **Alumni** | Search students, send referrals, view own referrals |
| **Admin** | Manage users, questions, approve verifications, view statistics |

---

## 🚦 Rate Limits

- **Auth Routes**: 10 requests per 15 minutes per IP
- **API Routes**: 100 requests per 15 minutes per IP

---

## 📝 Notes

1. All timestamps are in ISO 8601 format
2. IDs use MongoDB ObjectId format
3. Passwords are hashed and never returned in responses
4. File uploads require `multipart/form-data` content type
5. JWT tokens expire after 30 days by default
6. Assessment retry is restricted to 7 days after last attempt
