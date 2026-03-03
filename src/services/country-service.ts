import { apiClient } from "../config/apiClient";

export const fetchCountryAPI = (): Promise<any> =>
    apiClient<any>('/country/', 'GET').then(response => response.countries)

export const createCountryAPI = (data: any): Promise<any> =>
    apiClient<any>('/country', 'POST', data)


export const updateCountryAPI = (country_id: any, data: any): Promise<any> =>
    apiClient<any>(`/country/${country_id}`, 'PUT', data)


export const deleteCountryAPI = (country_id: any): Promise<any> =>
    apiClient<any>(`/country/${country_id}`, 'DELETE')


