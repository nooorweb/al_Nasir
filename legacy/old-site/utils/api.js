// utils/api.js
// Simple API helper for submitting enrollments from main website
import axios from 'axios';

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://portal.globalacademy.com.pk';


// Generic function for calling backend API
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}/api${endpoint}`;

  const defaultOptions = {
    headers: { 'Content-Type': 'application/json' },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API Call Error:', error);
    throw error;
  }
}

export const coursesAPI = {
  async getAll(params = {}) {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/courses${query ? `?${query}` : ''}`);
  },
  async getById(id) {
    return apiCall(`/courses/${id}`);
  },
};



// Enrollment API (only insert)
export const enrollmentAPI = {
  async submitEnrollment(enrollmentData) {
    return apiCall('/enrollments', {
      method: 'POST',
      body: JSON.stringify(enrollmentData),
    });
  },
};

export const verificationAPI = {
  verifyStudent: (enrollmentNumber) =>
    axios.get(`${API_BASE_URL}/api/verify/${enrollmentNumber}`),
};

// Optional helper to prepare form data
export function prepareEnrollmentData(formData, courseInfo) {
  return {
    firstName: formData.firstName,
    lastName: formData.lastName,
    fatherName: formData.fatherName,
    email: formData.email,
    phone: formData.phone,
    cnic: formData.cnic,
    address: formData.address,
    preferredSchedule: formData.preferredSchedule,
    preferredStartDate: formData.preferredStartDate,
    additionalRequirements: formData.additionalRequirements,
    courseId: courseInfo.id,
    courseTitle: courseInfo.title,
    coursePrice:
      typeof courseInfo.fee === 'string' ? courseInfo.fee.replace(/,/g, '') : courseInfo.fee,
    courseCurrency: courseInfo.currency,
  };
}

// Error handler helper
export function handleAPIError(error) {
  if (error.response) {
    // Server responded with error
    return error.response.data.message || 'An error occurred while processing your request';
  } else if (error.request) {
    // Request made but no response
    return 'Unable to connect to server. Please check your internet connection';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
}
