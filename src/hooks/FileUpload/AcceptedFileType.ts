

export const getAcceptedFileTypes = (conversionType: string): string => {
    switch (conversionType) {
        case "DICOM":
            return ".jpg, .jpeg, .png, .bmp";
        case "NIFTI_JPEG":
        case "NIFTI":
            return ".nii, .gz";
        case "TIFF_JPEG":
            return ".tiff, .tif";
        case "DICOM_DEID":
            return ".dcm , .zip, .7z";
        case "DICOM_JPEG":
            return ".dcm, .zip, .7z";
        case "NRRD_JPEG":
            return ".nrrd "; //, .zip, .7z
        case "VIDEO_JPEG":
            return ".mp4, .mov, .mkv, .avi";
        case "DICOM_VIDEO":
            return ".dcm, .zip, .7z";
        case "FILES_HDF5":
            return ".csv, .tsv, .json, .xlsx";
        default:
            return ""; // allow all if not matched
    }
};