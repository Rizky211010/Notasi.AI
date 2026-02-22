// API Client for communicating with backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Types
export interface User {
  id: string;
  email: string;
  name: string | null;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    user: User;
    token: string;
  };
  error?: string;
}

export interface ConversionResult {
  id: string;
  conversion_type: 'balok_to_angka' | 'angka_to_balok';
  status: 'processing' | 'completed' | 'failed';
  output_data?: string;
  accuracy?: number;
  processing_time_ms?: number;
  created_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Helper to get auth token
function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
}

// Helper to make API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getAuthToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    return {
      success: false,
      error: 'Gagal terhubung ke server. Pastikan backend sudah berjalan.',
    };
  }
}

// Auth API
export const authApi = {
  register: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse['data']>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    return apiRequest<AuthResponse['data']>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  logout: async (): Promise<ApiResponse<null>> => {
    return apiRequest('/api/auth/logout', {
      method: 'POST',
    });
  },

  getMe: async (): Promise<ApiResponse<User>> => {
    return apiRequest<User>('/api/auth/me');
  },
};

// Conversion API
export const conversionApi = {
  balokToAngka: async (file: File): Promise<ApiResponse<ConversionResult>> => {
    console.log('\n🎵 ========================================');
    console.log('🎵 conversionApi.balokToAngka');
    console.log('🎵 ========================================');
    
    const token = getAuthToken();
    const formData = new FormData();
    formData.append('file', file);

    console.log('📁 File info:');
    console.log('   Name:', file.name);
    console.log('   Type:', file.type);
    console.log('   Size:', file.size, 'bytes');
    console.log('🔗 API URL:', `${API_BASE_URL}/api/convert/balok-to-angka`);
    console.log('🔑 Auth token:', token ? 'Present' : 'None');

    try {
      console.log('🚀 Sending request...');
      
      const response = await fetch(`${API_BASE_URL}/api/convert/balok-to-angka`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      console.log('📡 Response received:');
      console.log('   Status:', response.status, response.statusText);
      console.log('   Content-Type:', response.headers.get('content-type'));
      
      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('application/json')) {
        const text = await response.text();
        console.error('❌ Non-JSON response:', text.substring(0, 200));
        return {
          success: false,
          error: 'Server returned non-JSON response. Check if backend is running.',
        };
      }
      
      const data = await response.json();
      console.log('📦 Response data:', JSON.stringify(data, null, 2));
      
      if (!response.ok) {
        console.error('❌ HTTP Error:', response.status);
        return {
          success: false,
          error: data.error || `HTTP Error: ${response.status}`,
        };
      }
      
      if (data.success) {
        console.log('✅ Conversion successful!');
      } else {
        console.error('❌ Conversion failed:', data.error);
      }
      
      return data;
    } catch (error) {
      console.error('❌ Fetch error:', error);
      return {
        success: false,
        error: `Gagal terhubung ke server: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  },

  angkaToBalok: async (
    notation: string,
    options?: {
      title?: string;
      composer?: string;
      key?: string;
      timeSignature?: string;
    }
  ): Promise<ApiResponse<ConversionResult>> => {
    return apiRequest<ConversionResult>('/api/convert/angka-to-balok', {
      method: 'POST',
      body: JSON.stringify({
        notation,
        ...options,
      }),
    });
  },

  getHistory: async (): Promise<ApiResponse<ConversionResult[]>> => {
    return apiRequest<ConversionResult[]>('/api/convert/history');
  },

  getConversion: async (id: string): Promise<ApiResponse<ConversionResult>> => {
    return apiRequest<ConversionResult>(`/api/convert/${id}`);
  },
};

// Health check
export const healthCheck = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const data = await response.json();
    return data.status === 'healthy';
  } catch {
    return false;
  }
};
