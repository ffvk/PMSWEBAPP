import EmployeeLength from "./dropdowns/EmployeeLength";

type Props<T> = {
  indexOfFirstData: number;
  indexOfLastData: number;
  dataList: T[];
  currentPage: number;
  paginate: (pageNumber: number) => void;
  pageNumbers: number[];
  totalPages: number;
  hideInfo?: boolean;
  onPageSizeChange: (pageSize: number) => void;
};

const TableBottomControls2 = <T,>({
  indexOfFirstData,
  indexOfLastData,
  // dataList,
  currentPage,
  paginate,
  // pageNumbers,
  totalPages,
  hideInfo,
  onPageSizeChange,
}: Props<T>) => {
  const handlePageSizeChange = (size: number) => onPageSizeChange(size);

  console.log("currentPage: ", currentPage);
  console.log("totalPages: ", totalPages);

  return (
    <>
      <div className="table-bottom-control">
        <EmployeeLength onPageSizeChange={handlePageSizeChange} />

        <div className="dataTables_paginate paging_simple_numbers">
          {!hideInfo && (
            <div className="dataTables_info">
              Showing {indexOfFirstData + 1} to{" "}
              {indexOfLastData > totalPages ? totalPages : indexOfLastData} of{" "}
              {totalPages}
            </div>
          )}

          <button
            className={`btn btn-primary  ${currentPage === 1 ? "disabled" : ""
              }`}
            disabled={currentPage === 1}
            onClick={() => paginate(currentPage - 1)}
          >
            <i
              className="fa-solid fa-angle-left fs-6 "
              style={{ paddingTop: "2px" }}
            ></i>
          </button>
          {/* {pageNumbers.map((number, index) => (
            <button
              key={index}
              className={`btn btn-primary ${
                currentPage === number ? "current" : ""
              }`}
              onClick={() => paginate(number)}
            >
              {number}
            </button>
          ))} */}

          <button
            className={`btn btn-primary   ${indexOfLastData >= totalPages ? "disabled" : ""
              }`}
            disabled={indexOfLastData >= totalPages}
            onClick={() => paginate(currentPage + 1)}
          >
            <i
              className="fa-solid fa-angle-right fs-6"
              style={{ paddingTop: "2px" }}
            ></i>
          </button>
        </div>
      </div>
    </>
  );
};
export default TableBottomControls2;
