

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error('VITE_API_BASE_URL is not defined in the environment variables.');
}

const getAuthToken = (): string | null => {
  return localStorage.getItem('accessToken');
};

export const apiClient = async <T = any>(
  endpoint: string,
  method: string = 'GET',
  data?: any,
  options: RequestInit & { responseType?: 'json' | 'blob' } = {}
): Promise<T> => {
  if (endpoint.includes('auth/?action=login')) {
    localStorage.clear();
  }

  const token = getAuthToken();
  const isFormData = data instanceof FormData;

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  // Only add content-type if not sending FormData (it sets its own boundaries)
  if (!isFormData && data) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: data ? (isFormData ? data : JSON.stringify(data)) : undefined,
      ...options,
    });

    // Global Unauthorized / Forbidden handling
    if (response.status === 403) {
      localStorage.clear();
      window.location.href = "/unauthorize"; // <-- redirect to unauthorized page
      return Promise.reject(new Error("Unauthorized"));
    }

    if (!response.ok) {
      const errorBody = await response.json();
      if (typeof errorBody === 'object' && errorBody !== null) {
        if ('message' in errorBody && typeof errorBody.message === 'string') {
          throw new Error(errorBody.message);
        }
        if ('detail' in errorBody && typeof errorBody.detail === 'string') {
          throw new Error(errorBody.detail);
        }
      }
      throw new Error('Something went wrong');
    }

    if (options.responseType === 'blob') {
      return response.blob() as Promise<T>;
    }

    return response.json() as Promise<T>;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    } else {
      throw new Error('An unexpected error occurred');
    }
  }
};
