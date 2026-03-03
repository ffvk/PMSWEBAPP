import { useEffect, useRef, useState } from "react";
import UploadImageIcon from "../../assets/Icons/UploadFileIcon";
import { toggleEditSubPlanModalOpen } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch } from "../../redux/hooks";

interface FileUploadProps {
  handleFiles: (files: File[]) => void;
  planLimit?: any;
  getAcceptedFileTypes: () => any;
  errorMessage?: string | null;
  subscriptionPlanId?: any;
  planLimitExpired?: any;
  fileSizeMessage?: any;
  allowFolderSelect?: boolean; // NEW PROP
  inputRef?: React.RefObject<HTMLInputElement>;
  segmentationErrorFiles?: string[];
}

const FileUpload: React.FC<FileUploadProps> = ({
  handleFiles,
  planLimit,
  getAcceptedFileTypes,
  errorMessage,
  subscriptionPlanId,
  planLimitExpired,
  fileSizeMessage,
  allowFolderSelect = false, // default false
  inputRef: externalRef,
  segmentationErrorFiles,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const internalRef = useRef<HTMLInputElement | null>(null);
  const inputRefToUse = externalRef || internalRef;
  const dispatch = useAppDispatch();
  const [uploadLimitError, setUploadLimitError] = useState<string | null>(null);
  const [uploadedFilesCount, setUploadedFilesCount] = useState(0);

  const [isPlanLimitLoading, setIsPlanLimitLoading] = useState(true);
  const [showFallback, setShowFallback] = useState(false);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (planLimitExpired) {
      dispatch(toggleEditSubPlanModalOpen("subsPlan"));

      return;
    }
    const files = Array.from(e.target.files || []);

    // Check if the number of files exceeds planLimit
    if (uploadedFilesCount + files.length > planLimit) {
      setUploadLimitError(`You can upload only ${planLimit} more images.`);
      return;
    }
    setUploadLimitError(null); // clear any previous error
    handleFiles(files);
    setUploadedFilesCount((prev) => prev + files.length);

    // Clear the input value to allow re-selecting the same file
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  console.log("limitttt", planLimit)

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    if (planLimitExpired) {
      dispatch(toggleEditSubPlanModalOpen("subsPlan"));

      return;
    }

    const files = Array.from(e.dataTransfer.files);

    // Check if the number of files exceeds planLimit
    if (
      planLimit !== undefined &&
      uploadedFilesCount + files.length > planLimit
    ) {
      setUploadLimitError(`You can upload only ${planLimit} more images.`);
      return;
    }

    setUploadLimitError(null); // clear any previous error
    handleFiles(files);
    setUploadedFilesCount((prev) => prev + files.length);

    // Optional: clear the file input if necessary
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  useEffect(() => {
    // If planLimit is fetched (even as null), stop loading after a short delay
    if (planLimit !== undefined && planLimit !== null) {
      setIsPlanLimitLoading(false);
      setShowFallback(false);
    } else {
      // Start a fallback timer if it's not available
      const fallbackTimer = setTimeout(() => {
        setIsPlanLimitLoading(false);
        setShowFallback(true);
      }, 1000); // 1 second fallback time

      return () => clearTimeout(fallbackTimer);
    }
  }, [planLimit]);



  return (
    <div
      className="cursor-pointer max-w-md p-6 bg-white rounded-xl  text-center hover:bg-gray-50"
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => document.getElementById("fileInput")?.click()}
      style={{ cursor: "pointer" }}
    >
      <input
        id="fileInput"
        // ref={inputRef}
        ref={inputRefToUse}
        type="file"
        multiple={subscriptionPlanId !== 1}
        style={{ display: "none" }}
        accept={getAcceptedFileTypes()}
        onChange={handleChange}
        {...(allowFolderSelect ? { webkitdirectory: "true" } : {})} // ✅ Folder support
      />
      <div style={{ alignItems: "center", display: "flex", justifyContent: "center", }}>
        <UploadImageIcon />
      </div>
      <p className="text-gray-500">
        Drag & drop image or images, or click to select
      </p>

      {segmentationErrorFiles && segmentationErrorFiles.length > 0 && (
        <div>
          <p className="text-danger ">
            ⚠️{" "}
            {segmentationErrorFiles.map((name, idx) => (
              <span key={idx}>
                "{name}"{idx < segmentationErrorFiles.length - 1 ? ", " : ""}
              </span>
            ))}{" "}
            {segmentationErrorFiles.length === 1 ? "is" : "are"} segmentation
            file
            {segmentationErrorFiles.length > 1 ? "s" : ""}, so we can't convert
            to JPEG.
            {/* {segmentationErrorFiles.length > 1 ? " them" : " it"}  */}
          </p>
        </div>
      )}

      {uploadLimitError && <p className="text-danger">{uploadLimitError}</p>}

      {errorMessage && <p className="text-danger">{errorMessage}</p>}

      {fileSizeMessage && <p className="text-danger">{fileSizeMessage}</p>}

      {/* <p>Your Limits {planLimit || ""}</p> */}
      <p className="mb-0 pb-3">
        Your Limits{" "}
        {isPlanLimitLoading ? (
          <span
            className="spinner-border spinner-border-sm text-primary ms-2"
            role="status"
          />
        ) : (
          showFallback ? 0 : planLimit || ""
        )}
      </p>

      {/* <p className="mb-0 pb-3">Your Limits {planLimit || ""}</p> */}


      {planLimitExpired && subscriptionPlanId === 1 && (
        <h6 className="text-danger">📢 Your Free Trial Limit Finished !!!</h6>
      )}
    </div>
  );
};

export default FileUpload;
