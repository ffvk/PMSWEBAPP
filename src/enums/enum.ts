export enum BillingTypeEnum {
    MONTHLY = "MONTHLY",
    YEARLY = "YEARLY",
    WEEKLY = "WEEKLY",
    DAILY = "DAILY",
}


export enum ConvertionStatusTpye {
    PENDING = "PENDING",
    PROCESSING = "PROCESSING",
    COMPLETED = "COMPLETED",
    FAILD = "FAILD",
}

export const conversionStatusTypeOptions: {
    value: ConvertionStatusTpye;
    label: string;
}[] = [
        { value: ConvertionStatusTpye.PENDING, label: "Pending" },
        { value: ConvertionStatusTpye.PROCESSING, label: "Processing" },
        { value: ConvertionStatusTpye.COMPLETED, label: "Completed" },
        { value: ConvertionStatusTpye.FAILD, label: "Failed" },

    ];

export const conversionStatusLabels: Record<ConvertionStatusTpye, string> = conversionStatusTypeOptions.reduce(
    (acc, { value, label }) => {
        acc[value] = label;
        return acc;
    },
    {} as Record<ConvertionStatusTpye, string>
);

export enum ConvertedType {
    DICOM = "DICOM",
    JPG = "JPG",
    JPEG = "JPEG",
    NIFTI = "NIFTI",
    NIFTI_JPEG = "NIFTI_JPEG",
    TIFF_JPEG = "TIFF_JPEG",
    DICOM_DEID = "DICOM_DEID",
    DICOM_JPEG = "DICOM_JPEG",
    NRRD_JPEG = "NRRD_JPEG",
    VIDEO_JPEG = "VIDEO_JPEG",
    DICOM_VIDEO = "DICOM_VIDEO",
    FILES_HDF5 = "FILES_HDF5",


}

export const convertedTypeOptions: {
    value: ConvertedType;
    label: string;
}[] = [
        { value: ConvertedType.DICOM, label: "Normal Image to DICOM" },
        { value: ConvertedType.NIFTI_JPEG, label: "NIFTI to JPEG" },
        { value: ConvertedType.NIFTI, label: "NIFTI to DICOM" },
        { value: ConvertedType.TIFF_JPEG, label: "TIFF to JPEG" },
        { value: ConvertedType.DICOM_DEID, label: "DICOM to DICOM Deidentification" },
        { value: ConvertedType.DICOM_JPEG, label: "DICOM to JPEG" },
        { value: ConvertedType.NRRD_JPEG, label: "NRRD to JPEG" },
        { value: ConvertedType.VIDEO_JPEG, label: "VIDEO to JPEG" },
        { value: ConvertedType.DICOM_VIDEO, label: "DICOM to VIDEO" },
        { value: ConvertedType.FILES_HDF5, label: "FILES to HDF5" },

    ];


export const conversionLabels: Record<ConvertedType, string> = convertedTypeOptions.reduce(
    (acc, { value, label }) => {
        acc[value] = label;
        return acc;
    },
    {} as Record<ConvertedType, string>
);


export enum FeedBackType {
    GENERAL = "GENERAL",
    BUG = "BUG",
    FEATURE_REQUEST = "FEATURE_REQUEST",
    COMPLAINT = "COMPLAINT",
    PRAISE = "PRAISE",
}

export const feedBackTypeOptions: {
    value: FeedBackType;
    label: string;
}[] = [
        { value: FeedBackType.GENERAL, label: "General" },
        { value: FeedBackType.BUG, label: "Bug" },
        { value: FeedBackType.FEATURE_REQUEST, label: "Feature Request" },
        { value: FeedBackType.COMPLAINT, label: "Complaint" },
        { value: FeedBackType.PRAISE, label: "Praise" },

    ];


export const feedBackLabels: Record<FeedBackType, string> = feedBackTypeOptions.reduce(
    (acc, { value, label }) => {
        acc[value] = label;
        return acc;
    },
    {} as Record<FeedBackType, string>
);


export enum StatusTpye {
    NEW = "NEW",
    INPROGRESS = "INPROGRESS",
    CLOSED = "CLOSED",
}

export const feedBackStatusTypeOptions: {
    value: StatusTpye;
    label: string;
}[] = [
        { value: StatusTpye.NEW, label: "New" },
        { value: StatusTpye.INPROGRESS, label: "In Progress" },
        { value: StatusTpye.CLOSED, label: "Closed" },
    ];

export const feedBackStatusLabels: Record<StatusTpye, string> = feedBackStatusTypeOptions.reduce(
    (acc, { value, label }) => {
        acc[value] = label;
        return acc;
    },
    {} as Record<StatusTpye, string>
);


export enum PaymentStatusType {
    COMPLETED = "COMPLETED",
    FAILED = "FAILED",
    PENDING = "PENDING",
    // OTHER = "OTHER",
}

export const paymentStatusOptions = [
    { value: PaymentStatusType.COMPLETED, label: "Completed" },
    { value: PaymentStatusType.FAILED, label: "Failed" },
    { value: PaymentStatusType.PENDING, label: "Pending" },
    // { value: PaymentStatusType.OTHER, label: "Other" }, // Optional
];

export const paymentStatusLabelMap: Record<PaymentStatusType, string> =
    paymentStatusOptions.reduce((acc, { value, label }) => {
        acc[value] = label;
        return acc;
    }, {} as Record<PaymentStatusType, string>);


export const isActiveOptions = [
    { value: true, label: "Active" },
    { value: false, label: "Inactive" },
];

