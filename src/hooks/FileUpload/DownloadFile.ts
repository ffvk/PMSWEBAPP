import { toast } from "react-toastify";
import { generateDownloadUrlAPI } from "../../services/imageFile-service";
import { NavigateFunction } from "react-router-dom";

export const handleBulkDownload = async (
    // fileIds: string[],
    filePaths: string[], // file paths instead of IDs
    setLoading: (loading: boolean) => void,
    navigate: NavigateFunction,

) => {

    setLoading(true);
    try {
        // 1️⃣ For each file, generate download SAS URL from backend
        const downloadPromises = filePaths.map(async (path) => {
            const response = await generateDownloadUrlAPI(path);
            const downloadUrl = response.download_url;
            if (!downloadUrl) throw new Error(`Download URL missing for ${path}`);
            return { url: downloadUrl, name: path.split("/").pop() || "file" };
        });

        const files = await Promise.all(downloadPromises);

        // 2️⃣ Trigger downloads one by one
        files.forEach((file) => {
            const link = document.createElement("a");
            link.href = file.url;
            link.download = file.name;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });

        navigate("/converted-file");
        toast.success("Downloads started!");
    } catch (error: any) {
        console.error(error);
        toast.error(error?.message || "Bulk download failed!");
    } finally {
        setLoading(false);
    }
};
//     setLoading(true);
//     try {
//         const blob = await downloadMultipleDicomFilesAPI(fileIds.map(Number));
//         const url = URL.createObjectURL(blob);
//         const link = Object.assign(document.createElement("a"), {
//             href: url,
//             download: "converted_files.zip",
//         });
//         document.body.appendChild(link);
//         link.click();
//         link.remove();
//         URL.revokeObjectURL(url);
//         toast.success("ZIP download started!");

//         navigate("/converted-file");
//     } catch (error: any) {
//         toast.error(error?.message || "Download failed!");
//     } finally {
//         setLoading(false);
//     }
// };