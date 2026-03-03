import { useEffect, useRef, useState } from "react";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import { fetchAllImagesAPI } from "../../services/user-service";
import { getLastThreeMonths } from "../dropdown/MonthlyFilterDropdown";


const TotalImagesCard = () => {
    const [activeDropdown, setActiveDropdown] = useState<boolean>(false);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const [total, setTotal] = useState<number | undefined>(undefined);

    const me = JSON.parse(localStorage.getItem("me") || "{}");
    //  const [me] = useAtom(meAtom);
    const user_id = me.user_id;

    const [filters, setFilters] = useState<any>({
        month: "",
    });

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setActiveDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    const { } = useQuery(["AllImagesQuery", filters], async () => {
        try {
            const response = await fetchAllImagesAPI(user_id, filters.month);

            setTotal(response.total);

            return response?.convertedImages;
        } catch (error: any) {
            toast.error(error.message || "Error fetching fetch all subscribers");
        }
    });

    const toggleDropdown = () => {
        setActiveDropdown(!activeDropdown);
    };

    const handleFilter = (filterData: any) => {
        setFilters(filterData);
        setActiveDropdown(false);
    };

    const lastThreeMonths = getLastThreeMonths();


    return (
        <div className="panel  px-2 ">
            <div className="top-content mb-2 d-flex align-items-center justify-content-between">
                <div className="d-flex  align-items-center ">
                    <div
                        className="icon-wrap me-4 bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: "32px", height: "32px" }}
                    >
                        <i className="ti ti-user-check text-primary fs-5"></i>
                    </div>
                    <p className="p-0 m-0 text-dark">Total Image Converted</p>
                </div>

                <div className="dropdown dropstart" ref={dropdownRef}>
                    <button
                        className={`btn p-0 ${activeDropdown ? "show" : ""}`}
                        onClick={toggleDropdown}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="4"
                            height="18"
                            viewBox="0 0 4 18"
                            fill="none"
                        >
                            <g opacity="0.7">
                                <path
                                    d="M2 10C2.55228 10 3 9.55228 3 9C3 8.44772 2.55228 8 2 8C1.44772 8 1 8.44772 1 9C1 9.55228 1.44772 10 2 10Z"
                                    stroke="#000000"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M2 3C2.55228 3 3 2.55228 3 2C3 1.44772 2.55228 1 2 1C1.44772 1 1 1.44772 1 2C1 2.55228 1.44772 3 2 3Z"
                                    stroke="#000000"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M2 17C2.55228 17 3 16.5523 3 16C3 15.4477 2.55228 15 2 15C1.44772 15 1 15.4477 1 16C1 16.5523 1.44772 17 2 17Z"
                                    stroke="#000000"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </g>
                        </svg>
                    </button>
                    <div
                        className={`dropdown-menu dropdown-menu-end rounded ${activeDropdown ? "show" : ""
                            }`}
                    >
                        {lastThreeMonths.map((month, index) => (
                            <a
                                key={index}
                                className="dropdown-item"
                                href="#"
                                onClick={() => handleFilter({ month: month.value })}
                            >
                                {month.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="card-content  px-2 d-flex align-items-end justify-content-between">
                {/* <div className="me-4">
                    <h4 className="">{total}</h4>
                </div> */}

                <div className="me-4">
                    {total === undefined || total === null ? (
                        <span className="spinner-border spinner-border-sm text-primary" role="status" aria-hidden="true"></span>
                    ) : (
                        <h4 className="">{total ?? 0}</h4>
                    )}
                </div>
            </div>
        </div>
    );
};
export default TotalImagesCard;
