import { useQuery } from "react-query";
import { useState } from "react";
import { getAllConvertedFilesAPI } from "../services/imageFile-service";
import { useAtom } from "jotai";
import { meAtom } from "../redux/jotaiStore/planLimitAtom";
import { toast } from "react-toastify";

const useConvertedFiles = () => {
	const [me] = useAtom(meAtom);
	const userId = me?.user_id;
	const [currentPage, setCurrentPage] = useState(1);
	const [pageamount, setPageamount] = useState(10);
	// const [total, setTotal] = useState(1);
	const [total, setTotal] = useState<number | undefined>(undefined);

	const [dataPerPage, setDataPerPage] = useState(2);
	const [pageNumber, setPageNumber] = useState(1);


	const [filters, setFilters] = useState<any>({
		userId: 0,
		original_file_name: "",
		converted_file_name: "",
		convert_type: "",
		user_name: "",
		file_status: "",
	});




	const query = useQuery(
		["ConvertedFile", filters, currentPage, pageamount, userId],
		async () => {
			try {
				const res = await getAllConvertedFilesAPI(
					userId,
					currentPage,
					pageamount,
					filters.original_file_name,
					filters.converted_file_name,
					filters.convert_type,
					filters.user_name,
					filters.file_status,
				);
				setTotal(res.total);
				setDataPerPage(res.page_size);
				setPageNumber(res.page);

				return res.converted_files;
			} catch (error: any) {
				const status = error?.response?.status;
				const msg = error?.response?.data?.detail || error?.message || "";

				if (status === 404 || msg.toLowerCase().includes("no data found")) {
					console.info("No data found – ignoring toast");
					return [];
				}
				toast.error(msg || "Error fetching converted images");
				return [];
			}
		},
		{
			enabled: !!userId,

			refetchInterval: (data) => {
				console.log("Fetched data:", data);
				const shouldPoll = data?.some((f: any) => f.is_converted === false);
				console.log("Polling needed?", shouldPoll);
				return shouldPoll ? 2000 : false;
			}

			// refetchInterval: (data) =>
			// 	data?.some((f: any) => f.is_converted === false) ? 5000 : false,
		}
	);

	return {
		filters,
		setFilters,
		currentPage,
		setCurrentPage,
		pageamount,
		setPageamount,
		total,
		dataPerPage,
		pageNumber,
		userId,
		...query,
	};
};

export default useConvertedFiles;