import { useAtom } from "jotai";
// Use API base URL from .env
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import FilePreview from "../../components/ImageFiles/FilePreview";
import FileUpload from "../../components/ImageFiles/FileUpload";
import ChooseSubscriptionPlanModal from "../../components/modal/ChooseSubscriptionPlanModal";
import UploadStatusModal from "../../components/modal/UploadStatusModal";
import { conversionLabels, ConvertedType, convertedTypeOptions } from "../../enums/enum";
import { getAcceptedFileTypes } from "../../hooks/FileUpload/AcceptedFileType";
import { handleBulkDownload } from "../../hooks/FileUpload/DownloadFile";
import { useFileHandler } from "../../hooks/FileUpload/FileHandler";
import { useSegmentationCheck } from "../../hooks/FileUpload/SegmentationCheck";
import SubPlanLimitHooks from "../../hooks/SubPlanLimitHooks";
import { toggleEditSubPlanModalOpen } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch } from "../../redux/hooks";
import { converterTypeAtom } from "../../redux/jotaiStore/converterTypeAtom";
import axios from "axios";
import ConvertorDetails from "./ConvertorDetails";
import { meAtom } from "../../redux/jotaiStore/planLimitAtom";
import SubscribePlanModal from "../../components/modal/SubscribePlanModal";
import UploadCompleteModal from "../../components/modal/UploadCompleteModal";



export type FileWithStatus = {
  file: File;
  status: "pending" | "uploading" | "success" | "error" | "failed";
  progress: number;
};

