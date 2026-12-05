# 🎓 Academy Enrollment API Setup Guide

## 📋 Prerequisites

- Node.js 18+ installed
- MySQL database server running
- Basic knowledge of Next.js and MySQL

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

1. **Create Database:**
```sql
CREATE DATABASE academy_db;
USE academy_db;
```

2. **Run the SQL Schema:**
Copy and execute the database schema from the previous conversation to create all tables.

### 3. Environment Configuration

1. **Copy the environment file:**
```bash
cp env.example .env.local
```

2. **Update `.env.local` with your database credentials:**
```env
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=global
DB_PORT=3306
NEXT_PUBLIC_API_URL=http://localhost:5000
NODE_ENV=development
```

### 4. Start the Development Server

```bash
npm run dev
```

## 🔌 API Endpoints

### Enrollment API

#### POST `/api/enrollments`
Submit a new enrollment form.

**Request Body:**
```json
{
  "firstName": "Ahmed",
  "lastName": "Ali",
  "fatherName": "Muhammad Hassan",
  "email": "ahmed.ali@example.com",
  "phone": "+92-300-1234567",
  "address": "House No. 123, Street 5, Sector F-8, Islamabad",
  "preferredSchedule": "morning",
  "preferredStartDate": "2025-02-01",
  "additionalRequirements": "I have basic knowledge of HTML and CSS",
  "courseId": 1,
  "courseTitle": "Complete Web Development Course",
  "coursePrice": "15000",
  "courseCurrency": "PKR"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Enrollment submitted successfully",
  "data": {
    "id": 1,
    "enrollment_number": "ENR-20250115-1234",
    "status": "pending"
  }
}
```

#### GET `/api/enrollments`
Get all enrollments with optional filters.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `status` (optional): Filter by status
- `course_id` (optional): Filter by course
- `search` (optional): Search in names and email

#### PUT `/api/enrollments/[id]`
Update enrollment (admin only).

**Request Body:**
```json
{
  "full_name": "Ahmed Ali Khan",
  "batch_name": "WebDev-B01",
  "starting_date": "2025-02-01",
  "emergency_contact": "+92-301-9876543",
  "status": "enrolled"
}
```

### Fees API

#### POST `/api/fees`
Add payment for a student.

**Request Body:**
```json
{
  "enrollment_id": 1,
  "amount_paid": 5000.00,
  "payment_method": "cash",
  "notes": "Initial payment - 5000 PKR"
}
```

#### GET `/api/fees/[enrollment_id]`
Get payment history for a specific student.

## 🎯 Frontend Integration

### Using the Enrollment Form

```jsx
import EnrollmentForm from '../components/EnrollmentForm';

function CoursePage() {
  const [showForm, setShowForm] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowForm(true)}>
        Enroll Now
      </button>
      
      <EnrollmentForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        courseTitle="Complete Web Development Course"
        coursePrice="15000"
        courseCurrency="PKR"
        courseId={1}
      />
    </div>
  );
}
```

### Using the API Utility

```jsx
import { enrollmentAPI, handleAPIError } from '../utils/api';

// Submit enrollment
try {
  const response = await enrollmentAPI.submitEnrollment(enrollmentData);
  console.log('Enrollment successful:', response);
} catch (error) {
  console.error('Error:', handleAPIError(error));
}

// Get enrollments
const enrollments = await enrollmentAPI.getEnrollments({
  status: 'pending',
  page: 1,
  limit: 10
});
```

## 🗄️ Database Schema Overview

### Tables Created:
1. **courses** - Course information
2. **enrollments** - Student enrollment data
3. **fees** - Payment tracking
4. **teachers** - Instructor information
5. **admin_users** - Admin user management

### Key Features:
- ✅ Automatic enrollment number generation
- ✅ Data validation and error handling
- ✅ Transaction support for data integrity
- ✅ CORS headers for frontend integration
- ✅ Comprehensive error messages
- ✅ Payment tracking with remaining balance

## 🔧 Troubleshooting

### Common Issues:

1. **Database Connection Error:**
   - Check your MySQL server is running
   - Verify database credentials in `.env.local`
   - Ensure database exists

2. **API Not Responding:**
   - Check if Next.js server is running (`npm run dev`)
   - Verify API endpoint URLs
   - Check browser console for errors

3. **Form Validation Errors:**
   - Ensure all required fields are filled
   - Check email format
   - Verify phone number format

### Testing the API:

```bash
# Test enrollment submission
curl -X POST http://localhost:3000/api/enrollments \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "fatherName": "Test Father",
    "email": "test@example.com",
    "phone": "+92-300-1234567",
    "address": "Test Address",
    "preferredSchedule": "morning",
    "courseId": 1,
    "courseTitle": "Test Course"
  }'
```

## 📞 Support

If you encounter any issues:
1. Check the console logs for error messages
2. Verify your database connection
3. Ensure all environment variables are set correctly
4. Check that all required tables exist in your database

---

**Ready to go!** 🚀 Your enrollment system is now fully functional with API integration.

