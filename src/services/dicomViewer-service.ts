import { apiClient } from "../config/apiClient";


export const previewDicomAPI = async (file: File): Promise<any> => {
    const formData = new FormData();
    formData.append("file", file);

    return apiClient(
        "/dicom_viewer/preview-dicom/",
        "POST",
        formData
    );
};


// export const previewDicomFromUrlAPI = (url: string): Promise<any> => {
//     return apiClient<any>(`/dicom_viewer/preview-dicom-from-url/?url=${encodeURIComponent(url)}`, 'GET');
// };