const MultipleFileUploadPage = () => {
  const dispatch = useAppDispatch();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploadedFileIds, setUploadedFileIds] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);
  const [lastImageUploaded, setLastImageUploaded] = useState(false); // New state
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fileSizeMessage, setFileSizeMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const [me] = useAtom(meAtom);
  const hasActivePlan = !!me?.subscription_plan_id
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);

  const [showCompleteModal, setShowCompleteModal] = useState(false);

  const [isConverting, setIsConverting] = useState(false);
  const [conversionCompleted, setConversionCompleted] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [uploadedFilePaths, setUploadedFilePaths] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const userId = JSON.parse(localStorage.getItem("me") || "{}")?.user_id;
  const subscriptionPlanId = JSON.parse(
    localStorage.getItem("me") || "{}"
  )?.subscription_plan_id;
  const roleId = JSON.parse(localStorage.getItem("me") || "{}")?.role_id;

  const [conversionType, setConversionType] = useAtom(converterTypeAtom);
  const label =
    conversionType in conversionLabels
      ? conversionLabels[conversionType as ConvertedType]
      : "Unknown";

  const [fileStatusList, setFileStatusList] = useState<FileWithStatus[]>([]);
  const [showUploadStatusModal, setShowUploadStatusModal] = useState(false);
  const [segmentationErrorFiles, setSegmentationErrorFiles] = useState<
    string[]
  >([]);
  const [checkingSegmentation, setCheckingSegmentation] = useState(false);
  const { planLimitExpired, planLimitFinish, refreshUsageData } =
    SubPlanLimitHooks();

  const MAX_TOTAL_SIZE_BYTES = Number(import.meta.env.VITE_MAX_FILE_SIZE) * 1024 * 1024;
  const totalSelectedFileSize = useMemo(() => {
    return selectedFiles.reduce((acc, file) => acc + file.size, 0);
  }, [selectedFiles]);

  useEffect(() => {
    setLastImageUploaded(false); // Reset on mount (page refresh)
    return () => setLastImageUploaded(false); // Reset on unmount (navigation)
  }, []);

  const { handleFiles } = useFileHandler({
    conversionType: conversionType as ConvertedType,
    selectedFiles,
    subscriptionPlanId,
    setErrorMessage,
    setFileSizeMessage,
    setSelectedFiles,
    setPreviews,
    setFileStatusList,
    setUploadedFileIds,
  });

  useSegmentationCheck({
    selectedFiles,
    previews,
    fileStatusList,
    setSelectedFiles,
    setPreviews,
    setFileStatusList,
    setSegmentationErrorFiles,
    setCheckingSegmentation,
    inputRef,
  });

  const handleRemoveFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));

    const inputEl = document.getElementById(
      "fileInput"
    ) as HTMLInputElement | null;
    if (inputEl) {
      inputEl.value = "";
    }

    setErrorMessage(null);
    setFileSizeMessage(null);
    setFileStatusList([]);
    setSegmentationErrorFiles([]);
  };

  const handleUpload = async () => {
    const MAX_TOTAL_SIZE_MB = 5;
    const maxSizeBytes = MAX_TOTAL_SIZE_MB * 1024 * 1024;
    const totalUploadedSize = fileStatusList.reduce(
      (acc, { file }) => acc + file.size,
      0
    );
    if (totalUploadedSize > maxSizeBytes) {
      setShowUploadStatusModal(true);
    } else {
      setShowUploadStatusModal(false);
    }
    if (!selectedFiles.length)
      return toast.warn("Please select at least one image!");
    if (selectedFiles.length > (planLimitFinish ?? 0))
      return toast.warn(`You can upload only ${planLimitFinish ?? 0} more images.`);
    setLoading(true);
    setFileStatusList(
      selectedFiles.map(
        (file): FileWithStatus => ({
          file,
          status: "pending",
          progress: 0
        })
      )
    );
    try {
      // Mark all as uploading
      setFileStatusList((prev) =>
        prev.map((entry) => ({ ...entry, status: "uploading" }))
      );
      // For each file, get SAS URL and upload directly to blob
      const uploadedIds: string[] = [];
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const originalFileName = file.name;
        // const fileType = file.type ? file.type.split("/")[1] : null;
        const fileType = file.name.split('.').pop()?.toLowerCase() || 'unknown';
        const fileSizeMB = (file.size / (1024 * 1024));
        try {
          // 1. Get SAS URL from FastAPI
          const { data } = await axios.get(
            `${API_BASE_URL}/generate-upload-url`,
            {
              params: { filename: originalFileName, user_id: userId, conversion_type: conversionType, file_size: fileSizeMB, file_type: fileType, },
            }
          );
          const { upload_url, file_id } = data;
          // 2. Upload file to Azure Blob Storage
          await axios.put(upload_url, file, {
            headers: { "x-ms-blob-type": "BlockBlob" },
            onUploadProgress: (evt) => {
              setFileStatusList((prev) =>
                prev.map((entry, idx) => {
                  if (idx !== i) return entry;
                  const total = evt.total || 1; // Prevent division by zero/undefined
                  return {
                    ...entry,
                    progress: Math.round((evt.loaded * 100) / total),
                  };
                })
              );
            },
          });
          // 3. Mark as success
          uploadedIds.push(String(file_id));
          setFileStatusList((prev) =>
            prev.map((entry, idx) =>
              idx === i ? { ...entry, status: "success" } : entry
            )
          );
        } catch (err: any) {
          setFileStatusList((prev) =>
            prev.map((entry, idx) =>
              idx === i
                ? {
                  ...entry,
                  status: "failed",
                  errorMessage:
                    err?.response?.data?.detail || err?.message || "Upload failed!",
                }
                : entry
            )
          );
          toast.error(`${file.name}: Upload failed!`);
        }
      }
      setUploadedFileIds(uploadedIds);

      if (uploadedIds.length > 0) {
        toast.success("Upload successful! File(s) will be converted shortly.");
        setIsConverting(true);
        setConversionCompleted(false);

        // Start polling for conversion completion
        pollConversionStatus(uploadedIds);
      }

      // if (uploadedIds.length > 0) {
      //   toast.success("Upload successful! File(s) will be converted shortly.");
      // }
      if (planLimitFinish === selectedFiles.length && uploadedIds.length > 0) {
        setLastImageUploaded(true);
      }
      await refreshUsageData();
      // Optionally: Start polling for conversion status here
      // Example: pollConversionStatus(uploadedIds);
    } catch (error: any) {
      setFileStatusList((prev) =>
        prev.map((entry) => ({ ...entry, status: "failed" }))
      );
      toast.error(error?.message || "Upload failed!");
    } finally {
      setLoading(false);
      setShowUploadStatusModal(false);
    }
  };

  const onBulkDownload = () => {
    // handleBulkDownload(uploadedFileIds, setLoading, navigate);
    handleBulkDownload(uploadedFilePaths, setLoading, navigate);
    // navigate("/converted-file");
  };

  const handleCancel = () => {
    setSelectedFiles([]);
    setPreviews([]);
    setUploadedFileIds([]);
    setLastImageUploaded(false); // Reset on cancel
    toast.info("Upload canceled.");
    setErrorMessage(null);
    setFileSizeMessage(null);
    setFileStatusList([]);
    setSegmentationErrorFiles([]);
  };

  const openEditModal = () => {
    dispatch(toggleEditSubPlanModalOpen("subsPlan"));
  };

  useEffect(() => {
    if (uploadedFileIds.length > 0) {
      setSelectedFiles([]);
      setPreviews([]);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }, [uploadedFileIds]);

  const pollConversionStatus = async (uploadedIds: string[]) => {
    const POLL_INTERVAL_MS = 5000; // every 5 seconds
    const MAX_WAIT_TIME_MS = 10 * 60 * 1000; // 10 minutes timeout

    const startTime = Date.now();

    const checkStatus = async () => {
      try {
        const statusPromises = uploadedIds.map(async (id) => {
          const { data } = await axios.get(`${API_BASE_URL}/api/get-file-status/${id}`);
          const rawStatus = data.file_status || "";
          const status = rawStatus.replace("StatusType.", "").trim();

          const convertedPath = data.converted_file_path || null;

          return { file_id: id, status, convertedPath };
        });

        const results = await Promise.all(statusPromises);
        console.log("🔍 Poll results:", results);

        const allCompleted = results.every((file) => file.status === "COMPLETED");
        const anyFailed = results.some((f) => f.status === "FAILD");

        if (allCompleted) {
          console.log("✅ All files completed!");
          setIsConverting(false);
          setConversionCompleted(true);
          setHasFailed(false);

          // ✅ Collect all converted file paths
          const convertedPaths = results
            .filter((r) => r.convertedPath)
            .map((r) => r.convertedPath);

          if (convertedPaths.length > 0) {
            setUploadedFilePaths(convertedPaths);
            console.log("📂 Converted file paths:", convertedPaths);
          }

          toast.success("All files converted successfully!");
          await refreshUsageData();
        } else if (anyFailed) {
          console.warn("❌ Some files failed to convert.");
          setIsConverting(false);
          setConversionCompleted(false);
          setHasFailed(true);
          toast.error("Some files failed during conversion.");
        } else if (Date.now() - startTime < MAX_WAIT_TIME_MS) {
          setTimeout(checkStatus, POLL_INTERVAL_MS);
        } else {
          toast.warn("Conversion taking longer than expected...");
        }
      } catch (err) {
        console.error("Polling error:", err);
        setTimeout(checkStatus, POLL_INTERVAL_MS);
      }
    };

    checkStatus();
  };

  return (
    <>
      <div className="d-flex gap-2 flex-column">
        <div className=" d-flex align-items-center justify-content-end gap-2">

          <div className="d-flex  justify-content-end">
            <div className="d-flex gap-4 ">
              <div className="position-relative">
                <i className="ti ti-upload position-absolute top-50 start-0 translate-middle-y text-white ps-3"
                ></i>
                <select
                  name="selected_type"
                  id="conversionType"
                  required
                  className="form-select shadow-sm rounded-3 btn-sm border-0 custom-select ps-5"
                  style={{ height: "32px" }}
                  value={conversionType}
                  onChange={(e) => {
                    const selected = e.target.value;
                    setConversionType(selected);

                    setSelectedFiles([]);
                    setPreviews([]);
                    setFileStatusList([]);
                    setSegmentationErrorFiles([]);
                    setErrorMessage(null);
                    setFileSizeMessage(null);

                    setUploadedFileIds([]);
                    setLastImageUploaded(false);

                    if (inputRef.current) {
                      inputRef.current.value = "";
                    }

                    if (roleId === 3 && (!hasActivePlan || planLimitExpired)) {
                      setShowSubscribeModal(true);
                    }

                  }}
                >
                  <option value="" disabled hidden>
                    Select to Upload
                  </option>
                  {convertedTypeOptions.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}

                </select>
              </div>
            </div>

            {showSubscribeModal && roleId === 3 && (
              <SubscribePlanModal key={conversionType} />
            )}
          </div>

          <div className="btn-box">
            <Link to="/converted-file" className="btn btn-sm btn-primary">
              View Convert File
            </Link>
          </div>
        </div>
        <div className="panel mt-8">
          <div className="d-flex gap-3 justify-content-center mt-3 px-3 pt-3">
            <h1 className="m-0 p-0">{label}</h1>
            <h1 className="m-0 p-0 text-black">Converter</h1>
          </div>

          <div className="d-flex row justify-content-center h-screen bg-gray-100 p-4 m-2">
            <div className="border-2 border-dashed border-gray-400 p-0">
              <FileUpload
                handleFiles={handleFiles}
                planLimit={planLimitFinish}
                getAcceptedFileTypes={() =>
                  getAcceptedFileTypes(conversionType)
                }
                errorMessage={errorMessage}
                subscriptionPlanId={subscriptionPlanId}
                planLimitExpired={planLimitExpired}
                fileSizeMessage={fileSizeMessage}
                allowFolderSelect={false}
                inputRef={inputRef}
                segmentationErrorFiles={segmentationErrorFiles}
              />

              <FilePreview
                previews={previews}
                selectedFiles={selectedFiles}
                handleRemoveFile={handleRemoveFile}
                fileStatusList={fileStatusList} // <-- pass fileStatusList h
                isLoading={loading}
              />
            </div>

            <div className="d-flex gap-3 mt-4 justify-content-end">
              {!planLimitExpired ? (
                selectedFiles.length > 0 && (
                  <>
                    {uploadedFileIds.length === 0 &&
                      roleId != 1 ? (
                      subscriptionPlanId === 0 || subscriptionPlanId === null ? (
                        <p className="text-warning text-sm">Subscribe to unlock file conversion.</p>
                      ) : checkingSegmentation ? (
                        <p className="text-primary text-sm">
                          🔍 Segmentation checking...
                        </p>
                      ) : segmentationErrorFiles.length > 0 ? (
                        <p className="text-danger text-sm">
                          ! Please remove segmentation files before uploading.
                        </p>
                      ) : totalSelectedFileSize > MAX_TOTAL_SIZE_BYTES ? null :
                        (
                          <button
                            onClick={handleUpload}
                            className="btn btn-sm btn-primary"
                            disabled={loading}
                          >
                            {loading ? "Uploading..." : "Upload"}
                          </button>
                        )) : null}

                    {!loading && (
                      <button
                        onClick={handleCancel}
                        className=" btn btn-sm border rounded-1"
                      >
                        Cancel All
                      </button>
                    )}
                  </>
                )
              ) : (
                <button
                  className="btn btn-sm btn-primary"
                  onClick={openEditModal}
                >
                  Subscribe
                </button>
              )}

              {isConverting ? (
                <p className="text-primary text-sm d-flex align-items-center">
                  <i className="fas fa-sync-alt fa-spin me-2"></i>
                  Conversion in progress...
                </p>
              ) : (uploadedFileIds.length > 0 && conversionCompleted) || lastImageUploaded ? (
                <button
                  onClick={onBulkDownload}
                  className="btn btn-sm btn-success"
                >
                  {loading ? "Downloading..." : "Download Converted Files"}
                </button>
              ) : hasFailed ? (
                <p className="text-danger text-sm">Conversion failed for one or more files.</p>
              ) : null}

              {/* {(uploadedFileIds.length > 0 || lastImageUploaded) && (
                <button
                  onClick={onBulkDownload}
                  className="btn btn-sm btn-success"
                >
                  {loading ? "Downloading..." : "Download Converted Files"}
                </button>
              )} */}
            </div>
          </div>
        </div>

        <div>
          <ConvertorDetails label={label} />
        </div>
      </div>

      <ChooseSubscriptionPlanModal
        show={showSubscriptionPopup}
        handleClose={() => setShowSubscriptionPopup(false)}
        userId={userId}
      />

      <UploadStatusModal
        show={showUploadStatusModal}
        onClose={() => setShowUploadStatusModal(false)}
        fileStatusList={fileStatusList}
      />

      <UploadCompleteModal
        show={showCompleteModal}
        onClose={() => setShowCompleteModal(false)}

      />
    </>
  );
};
export default MultipleFileUploadPage;
