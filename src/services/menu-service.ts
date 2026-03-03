import { apiClient} from "../config/apiClient";

export const fetchMenuAPI = (): Promise<any> =>
    apiClient<any>('/menu/', 'GET').then(response => response.menu);