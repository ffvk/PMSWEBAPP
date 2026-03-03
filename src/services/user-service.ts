
import { apiClient } from "../config/apiClient";



export const fetchtotalUsersAPI = (month?: string): Promise<any> => {
  const query = month ? `?month=${encodeURIComponent(month)}` : '';
  return apiClient<any>(`/users/${query}`, 'GET');
};

export const fetchAllUserNameAPI = (
  user_name?: string,
  user_id?: any,
): Promise<any> => {
  const params = {
    ...(user_name && { user_name: user_name }),
    ...(user_id && { user_id: user_id }),
  }
  const queryString = new URLSearchParams(params as Record<string, string>).toString();
  return apiClient<any>(`/users/all/username/${queryString ? `?${queryString}` : ''}`, 'GET');
};


export const fetchUsersAPI = (
  page?: number,
  pageSize?: number,
  user_name?: string,
  user_id?: any,
  email?: string,
  phone_number?: any,
  role_name?: any,
  role_id?: any,
  subscription_plan_id?: any,
  is_active?: any,
  month?: any,

): Promise<any> => {
  const params = {

    ...(page !== undefined && { page }),
    ...(pageSize !== undefined && { page_size: pageSize }),
    ...(user_name && { user_name: user_name }),
    ...(user_id && { user_id: user_id }),
    ...(email && { email: email }),
    ...(phone_number && { phone_number: phone_number }),
    ...(role_name && { role_name: role_name }),
    ...(role_id && { role_id: role_id }),
    ...(subscription_plan_id && { subscription_plan_id: subscription_plan_id }),
    ...(typeof is_active === "boolean" && { is_active }),
    ...(month && { month: month }),


  };
  // Construct the query string with URLSearchParams
  const queryString = new URLSearchParams(params as Record<string, string>).toString();

  return apiClient<any>(`/users/${queryString ? `?${queryString}` : ''}`, 'GET');
};

export const fetchUsersByIdAPI = (user_id: any,): Promise<any> =>
  apiClient<any>(`/users/${user_id}`, 'GET').then(response => response.user);

export const createUserAPI = (data: any): Promise<any> =>
  apiClient<any>('/users/', 'POST', data)


export const createRegisterUserAPI = (data: any): Promise<any> =>
  apiClient<any>('/auth/register/', 'POST', data)



export const updateUserAPI = (user_id: any, data: any,): Promise<any> =>
  apiClient<any>(`/users/${user_id}`, 'PUT', data)



export const deleteUserAPI = (id: any): Promise<any> =>
  apiClient<any>(`/users/${id}/`, 'DELETE')




export const fetchCountryAPI = (): Promise<any> =>
  apiClient<any>('/countries/', 'GET').then(response => response.countries);

// export const createApprovedUsersAPI = ( data: any) =>
//   apiRequest<any>(`/superusers/`, 'POST', data);


// export const fetchProfileAPI = (user_id: any): Promise<any> =>
//   apiClient<any>(`/users/${user_id}`, 'GET');


// export const updateProfileAPI = (data: any,): Promise<any> =>
//   apiClient<any>(`/update/profile/`, 'PUT', data)



export const assignFreeTrailAPI = (data: any, user_id: any): Promise<any> =>
  apiClient<any>(`/users/assign_freeTrail/${user_id}`, 'POST', data)


export const subscribePlanAPI = (data: any, user_id: any, subscription_plan_id: any): Promise<any> =>
  apiClient<any>(`/users/subscribe_plan/${user_id}/${subscription_plan_id}`, 'POST', data)


export const fetchAllSubscribersAPI = (
  month?: any,
): Promise<any> => {

  const params = {
    ...(month && { month: month }),
  };

  const queryString = new URLSearchParams(params as Record<string, string>).toString();
  return apiClient<any>(`/users/all/subscribers${queryString ? `?${queryString}` : ''}`, 'GET');
}

export const fetchAllFreeSubscribersAPI = (): Promise<any> =>
  apiClient<any>(`/users/all/free-subscribers`, 'GET');

export const fetchAllPendingRenewalsAPI = (month?: any): Promise<any> => {
  const params = {
    ...(month && { month: month }),
  };

  const queryString = new URLSearchParams(params as Record<string, string>).toString();
  return apiClient<any>(`/users/all/pending-renewals${queryString ? `?${queryString}` : ''}`, 'GET');

}

export const fetchAllrecentSubscribersAPI = (): Promise<any> =>
  apiClient<any>(`/users/all/recent-subscribers`, 'GET');

export const fetchAllMonthlySubscribersAPI = (): Promise<any> =>
  apiClient<any>(`/users/all/recent/monthly-subscribers`, 'GET');


export const fetchAllImagesAPI = (
  user_id?: any,
  month?: any,
): Promise<any> => {

  const params = {
    ...(month && { month: month }),
  };

  const queryString = new URLSearchParams(params as Record<string, string>).toString();
  return apiClient<any>(`/users/all/converted-images/${user_id}/${queryString ? `?${queryString}` : ''}`, 'GET');
}

// export const fetchAllImagesAPI = (user_id: any): Promise<any> =>
//   apiClient<any>(`/users/all/converted-images/${user_id}`, 'GET');

export const fetchAllMonthlyImagesAPI = (user_id: any): Promise<any> =>
  apiClient<any>(`/users/all/recent/monthly-converted-images/${user_id}`, 'GET');


export const fetchAllRecentConvertedImagesAPI = (user_id: any): Promise<any> =>
  apiClient<any>(`/users/all/recent-converted-img//${user_id}`, 'GET');


export const triggerNextQueuedPlanAPI = (): Promise<any> =>
  apiClient<any>(`/users/activate-next-queued-plan`, 'POST');
