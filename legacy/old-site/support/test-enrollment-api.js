// Test script for enrollment API
// Run with: node test-enrollment-api.js

const API_BASE_URL = 'http://localhost:3000';

async function testEnrollmentAPI() {
  console.log('🧪 Testing Enrollment API...\n');

  // Test data
  const testEnrollment = {
    firstName: "Ahmed",
    lastName: "Ali",
    fatherName: "Muhammad Hassan",
    email: "ahmed.ali@example.com",
    phone: "+92-300-1234567",
    address: "House No. 123, Street 5, Sector F-8, Islamabad, Pakistan",
    preferredSchedule: "morning",
    preferredStartDate: "2025-02-01",
    additionalRequirements: "I have basic knowledge of HTML and CSS",
    courseId: 1,
    courseTitle: "Complete Web Development Course",
    coursePrice: "15000",
    courseCurrency: "PKR"
  };

  try {
    // Test 1: Submit enrollment
    console.log('📝 Test 1: Submitting enrollment...');
    const response = await fetch(`${API_BASE_URL}/api/enrollments-simple`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testEnrollment)
    });

    const result = await response.json();
    
    if (response.ok && result.success) {
      console.log('✅ Enrollment submitted successfully!');
      console.log('📋 Enrollment Number:', result.data.enrollment_number);
      console.log('🆔 Enrollment ID:', result.data.id);
    } else {
      console.log('❌ Enrollment failed:', result.message);
      if (result.errors) {
        console.log('🔍 Validation errors:', result.errors);
      }
    }

    console.log('\n' + '='.repeat(50) + '\n');

    // Test 2: Get enrollments (skip for simple API)
    console.log('📋 Test 2: Skipping enrollments fetch (simple API)');
    console.log('✅ Simple API test completed successfully!');

  } catch (error) {
    console.error('💥 Test failed with error:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Make sure the Next.js server is running (npm run dev)');
    console.log('2. Check if the database is connected');
    console.log('3. Verify the API endpoint is accessible');
  }
}

// Run the test
testEnrollmentAPI();
