import { apiClient } from "../config/apiClient";

export const fetchStateAPI = (
    // state_id: any,
    country_id: any
): Promise<any> => {
    const params = {
        // ...(state_id && { state_id: state_id }),
        ...(country_id && { country_id: country_id }),
    };

    const queryString = new URLSearchParams(params as Record<string, string>).toString();
    // apiClients<any>('/state/', 'GET').then(response => response.state)
    return apiClient<any>(`/state/${queryString ? `?${queryString}` : ''}`, 'GET').then(response => response.state);

}

export const createStateAPI = (data: any): Promise<any> =>
    apiClient<any>('/state', 'POST', data)


export const updateStateAPI = (state_id: any, data: any): Promise<any> =>
    apiClient<any>(`/state/${state_id}`, 'PUT', data)


export const deleteStateAPI = (state_id: any): Promise<any> =>
    apiClient<any>(`/state/${state_id}`, 'DELETE')


