
import { apiClient } from "../config/apiClient";


// const apiRequest = async <T extends ApiResponse>(
//   url: string,
//   method: 'POST',
//   data?: object
// ): Promise<T> => {
//   const response = await fetch(url, {
//     method,
//     headers: { 'Content-Type': 'application/json' },
//     body: data ? JSON.stringify(data) : undefined,
//   });

//   const result = (await response.json()) as T;

//   if (!response.ok) {
//     const errorMessage = result.error || 'An error occurred';
//     throw new Error(errorMessage);
//   }

//   return result;
// };

// export const login = (data: LoginSchema): Promise<LoginResponse> =>
//   apiClient<LoginResponse>('auth/?action=login', 'POST', data);

export const loginAPI = (data: any): Promise<any> =>
  apiClient<any>('/auth/login', 'POST', data,);



// export const signup = (data: SignUpSchema): Promise<SignupResponse> =>
//   apiClient<SignupResponse>('auth/?action=register', 'POST', data);

export const forgotpassword = (data: any): Promise<any> =>
  apiClient<any>('/auth/forgot-password/', 'POST', data);


export const fetchRoleAPI = (): Promise<any> =>
  apiClient<any>('/roles/', 'GET')

export const updatePasswordAPI = (old_password: string, new_password: string): Promise<any> => {
  const queryParams = new URLSearchParams({
    old_password: old_password,
    new_password: new_password,
  });

  return apiClient<any>(`/auth/update-password?${queryParams.toString()}`, 'PUT');
};

// export const profileAPI = (): Promise<any> =>
//   apiClient<any>('profile/', 'GET');


// export const fetchRolesApi = (): Promise<any> =>
//   apiClient<any>('role/', 'GET');

// export const fetchStatusApi = (): Promise<any> =>
//   apiClient<any>('status/', 'GET');

export const resetPasswordAPI = (
  data: any

): Promise<any> =>
  apiClient<any>(
    '/auth/reset-password/', 'POST', data);






// export const LogOut = () => {
//   // Clear access token from localStorage
//   console.log("logout call")
//   localStorage.removeItem('accessToken');

//   // Redirect to the homepage
//   window.location.href = 'http://localhost:3000/auth/sign-in';
// };

export const verifyEmailAPI = (token: string): Promise<any> =>
  apiClient<any>(`/auth/verify-email?token=${encodeURIComponent(token)}`, 'GET');


// export const createPasswordAPI = (data: any, token: string): Promise<any> =>
//   apiClient<any>(`/auth/create-password?token=${encodeURIComponent(token)}`, 'POST', data);


export const createPasswordAPI = (data: any, token: string): Promise<any> =>
  apiClient<any>(`/auth/create-password?token=${encodeURIComponent(token)}`, 'POST', data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });



export const sendLimitFinishEmailAPI = (email: string,
  user_name: string,
  subscription_plan: string): Promise<any> => {
  const queryParams = new URLSearchParams({
    email,
    user_name,
    subscription_plan,
  });

  return apiClient<any>(`/users/send-limit-finish-email?${queryParams.toString()}`, 'POST');
};


// export const sendEndDateFinishEmailAPI = (email: string,
//   user_name: string,
//   subscription_plan: string, expiry_date: string): Promise<any> => {
//   const queryParams = new URLSearchParams({
//     email,
//     user_name,
//     subscription_plan,
//     expiry_date
//   });

//   return apiClients<any>(`/auth/send-limit-finish-email?${queryParams.toString()}`, 'POST');
// }

