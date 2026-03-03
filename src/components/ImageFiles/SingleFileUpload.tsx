import React from "react";
import UploadImageIcon from "../../assets/Icons/UploadFileIcon";

interface SingleFileUploadProps {
  planLimitFinish: any;
  planLimitExpired: any;
  preview: string | null;
  selectedFile: File | null;
  onFileChange: (file: File) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  handleRemoveFile: () => void;
  inputRef: React.RefObject<HTMLInputElement>;
  getAcceptedFileTypes: () => any;
  errorMessage?: string | null;
}

const SingleFileUpload: React.FC<SingleFileUploadProps> = ({
  planLimitFinish,
  planLimitExpired,
  preview,
  selectedFile,
  onFileChange,
  onDrop,
  handleRemoveFile,
  inputRef,
  getAcceptedFileTypes
}) => {

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) onFileChange(file);
  };


  const formatFileSize = (sizeInBytes: number): string => {
    if (sizeInBytes < 1024) {
      return `${sizeInBytes} Bytes`;
    } else if (sizeInBytes < 1024 * 1024) {
      return `${(sizeInBytes / 1024).toFixed(2)} KB`;
    } else {
      return `${(sizeInBytes / (1024 * 1024)).toFixed(2)} MB`;
    }
  };

  // const conversionType = useParams().type || "";

  // const getAcceptedFileTypes = () => {
  //   switch (conversionType) {
  //     case "DICOM":
  //       return ".jpg, .jpeg, .png, .bmp";

  //     case "NIFTI_JPEG":
  //     case "NIFTI":
  //       return ".nii, .nii.gz";
  //     default:
  //       return ""; // allow all if not matched
  //   }
  // };


  return (
    <div
      className="cursor-pointer max-w-md p-6 bg-white rounded-xl border-2 border-dashed border-gray-400 text-center hover:bg-gray-50"
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => document.getElementById("fileInput")?.click()}
      style={{ cursor: "pointer", height: "255px" }}
    >
      <input
        type="file"
        id="fileInput"
        style={{ display: "none" }}
        // accept="image/*"
        accept={getAcceptedFileTypes()}
        onChange={handleChange}
        ref={inputRef}
      // onChange={(e) => onFileChange(e.target.files?.[0])}
      />

      <div style={{ width: "100px", height: "100px", margin: "auto" }}>
        <UploadImageIcon />
      </div>

      <p className="text-gray-500">
        Drag & drop an image here, or click the icon to select
      </p>

      <p className="mb-0 pb-3">Your Limits {planLimitFinish || 0}</p>

      {planLimitExpired && (
        <h6
          style={{
            color: "rgb(255 91 26)",
          }}
        >
          📢 Your Free Trial Limit Finished !!!
        </h6>
      )}

      {preview && (
        <div className="d-flex justify-content-between">
          <div className="d-flex w-50 mb-3 gap-3">
            <img
              src={preview}
              alt="preview"
              style={{ height: "40px", width: "60px", objectFit: "cover" }}
            />

            <p className="text-sm text-gray-600" style={{
              maxWidth: "150px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
              title={selectedFile?.name}>{selectedFile?.name}</p>

            {/* <p className="text-sm text-gray-600">{selectedFile?.type}</p> */}
            <p className="text-sm text-gray-600">
              {selectedFile?.name.split('.').pop()?.toLowerCase()}
            </p>

            <p className="text-sm text-gray-600">
              {formatFileSize(selectedFile?.size || 0)}
            </p>
          </div>

          <div className="d-flex gap-3 me-4">
            <button
              className="btn btn-sm btn-danger mt-1"
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveFile();
              }}
            >
              <i className="fa-light fa-xmark"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleFileUpload;
