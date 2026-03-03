import { FC, useState } from "react";
// import { previewDicomAPI } from "../../services/dicomViewer-service";
import { FileWithStatus } from '../../pages/imageFiles/MultipleFileUploadPage';


interface FilePreviewProps {
    previews: string[];
    selectedFiles: File[];
    handleRemoveFile: (index: number) => void;
    fileStatusList: FileWithStatus[]; // include progress/status
    isLoading?: boolean;
}

const formatFileSize = (sizeInBytes: number): string => {
    if (sizeInBytes < 1024) {
        return `${sizeInBytes} Bytes`;
    } else if (sizeInBytes < 1024 * 1024) {
        return `${(sizeInBytes / 1024).toFixed(2)} KB`;
    } else if (sizeInBytes < 1024 * 1024 * 1024) {
        return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`;
    } else {
        return `${(sizeInBytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
    }
};
const FilePreview: FC<FilePreviewProps> = ({ previews, selectedFiles, handleRemoveFile, fileStatusList, isLoading = false }) => {
    const [previewImage, setPreviewImage] = useState<string | null>(null);

    // const [loadingIndex, setLoadingIndex] = useState<number | null>(null);

    // const handlePreviewClick = async (file: File, index: number) => {
    //     if (!(file instanceof File)) {
    //         console.error("Selected item is not a valid File object:", file);
    //         return;
    //     }

    //     try {
    //         setLoadingIndex(index);

    //         const res = await previewDicomAPI(file);
    //         const fullUrl = `${import.meta.env.VITE_API_BASE_URL || ''}${res.preview_url}`;

    //         // open in new tab
    //         // window.open(fullUrl, "_blank");

    //         // show image in the popup
    //         setPreviewImage(fullUrl);
    //     } catch (err) {
    //         console.error("Preview error:", err);
    //     } finally {
    //         setLoadingIndex(null);
    //     }
    // };

    // Get actively uploading file status
    const getFileStatus = (file: File) => fileStatusList.find(f => f.file.name === file.name && f.status === "uploading");


    return (
        <>
            {previews.length > 0 && (
                <div className="row d-flex flex-wrap justify-center gap-4 p-4">

                    {selectedFiles.map((file, index) => {
                        const src = previews[index];
                        const fileStatus = getFileStatus(file); // only active uploads

                        return (
                            // {previews.map((src, index) => (
                            // <div key={index} className="d-flex justify-content-between align-items-center border rounded p-2">
                            <div key={index} className="d-flex flex-column border rounded p-2 gap-2 w-72">
                                <div className="d-flex justify-content-between">
                                    <div className="d-flex align-items-center">
                                        {file.name.split('.').pop()?.toLowerCase() === 'jpeg' && (
                                            <img
                                                src={src}
                                                alt={`preview-${index}`}
                                                style={{
                                                    height: "30px",
                                                    width: "30px",
                                                    objectFit: "cover",
                                                    borderRadius: "4px",
                                                    margin: "0",
                                                }}
                                            />
                                        )}
                                        {/* <p className="text-sm text-gray-600 ps-2" style={{
                                        maxWidth: "150px",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        whiteSpace: "nowrap",
                                        margin: "0",
                                    }}
                                        title={selectedFiles[index]?.name}>{selectedFiles[index]?.name}</p> */}
                                        <p
                                            className="text-sm text-gray-600 ps-2"
                                            style={{
                                                maxWidth: "150px",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                                margin: "0",
                                            }}
                                            title={file.name}
                                        >
                                            {file.name}
                                        </p>
                                    </div>


                                    {/* </div> */}
                                    {/* <div className="d-flex gap-4 ">
                                <div className="d-flex gap-3 align-items-center">
                                    <p className="text-sm"
                                        style={{
                                            backgroundColor: 'blue',
                                            color: 'white',
                                            borderRadius: '9999px',
                                            padding: '2px 8px',
                                            display: 'inline-block',
                                            margin: "0",
                                        }}
                                    >
                                        {selectedFiles[index]?.name.split('.').pop()?.toLowerCase()}
                                    </p>
                                    <p className="text-sm text-gray-600 m-0">
                                        {formatFileSize(selectedFiles[index]?.size || 0)}
                                    </p>
                                </div> */}
                                    {/* File type and size */}
                                    <div className="d-flex gap-3 align-items-center ms-auto">
                                        <p
                                            className="text-sm"
                                            style={{
                                                backgroundColor: 'blue',
                                                color: 'white',
                                                borderRadius: '9999px',
                                                padding: '2px 8px',
                                                display: 'inline-block',
                                                margin: 0,
                                            }}
                                        >
                                            {file.name.split('.').pop()?.toLowerCase()}
                                        </p>
                                        <p className="text-sm text-gray-600 m-2">
                                            {formatFileSize(file.size)}
                                        </p>
                                    </div>
                                    {/* <div className="d-flex gap-3"> */}
                                    <div className="d-flex justify-between align-items-center gap-3 w-full">

                                        {/* {selectedFiles[index]?.name?.toLowerCase().endsWith(".dcm") && (
                                        <button
                                            className="btn btn-sm border border-primary"
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                height: "27px",
                                                paddingLeft: "5px",
                                                paddingRight: "5px",
                                            }}
                                            onClick={() => handlePreviewClick(selectedFiles[index], index)}
                                            disabled={loadingIndex === index}
                                        >
                                            {loadingIndex === index ? "Loading..." : "Preview"}
                                        </button>
                                    )} */}
                                        {!isLoading && (
                                            <div className="d-flex gap-3">

                                                <button
                                                    className="btn btn-sm"
                                                    style={{
                                                        color: 'red', border: '1px solid red', height: "27px", width: "27px",
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        padding: 0
                                                    }}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRemoveFile(index);
                                                    }}
                                                >
                                                    <i className="fa-light fa-xmark"></i>
                                                </button>

                                                <button
                                                    className="btn btn-sm"
                                                    style={{
                                                        color: 'orange', border: '1px solid #7C8B97',
                                                        height: "27px",
                                                        width: "27px",
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        padding: 0
                                                    }}
                                                    onClick={() => document.getElementById("fileInput")?.click()}
                                                >
                                                    <i className="fa-light fa-plus"></i>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                {/* </div> */}

                                {fileStatus && (
                                    <div className="mb-3 mt-1">
                                        <div className="d-flex align-items-center gap-2">
                                            {/* Progress bar (75% width) */}
                                            <div
                                                className="progress flex-grow-1"
                                                style={{
                                                    height: "5px",
                                                    borderRadius: "4px",
                                                    backgroundColor: "#e5e5e5",
                                                    maxWidth: "85%",
                                                }}
                                            >
                                                <div
                                                    className="progress-bar"
                                                    role="progressbar"
                                                    style={{
                                                        width: `${fileStatus.progress ?? 0}%`,
                                                        backgroundColor: "#00c4b4",
                                                        borderRadius: "4px",
                                                        transition: "width 0.4s ease",
                                                    }}
                                                />
                                            </div>

                                            {/* Status & percentage on the right */}
                                            <div className="text-xs text-nowrap ms-2 ">
                                                {fileStatus.status === "uploading" && (
                                                    <span style={{ color: "#007BFF", fontWeight: 300 }}>
                                                        Uploading ({fileStatus.progress ?? 0}%)
                                                    </span>
                                                )}
                                                {fileStatus.status === "success" && (
                                                    <span className="text-green-600">SUCCESS</span>
                                                )}
                                                {fileStatus.status === "failed" && (
                                                    <span className="text-red-600">FAILED</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div >
            )}


            {previewImage && ( // show image in the popup
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'rgba(0,0,0,0.7)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000
                    }}
                    onClick={() => setPreviewImage(null)}
                >
                    <img
                        src={previewImage}
                        alt="Preview"
                        style={{
                            maxHeight: '70vh',
                            maxWidth: '70vw',
                            height: 'auto',
                            width: 'auto',
                            borderRadius: '8px',
                            background: 'white',
                            padding: '10px',
                            objectFit: 'contain'
                        }}
                    />
                </div>
            )}
        </>)
}

export default FilePreview;
