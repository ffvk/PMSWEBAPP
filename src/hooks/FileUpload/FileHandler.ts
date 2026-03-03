import { useCallback } from "react";
import { ConvertedType } from "../../enums/enum";
import { getAcceptedFileTypes } from "./AcceptedFileType";
import { FileWithStatus } from "../../pages/imageFiles/MultipleFileUploadPage";

export const useFileHandler = ({
    conversionType,
    selectedFiles,
    subscriptionPlanId,
    setErrorMessage,
    setFileSizeMessage,
    setSelectedFiles,
    setPreviews,
    setFileStatusList,
    setUploadedFileIds,
}: {
    conversionType: ConvertedType;
    selectedFiles: File[];
    subscriptionPlanId: number;
    setErrorMessage: (msg: string | null) => void;
    setFileSizeMessage: (msg: string | null) => void;
    setSelectedFiles: React.Dispatch<React.SetStateAction<File[]>>;
    setPreviews: React.Dispatch<React.SetStateAction<string[]>>;
    setFileStatusList: React.Dispatch<React.SetStateAction<FileWithStatus[]>>;
    setUploadedFileIds: React.Dispatch<React.SetStateAction<string[]>>;
}) => {

    const handleFiles = useCallback(
        async (files: File[]) => {
            const acceptedExtensions = getAcceptedFileTypes(conversionType)
                .split(",")
                .map((ext) => ext.trim().toLowerCase().replace(".", ""));

            const validFiles = files.filter((file) => {
                const fileExt = file.name.split(".").pop()?.toLowerCase() || "";
                return acceptedExtensions.includes(fileExt);
            });

            if (!validFiles.length) {
                setErrorMessage(
                    `Only files with extensions ${acceptedExtensions
                        .map((ext) => "." + ext)
                        .join(", ")} are allowed!`
                );
                return;
            }

            if (subscriptionPlanId === 1) {
                if (validFiles.length > 1 || selectedFiles.length > 0) {
                    setErrorMessage("Your subscription allows uploading only one file at a time.");
                    return;
                }
            }

            setSelectedFiles((prev) => [...prev, ...validFiles]);
            setPreviews((prev) => [...prev, ...validFiles.map((file) => URL.createObjectURL(file))]);

            setFileStatusList((prev) => [
                ...prev,
                ...validFiles.map((file) => ({ file, status: "pending" as const, progress: 0, })),
            ]);

            const totalSize =
                selectedFiles.reduce((acc, file) => acc + file.size, 0) +
                validFiles.reduce((acc, file) => acc + file.size, 0);

            const maxSize = Number(import.meta.env.VITE_MAX_FILE_SIZE) * 1024 * 1024;
            if (totalSize > maxSize) {
                setFileSizeMessage(`Your file size is over ${import.meta.env.VITE_MAX_FILE_SIZE} MB. Reduce file size.`);
                return;
            }

            setUploadedFileIds([]);
        },
        [conversionType, selectedFiles, subscriptionPlanId]
    );

    return { handleFiles };
};
