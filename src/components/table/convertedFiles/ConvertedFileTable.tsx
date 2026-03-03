import { useAtom } from "jotai";
import { toast } from "react-toastify";
import { conversionLabels, conversionStatusLabels, ConvertedType, ConvertionStatusTpye } from "../../../enums/enum";
import { loadingFileIdAtom } from "../../../redux/jotaiStore/loadingFileAtom";
import { meAtom } from "../../../redux/jotaiStore/planLimitAtom";
import { generateDownloadUrlAPI } from "../../../services/imageFile-service";
// import { downloadConvertedFileAPI } from "../../../services/imageFile-service";

type Props = {
  tableData: any[];
  refresh: (parent?: any) => void;
  isLoading?: boolean;
};


const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case "COMPLETED":
      return "badge bg-success";
    case "PROCESSING":
      return "badge bg-warning text-dark";
    case "PENDING":
      return "badge bg-secondary";
    case "FAILD":
      return "badge bg-danger";
    default:
      return "badge bg-light text-dark";
  }
};

const ConvertedFileTable = ({ isLoading, tableData }: Props) => {
  const [loadingFileIds, setLoadingFileIds] = useAtom(loadingFileIdAtom);

  const [me] = useAtom(meAtom);
  const roleId = me?.role_id;

  const formatFileSize = (sizeInMB: number): string => {
    const gb = sizeInMB / 1024;
    const kb = sizeInMB * 1024;

    if (gb >= 1) {
      return `${gb.toFixed(2)} GB`;
    } else if (sizeInMB < 1) {
      return `${kb.toFixed(2)} KB`;
    } else {
      return `${sizeInMB.toFixed(2)} MB`;
    }
  };


  // const handleDownload = async (path: string, fileId: string) => {
  //   setLoadingFileIds((prev) => [...prev, fileId]); // add fileId to the loading list

  //   try {
  //     // const result = await downloadConvertedFileAPI(path);

  //     const blobUrl = URL.createObjectURL(result);
  //     const link = document.createElement("a");
  //     link.href = blobUrl;
  //     link.download = path.split("/").pop() || "file"; // use last part of path as filename
  //     document.body.appendChild(link);
  //     link.click();
  //     document.body.removeChild(link);
  //     URL.revokeObjectURL(blobUrl); // clean up

  //   } catch (error: any) {
  //     toast.error(error.response?.data?.message || "Error downloading file");
  //   } finally {
  //     setLoadingFileIds((prev) => prev.filter((id) => id !== fileId)); // remove fileId from loading list
  //   }
  // };

  const handleDownload = async (path: string, fileId: string) => {
    setLoadingFileIds((prev) => [...prev, fileId]); // mark as loading

    try {
      // 1️⃣ Call backend to generate a SAS download URL
      const response = await generateDownloadUrlAPI(path);

      // The backend returns { download_url, file_path, expiry }
      const downloadUrl = response.download_url;

      if (!downloadUrl) {
        throw new Error("Download URL not received from server");
      }

      // 2️⃣ Trigger the browser download directly using SAS URL
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = path.split("/").pop() || "file"; // file name from path
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (error: any) {
      console.error("Error downloading file:", error);
      toast.error(error.response?.data?.message || "Error generating download link");
    } finally {
      // 3️⃣ Remove file from loading state
      setLoadingFileIds((prev) => prev.filter((id) => id !== fileId));
    }
  };

  return (
    <div>
      <table
        className="table table-dashed table-hover digi-dataTable all-product-table"
        id="allProductTable"
      >
        <thead>
          <tr>
            <th>Converted Date</th>
            {roleId == 1 && <th>User Name</th>}
            <th>Converted File Type</th>
            <th>Download</th>
            <th>Converted File Size</th>
            <th>Original File Name</th>
            <th>Converted File Name</th>
            <th>Conversion Status</th>

          </tr>
          {/* <tr>
            {roleId == 1 && <th>User Name</th>}
            <th>Original File Name</th>
            <th>Converted File Name</th>
            <th>Conversion Status</th>
            <th>Converted Date</th>
            <th>Converted File Type</th>
            <th>Converted File Size</th>
            <th>Download</th>
          </tr> */}
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={12} className="text-center">
                <span className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </span>
              </td>
            </tr>
          ) :
            tableData?.length > 0 ? (
              tableData?.map((item) => (

                <tr key={item.file_id}>

                  <td>{new Date(item.created_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric"
                  })}</td>

                  {roleId == 1 && <td>{item.user_name}</td>}

                  <td>
                    {conversionLabels[
                      item.convert_type as ConvertedType
                    ] ?? "Unknown"}
                  </td>

                  <td className="text-center">
                    {item?.file_status !== "FAILD" ? (
                      item?.is_converted ? (
                        <a
                          href="#"
                          onClick={() =>
                            handleDownload(item?.download_url, item.file_id)
                          }
                          className="btn btn-sm me-4"
                        >
                          {loadingFileIds.includes(item.file_id) ? (
                            <span
                              className="spinner-border spinner-border-sm"
                              role="status"
                              aria-hidden="true"
                            ></span>
                          ) : (
                            <i className="fas fa-download"></i>
                          )}
                        </a>
                      ) : (
                        <span className="text-muted d-flex align-items-center gap-2">
                          In Progress...
                        </span>
                      )
                    ) : (
                      <span className="text-muted me-4">-</span>
                    )}
                  </td>

                  <td>{formatFileSize(item.converted_file_size)}</td>

                  <td>
                    <span
                      className="d-inline-block text-truncate"
                      style={{ maxWidth: "200px" }}
                      title={item.original_file_name}
                    >
                      {item.original_file_name}
                    </span>
                  </td>

                  <td>
                    <span
                      className="d-inline-block text-truncate"
                      style={{ maxWidth: "200px" }}
                      title={item.converted_file_name}
                    >
                      {item.converted_file_name}
                    </span>
                  </td>

                  <td className="text-center">
                    <span
                      className={getStatusBadgeClass(item.file_status)}
                      title={item.file_status === ConvertionStatusTpye.FAILD ? item.conversion_failed_reason || "" : ""}
                    >
                      {conversionStatusLabels[item.file_status as ConvertionStatusTpye] || item.file_status}
                    </span>
                  </td>

                </tr>

                // <tr key={item.file_id}>
                //   {/* <td>{index + 1}</td> */}

                //   {roleId == 1 && <td>{item.user_name}</td>}
                //   <td>
                //     <span
                //       className="d-inline-block text-truncate"
                //       style={{ maxWidth: "200px" }}
                //       title={item.original_file_name}
                //     >
                //       {item.original_file_name}
                //     </span>
                //   </td>

                //   <td>
                //     <span
                //       className="d-inline-block text-truncate"
                //       style={{ maxWidth: "200px" }}
                //       title={item.converted_file_name}
                //     >
                //       {item.converted_file_name}
                //     </span>
                //   </td>

                //   <td>
                //     {/* <span className={getStatusBadgeClass(item.file_status)}> */}
                //     <span
                //       className={getStatusBadgeClass(item.file_status)}
                //       title={item.file_status === ConvertionStatusTpye.FAILD ? item.conversion_failed_reason || "" : ""}
                //     >
                //       {conversionStatusLabels[item.file_status as ConvertionStatusTpye] || item.file_status}
                //     </span>
                //   </td>

                //   <td>{new Date(item.created_at).toLocaleDateString("en-GB", {
                //     day: "2-digit",
                //     month: "long",
                //     year: "numeric"
                //   })}</td>

                //   <td>
                //     {conversionLabels[
                //       item.convert_type as ConvertedType
                //     ] ?? "Unknown"}
                //   </td>

                //   <td>{formatFileSize(item.converted_file_size)}</td>

                //   <td className="text-center">
                //     {item?.file_status !== "FAILD" ? (
                //       item?.is_converted ? (
                //         <a
                //           href="#"
                //           onClick={() =>
                //             handleDownload(item?.download_url, item.file_id)
                //           }
                //           className="btn btn-sm me-4"
                //         >
                //           {loadingFileIds.includes(item.file_id) ? (
                //             <span
                //               className="spinner-border spinner-border-sm"
                //               role="status"
                //               aria-hidden="true"
                //             ></span>
                //           ) : (
                //             <i className="fas fa-download"></i>
                //           )}
                //         </a>
                //       ) : (
                //         <span className="text-muted d-flex align-items-center gap-2">
                //           In Progress...
                //         </span>
                //       )

                //     ) : (
                //       <span className="text-muted me-4">-</span>
                //     )}
                //   </td>
                // </tr>
              ))
            ) : (
              <tr>
                <td colSpan={12} className="text-center py-4">
                  No data available
                </td>
              </tr>
            )}
        </tbody>
      </table>
    </div>
  );
};

export default ConvertedFileTable;
