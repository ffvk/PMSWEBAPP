

import { apiClient } from "../config/apiClient";


export const fetchMenuListAPI = (role_id: any): Promise<any> =>
    apiClient<any>(`/menu_privilege/menu-list?role_id=${role_id}`, 'GET').then(response => response.menu_list);


export const fetchMenuPrivilegeAPI = (): Promise<any> =>
    apiClient<any>('/menu_privilege/', 'GET').then(response => response.menu_privilege);

export const createMenuPrivilegeAPI = (data: any): Promise<any> =>
    apiClient<any>('/menu_privilege/', 'POST', data)

export const updateMenuPrivilegeAPI = (menu_privilege_id: any, data: any,): Promise<any> =>
    apiClient<any>(`/menu_privilege/${menu_privilege_id}/`, 'PUT', data)

export const deleteMenuPrivilegeAPI = (menu_privilege_id: any): Promise<any> =>
    apiClient<any>(`/menu_privilege/${menu_privilege_id}/`, 'DELETE')
