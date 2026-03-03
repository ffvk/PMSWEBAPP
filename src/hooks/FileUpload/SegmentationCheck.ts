import { useEffect } from "react";
import { checkSegmentationFileAPI } from "../../services/imageFile-service";
import { toast } from "react-toastify";
import { FileWithStatus } from "../../pages/imageFiles/MultipleFileUploadPage";

export const useSegmentationCheck = ({
    selectedFiles,
    previews,
    fileStatusList,
    setSegmentationErrorFiles,
    setCheckingSegmentation,
    inputRef,
}: {
    selectedFiles: File[];
    previews: string[];
    fileStatusList: FileWithStatus[];
    setSelectedFiles: React.Dispatch<React.SetStateAction<File[]>>;
    setPreviews: React.Dispatch<React.SetStateAction<string[]>>;
    setFileStatusList: React.Dispatch<React.SetStateAction<FileWithStatus[]>>;
    setSegmentationErrorFiles: React.Dispatch<React.SetStateAction<string[]>>;
    setCheckingSegmentation: React.Dispatch<React.SetStateAction<boolean>>;
    inputRef: React.RefObject<HTMLInputElement>;
}) => {
    useEffect(() => {
        const checkSegmentation = async () => {
            if (selectedFiles.length === 0) return;

            setCheckingSegmentation(true);

            const nonSegmentedFiles: File[] = [];
            const nonSegmentedPreviews: string[] = [];
            const nonSegmentedFileStatus: FileWithStatus[] = [];
            const segmentedFileNames: string[] = [];

            for (let i = 0; i < selectedFiles.length; i++) {
                const file = selectedFiles[i];
                const ext = file.name.split(".").pop()?.toLowerCase();

                if (ext === "nrrd") {
                    try {
                        const formData = new FormData();
                        formData.append("file", file);
                        const isSegmented = await checkSegmentationFileAPI(formData);
                        const { filename, is_segmentation } = isSegmented;

                        if (is_segmentation === true) {
                            segmentedFileNames.push(filename);
                            continue;
                        }
                    } catch (err: any) {
                        toast.error(
                            `Error checking segmentation for "${file.name}": ${err.message}`
                        );
                        continue;
                    }
                }

                nonSegmentedFiles.push(file);
                nonSegmentedPreviews.push(previews[i]);
                nonSegmentedFileStatus.push(
                    fileStatusList.find((status) => status.file.name === file.name) || {
                        file,
                        status: "pending",
                        progress: 0,
                    }
                );
            }

            setSegmentationErrorFiles(segmentedFileNames);

            if (inputRef.current) inputRef.current.value = "";

            setCheckingSegmentation(false);
        };

        checkSegmentation();
    }, [selectedFiles]);
};
