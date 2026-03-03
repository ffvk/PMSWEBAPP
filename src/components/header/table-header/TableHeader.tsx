import { useEffect, useRef } from "react";
import { TableHeaderDataType } from "../../../types";
import { useAppDispatch } from "../../../redux/hooks";
import { toggleAddTaskModalOpen } from "../../../redux/features/addTaskModalSlice";
import { Link } from "react-router-dom";
type Props = {
  tableHeaderData: TableHeaderDataType[];
  tableHeading: string;
  buttonHeading?: string;
  showAddBtn?: boolean;
  showAddLink?: boolean;
  link?: string;
  showDownload?: string;
  showBranch?: boolean;
  showAddUser?: boolean;
  doNotShowAdd?: boolean;

};
const TableHeader = ({
  tableHeaderData,
  buttonHeading,
  tableHeading,
  showAddBtn,
  showBranch,
  showAddUser,
  showDownload,
  link,
  doNotShowAdd
}: Props) => {
  const dispatch = useAppDispatch();
  const openAddModal = () => {
    dispatch(toggleAddTaskModalOpen());
  };
  // Table Filter Header
  // const [filterDropdown, setFilterDropdown] = useState<boolean>(false);
  const headerFilterRef = useRef<HTMLDivElement>(null);

  const permissions = localStorage.getItem("permissions") || "[]"; //permission authentication

  console.log("tableHeaderData", tableHeaderData);
  // const toggleFilterDropdown = () => {
  //   setFilterDropdown((prevState) => !prevState);
  // };

  const handleHeaderFilterClickOutside = (event: MouseEvent) => {
    if (
      headerFilterRef.current &&
      !headerFilterRef.current.contains(event.target as Node)
    ) {
      // setFilterDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleHeaderFilterClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleHeaderFilterClickOutside);
    };
  }, []);

  return (
    <div className="d-flex justify-content-between mt-2">
      <h6>{tableHeading}</h6>

      <div className="btn-box d-flex gap-2">
        <div className="tableSearch" id="tableSearch"></div>

        {showAddUser && (
          <div className="btn-box">
            <Link className="btn  btn-sm btn-primary" to={"/add-user"}>
              <i className="fa-light fa-plus me-2 "></i> <span>Add User</span>
            </Link>
          </div>
        )}

        {showBranch && permissions.includes("Create") && (
          <div className="btn-box">
            <Link className="btn  btn-sm btn-primary" to={"/add-branch"}>
              <i className="fa-light fa-plus me-2 "></i> <span>Add Branch</span>
            </Link>
          </div>
        )}
        {showAddBtn && (
          <button
            className="btn btn-icon btn-sm btn-primary"
            onClick={openAddModal}
          >
            <i className="fa-light fa-plus"> </i>
          </button>
        )}
        {/* {showAddLink && permissions.includes("Create") && ( */}
        {!doNotShowAdd && (
          <div className="btn-box">
            <Link className="btn  btn-sm btn-primary" to={link || ""}>
              <i className="fa-light fa-plus me-2 "></i>{" "}
              <span>Add {buttonHeading}</span>
            </Link>
          </div>
        )}
        {/* )} */}

        {showDownload && (
          <button className="btn btn-sm btn-primary">
            <i className="fa-light fa-download me-2"></i>
            <span>Download</span>
          </button>
        )}

        {/* <div className="btn-box">
          <Link className="btn  btn-sm btn-primary" to={link || ""}>
            <i className="fa-light fa-plus me-2 "></i>{" "}
            <span>Assign Delivery Agents</span>
          </Link>
        </div> */}
      </div>
    </div>
  );
};
export default TableHeader;
