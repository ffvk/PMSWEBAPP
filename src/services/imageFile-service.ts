import { apiClient } from "../config/apiClient";

export const singleFileUploadPODAPI = (file: File, conversionType: any): Promise<any> => {
    const formData = new FormData();
    formData.append("file", file);

    formData.append("selected_type", conversionType);

    return apiClient<any>(`/image_file/singleFile_upload/`, "POST", formData);
};


export const viewFileAPI = (file_id: any): Promise<Blob> =>
    apiClient<Blob>(`/image_file/get_converted_img/${file_id}`, 'GET', null, {
        headers: {},
        responseType: 'blob'
    } as any);


export const multipleFileUploadAPI = (files: File[], conversionType: any): Promise<any> => {
    const formData = new FormData();
    files.forEach(file => {
        formData.append("files", file);  // 'files' must match the key expected in FastAPI
    });
    formData.append("selected_type", conversionType);

    return apiClient<any>(`/image_file/multipleFile_upload/`, "POST", formData);
};


export const downloadMultipleDicomFilesAPI = (fileIds: number[]): Promise<Blob> => {
    const queryParams = fileIds.map(id => `file_ids=${id}`).join("&");

    return apiClient<Blob>(
        `/image_file/get_multiple_converted_imgs/?${queryParams}`,
        "GET",
        null,
        {
            headers: {},
            responseType: "blob" // Important to get a ZIP blob
        } as any
    );
};




export const getAllConvertedFilesAPI = async (
    userId?: number,
    page?: number,
    pageSize?: number,
    original_file_name?: any,
    converted_file_name?: any,
    // convert_type?: any,
    convert_type?: 'DICOM' | 'JPG',
    user_name?: any,
    file_status?: any,


): Promise<any> => {

    const params = {

        ...(page !== undefined && { page }),
        ...(pageSize !== undefined && { page_size: pageSize }),
        ...(original_file_name && { original_file_name: original_file_name }),
        ...(converted_file_name && { converted_file_name: converted_file_name }),
        ...(convert_type && { convert_type: convert_type }),
        ...(user_name && { user_name: user_name }),
        ...(file_status && { file_status: file_status }),


    };

    const queryString = new URLSearchParams(params as Record<string, string>).toString();

    return apiClient<any>(`/image_file/get_all_converted_files/${userId}${queryString ? `?${queryString}` : ''}`, 'GET');
}


export const getAllFilesAPI = async () => {
    const response = await apiClient<any>(`/image_file/get_all_files`, 'GET');
    return response.converted_files;
};


export const downloadConvertedFileAPI = (path: string): Promise<Blob> =>
    apiClient<Blob>(`/image_file/downloads/${path}`, 'GET', null, {
        responseType: 'blob',
    });


export const checkSegmentationFileAPI = async (file: any) => {
    const response = await apiClient<any>(`/image_file/check_segmentation_file/`, 'POST', file);
    return response;
};


export const generateDownloadUrlAPI = async (file_path: string) => {
    try {
        const response = await apiClient<any>(
            `/generate-download-url?file_path=${file_path}`,
            "GET"
        );
        return response; // returns { download_url, file_path, expiry }
    } catch (error) {
        console.error("Error generating download SAS URL:", error);
        throw error;
    }
};
