const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

interface ApiResponse<T> {
  data?: T;
  message: string;
  tempToken?: string;
  email?: string;
  error?: string;
}

export const api = {
  // Auth endpoints
  registerOwner: async (data: {
    name: string;
    email: string;
    phoneNumber: string;
    password: string;
  }): Promise<ApiResponse<{ email: string }>> => {
    const response = await fetch(`${API_BASE_URL}/auth/register/owner`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Registration failed');
    }

    return response.json();
  },

  verifyOtp: async (email: string, otp: string): Promise<ApiResponse<{ tempToken: string }>> => {
    const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, otp }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'OTP verification failed');
    }

    return response.json();
  },

  login: async (data: { email: string; password: string }): Promise<ApiResponse<{ token: string }>> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }

    return response.json();
  },

  registerCompany: async (companyData: any, token: string): Promise<ApiResponse<any>> => {
    const response = await fetch(`${API_BASE_URL}/auth/register/company`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(companyData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Company registration failed');
    }

    return response.json();
  },
};
