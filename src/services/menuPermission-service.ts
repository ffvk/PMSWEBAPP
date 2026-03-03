import { apiClient } from "../config/apiClient";


export const fetchMenuPermissionAPI = (): Promise<any[]> =>
    apiClient<any>('/menu_permission_router/', 'GET').then(response => response.menu_permissions || []);