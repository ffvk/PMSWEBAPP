import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import SingleFileUpload from "../../components/ImageFiles/SingleFileUpload";
import ChooseSubscriptionPlanModal from "../../components/modal/ChooseSubscriptionPlanModal";
// import useTrialStatusHooks from "../../hooks/useTrialStatusHooks";
import { toast } from "react-toastify";
import SubPlanLimitHooks from "../../hooks/SubPlanLimitHooks";
import { toggleEditSubPlanModalOpen } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch } from "../../redux/hooks";
import {
  downloadMultipleDicomFilesAPI,
  multipleFileUploadAPI
} from "../../services/imageFile-service";
import MultipleFileUploadPage from "./MultipleFileUploadPage";



const conversionLabels: Record<string, string> = {
  DICOM: "Convert to DICOM",
  NIFTI_JPEG: "NIFTI to JPEG",
  NIFTI: "NIFTI to DICOM",
};

const ImageFilePage = () => {
  // const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadedFileIds, setUploadedFileIds] = useState<string[]>([]);
  const { type } = useParams<{ type: string }>();
  const label = type && conversionLabels[type] ? conversionLabels[type] : "Unknown Conversion Type";

  const [uploadedFileId, setUploadedFileId] = useState<string | null>(null);
  const conversionType = useParams().type || "";
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [lastImageUploaded, setLastImageUploaded] = useState(false); // New state


  // const { trailLimitExpired, trailLimitFinish, refreshUsageData } =
  //   useTrialStatusHooks();

  const me = JSON.parse(localStorage.getItem("me") || "{}");
  // const SubscriptionId = me.subscription_plan_id;
  const SubscriptionPlanId = me.subscription_plan_id;
  const userId = me?.user_id;

  const { planLimitExpired, planLimitFinish, refreshUsageData } =
    SubPlanLimitHooks();

  useEffect(() => {
    setLastImageUploaded(false); // Reset on mount (page refresh)
    return () => setLastImageUploaded(false); // Reset on unmount (navigation)
  }, []);

  const getAcceptedFileTypes = () => {
    switch (conversionType) {
      case "DICOM":
        return ".jpg, .jpeg, .png, .bmp";

      case "NIFTI_JPEG":
      case "NIFTI":
        return ".nii, .nii.gz";
      default:
        return ""; // allow all if not matched
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    handleFile(file);
  };

  const handleFile = (file: File) => {
    const isImage = file.type.startsWith("image/");
    // const isNifti = file.name.toLowerCase().endsWith(".nii") || file.name.toLowerCase().endsWith(".nii.gz");
    const isNifti = /\.(nii|nii\.gz)$/i.test(file.name);

    // if (!file.type.startsWith("image/")) {
    //   toast.warn("Only image files are allowed!");
    //   return;
    // }

    if (!isImage && !isNifti) {
      toast.warn("Only image or 2D-NifTI (.nii) files are allowed!");
      return;
    }

    setSelectedFiles([file]);
    setPreview(URL.createObjectURL(file));
    setUploadedFileId(null);
  };

  const handleRemoveFile = () => {
    setSelectedFiles([]);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // <-- important!
    }
  };

  // const handleUpload = async () => {
  //   if (!selectedFile) {
  //     toast.warn("Please select a file first!");
  //     return;
  //   }
  //   const totalSelected = selectedFile ? 1 : 0;

  //   if (totalSelected > (planLimitFinish ?? 0)) {
  //     toast.warn(`You can upload only ${planLimitFinish} more images.`);
  //     return;
  //   }

  //   setLoading(true);

  //   try {
  //     const [response] = await singleFileUploadPODAPI(
  //       selectedFile,
  //       conversionType
  //     );
  //     const fileId = response?.file_id;

  //     if (fileId) {
  //       setUploadedFileId(fileId);
  //       toast.success(response?.message || "Upload successful!");

  //       // if (planLimitFinish === selectedFile && fileId.length > 0) {
  //       //   setLastImageUploaded(true); // Set flag only after successful upload
  //       // }

  //       if ((planLimitFinish ?? 0) - 1 === 0 && fileId.length > 0) {
  //         setLastImageUploaded(true);
  //       }

  //       await refreshUsageData();

  //     } else {
  //       toast.error("Upload succeeded, but file ID is missing.");
  //     }
  //   } catch (error: any) {
  //     toast.error(error?.message || "Upload failed!");
  //   } finally {
  //     setLoading(false); // stop loading
  //   }
  // };

  const handleUpload = async () => {
    if (!selectedFiles.length)
      return toast.warn("Please select an image!");

    if (selectedFiles.length > 1)
      return toast.warn("You can upload only one image at a time!");

    if (planLimitFinish === 0)
      return toast.warn("Upload limit reached!");

    setLoading(true);

    try {
      const response = await multipleFileUploadAPI(
        selectedFiles,
        conversionType

      );
      const uploaded = response?.uploaded_files || [];
      const successIds = uploaded
        .filter((f: any) => f.file_id)
        .map((f: any) => String(f.file_id));
      setUploadedFileIds(successIds);
      if (successIds.length > 0) {
        setUploadedFileId(successIds[0]); // ✅ Add this to make downloading work
      }

      toast.success(response?.message || "Upload successful!");

      if (planLimitFinish === selectedFiles.length && successIds.length > 0) {
        setLastImageUploaded(true);
      }

      await refreshUsageData();
    } catch (error: any) {
      toast.error(error?.message || "Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!uploadedFileIds.length) return;
    setLoading(true);

    try {
      const fileId = Number(uploadedFileIds[0]);
      const blob = await downloadMultipleDicomFilesAPI([fileId]);
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `downloaded_file_${uploadedFileId}`;
      link.click();

      URL.revokeObjectURL(url);
    } catch (error: any) {
      toast.error(error?.message || "Download failed!");
    } finally {
      setLoading(false); // stop loading
    }
  };

  // const handleCancel = () => {
  //   setSelectedFile(null);
  //   setPreview(null);
  //   toast.info("Upload canceled.");
  //   setUploadedFileId(null);
  // };
  const handleCancel = () => {
    handleRemoveFile();
    toast.info("Upload canceled.");
    setUploadedFileId(null);
  };

  const openEditModal = () => {
    dispatch(toggleEditSubPlanModalOpen("subsPlan"));
  };

  return (
    <>
      <div className="d-flex gap-2 flex-column">
        <div className=" d-flex align-items-center justify-content-end">
          <div className="btn-box">
            <Link to="/converted-file" className="btn btn-sm btn-primary">
              View Convert File
            </Link>
          </div>
        </div>

        <div className="panel">
          {SubscriptionPlanId == (1 || 0) && (
            <>
              <div className="d-flex gap-3 justify-content-center mt-3 px-3 pt-3">
                <h2 className="m-0 p-0">{label}</h2>
                <h2 className="m-0 p-0 text-black">Converter</h2>
              </div>
              <div className="d-flex row justify-content-center h-screen bg-gray-100 p-4">
                <SingleFileUpload
                  planLimitFinish={planLimitFinish}
                  planLimitExpired={planLimitExpired}
                  preview={preview}
                  // selectedFile={selectedFile}
                  selectedFile={selectedFiles.length ? selectedFiles[0] : null}
                  onFileChange={handleFile}
                  onDrop={handleDrop}
                  handleRemoveFile={() => {
                    setPreview(null);
                    handleRemoveFile();
                  }}
                  inputRef={fileInputRef}
                  getAcceptedFileTypes={getAcceptedFileTypes}
                // errorMessage={errorMessage}
                />

                <div className="d-flex gap-3 mt-4 justify-content-end">
                  {!planLimitExpired && planLimitFinish && selectedFiles.length > 0 && (
                    <>
                      {!uploadedFileId && SubscriptionPlanId !== null && (
                        <button
                          onClick={handleUpload}
                          className="btn btn-sm btn-primary"
                          disabled={loading}
                        >
                          {loading ? "Uploading..." : "Upload"}
                        </button>
                      )}

                      <button
                        onClick={handleCancel}
                        className="btn btn-sm btn-box border  rounded-1 "
                      >
                        Cancel
                      </button>
                    </>
                  )}

                  {planLimitExpired && (

                    <button
                      className="btn btn-sm btn-primary"
                      onClick={openEditModal}
                    >
                      Subscribe
                    </button>
                  )}

                  {(uploadedFileId || lastImageUploaded) && (
                    <button
                      onClick={handleDownload}
                      className="btn btn-sm btn-success"
                      disabled={loading}
                    >
                      {loading ? "Downloading..." : "Download Converted File"}
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {SubscriptionPlanId !== (1 || 0) && <MultipleFileUploadPage />}

        <ChooseSubscriptionPlanModal
          show={showSubscriptionPopup}
          handleClose={() => setShowSubscriptionPopup(false)}
          userId={userId}
        />
      </div>
    </>
  );
};

export default ImageFilePage;
