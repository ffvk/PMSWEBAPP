import { useState } from "react";
import { useQuery } from "react-query";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import TableFilter2 from "../../components/filter/TableFilter2";
import RoleTable from "../../components/table/role/RoleTable";
import TableBottomControls2 from "../../components/utils/TableBottomControls2";
import { fetchRoleAPI } from "../../services/role-service";

const RolePage = () => {
  const [filters, setFilters] = useState<any>({
    role_name: "",
    role_id: 0,
    is_active: true,
  });
  const [filterLoading, setFilterLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataPerPage, setDataPerPage] = useState(2);
  const [total, setTotal] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageamount, setPageamount] = useState(10);

  const { data, refetch, } = useQuery(["roles", currentPage,
    pageamount, filters], async () => {
      try {
        const response = await fetchRoleAPI(
          currentPage,
          pageamount,
          filters.role_name,
          filters.role_id,
          filters.is_active,
        );

        setTotal(response.total);
        setDataPerPage(response.page_size);
        setPageNumber(response.page);

        return response?.roles;
      } catch (error: any) {
        const msg = error?.message || "";
        if (!(error?.response?.status === 404 || msg.includes("404"))) {
          toast.error(msg || "Error fetching roles");
        }
        throw error;
      }
    }
  );

  // Pagination logic
  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;

  const totalPages = total ? Math.ceil(total / dataPerPage) : 0;
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handleFilter = async (filterData: any) => {
    setFilterLoading(true);

    setFilters(filterData);
    // refetch();
    try {
      await refetch(); // wait for data fetch
    } finally {
      setTimeout(() => {
        setFilterLoading(false); // hide after 2 seconds
      }, 1000);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className=" d-flex justify-content-between gap-4 ">
        <div className="flex-grow-1">
          <TableFilter2
            onFilter={handleFilter}
            onPageSizeChange={setPageamount}
            showRoleName
            showIsActive
            refresh={refetch}
          />
        </div>

        <div>
          <div className="btn-box  ">
            <Link
              className="btn  btn-sm btn-primary "
              to="/create-role"
              style={{ height: "35px", lineHeight: "38px" }}
            >
              <i className="fa-light fa-plus me-2  "></i> <span>Add Role</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-body">
          <div className="mb-2">
            <TableBottomControls2
              indexOfFirstData={indexOfFirstData}
              indexOfLastData={pageNumber * dataPerPage}
              dataList={data || []}
              currentPage={currentPage}
              totalPages={total}
              paginate={paginate}
              pageNumbers={pageNumbers}
              onPageSizeChange={setPageamount}
            />
          </div>
          <div className="table-responsive">
            {/* <OverlayScrollbarsComponent> */}
            <RoleTable
              tableData={data || []}
              refresh={refetch}
              isLoading={filterLoading}
            />
            {/* </OverlayScrollbarsComponent> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RolePage;
