import { apiClient } from "../config/apiClient";

export const fetchFeedBackAPI = (
    page?: number,
    pageSize?: number,
    name?: any,
    email?: any,
    feed_back_type?: any,
    feed_back_status?: any,

): Promise<any> => {

    const params = {

        ...(page !== undefined && { page }),
        ...(pageSize !== undefined && { page_size: pageSize }),
        ...(name && { name: name }),
        ...(email && { email: email }),
        ...(feed_back_type && { feed_back_type: feed_back_type }),
        ...(feed_back_status && { feed_back_status: feed_back_status }),

    };

    const queryString = new URLSearchParams(params as Record<string, string>).toString();

    return apiClient<any>(`/feedback/${queryString ? `?${queryString}` : ''}`, 'GET');
}


export const fetchFeedBackByIdAPI = (feed_back_id: any,): Promise<any> =>
    apiClient<any>(`/feedback/${feed_back_id}`, 'GET').then(response => response.feed_back);

export const createFeedBackAPI = (data: any): Promise<any> =>
    apiClient<any>('/feedback/', 'POST', data)

export const updateFeedBackAPI = (feed_back_id: any, data: any,): Promise<any> =>
    apiClient<any>(`/feedback/${feed_back_id}/`, 'PUT', data)

export const updateFeedBackStatusAPI = (feed_back_id: any, data: any,): Promise<any> =>
    apiClient<any>(`/feedback/status/${feed_back_id}/`, 'PUT', data)

export const deleteFeedBackAPI = (feed_back_id: any): Promise<any> =>
    apiClient<any>(`/feedback/${feed_back_id}/`, 'DELETE')


