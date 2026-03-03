
import { apiClient } from "../config/apiClient";


// export const fetchRoleAPI = (): Promise<any> =>
//     apiClients<any>('/roles/', 'GET').then(response => response.roles);

export const fetchRoleAPI = (
    page?: number,
    pageSize?: number,
    role_name?: any,
    role_id?: any,
    is_active?: any,

): Promise<any> => {

    const params = {

        ...(page !== undefined && { page }),
        ...(pageSize !== undefined && { page_size: pageSize }),
        ...(role_name && { role_name: role_name }),
        ...(role_id && { role_id: role_id }),
        ...(typeof is_active === "boolean" && { is_active }),

    };

    const queryString = new URLSearchParams(params as Record<string, string>).toString();

    return apiClient<any>(`/roles/${queryString ? `?${queryString}` : ''}`, 'GET');
};



export const createRoleAPI = (data: any): Promise<any> =>
    apiClient<any>('/roles/', 'POST', data)

export const updateRoleAPI = (role_id: any, data: any,): Promise<any> =>
    apiClient<any>(`/roles/${role_id}/`, 'PUT', data)

export const deleteRoleAPI = (role_id: any): Promise<any> =>
    apiClient<any>(`/roles/${role_id}/`, 'DELETE')
