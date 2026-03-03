import { apiClient } from "../config/apiClient";

// export const fetchCityAPI = (): Promise<any> =>
//     apiClients<any>('/city/', 'GET').then(response => response.city)

export const createCityAPI = (data: any): Promise<any> =>
    apiClient<any>('/city', 'POST', data)


export const updateCityAPI = (city_id: any, data: any): Promise<any> =>
    apiClient<any>(`/city/${city_id}`, 'PUT', data)


export const deleteCityAPI = (city_id: any): Promise<any> =>
    apiClient<any>(`/city/${city_id}`, 'DELETE')


export const fetchCityAPI = (
    state_id: any,
    // city_id: any
): Promise<any> => {
    const params = {
        ...(state_id && { state_id: state_id }),
        // ...(city_id && { city_id: city_id }),
    };

    const queryString = new URLSearchParams(params as Record<string, string>).toString();
    // apiClient<any>('/state/', 'GET').then(response => response.state)
    return apiClient<any>(`/city/${queryString ? `?${queryString}` : ''}`, 'GET').then(response => response.city);

}