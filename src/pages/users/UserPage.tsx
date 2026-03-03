import { useState } from "react";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
// import AddressBookTable from "../../components/table/address-book/AddressBookTable";
import { Link, useLocation } from "react-router-dom";
import TableFilter2 from "../../components/filter/TableFilter2";
import UserTable from "../../components/table/users-table/UserTable";
import TableBottomControls2 from "../../components/utils/TableBottomControls2";
import { fetchUsersAPI } from "../../services/user-service";

const UserPage = () => {
  const [filters, setFilters] = useState<any>({
    user_name: "",
    user_id: 0,
    email: "",
    phone_number: "",
    role_name: "",
    role_id: 0,
    subscription_plan_id: "",
    is_active: true,
  });

  const [filterLoading, setFilterLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [dataPerPage, setDataPerPage] = useState(2);
  const [total, setTotal] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageamount, setPageamount] = useState(10);
  const location = useLocation();

  const { data, refetch, } = useQuery(
    ["UsersQuery", filters, currentPage, pageamount],
    async () => {
      try {
        const response = await fetchUsersAPI(
          currentPage,
          pageamount,
          filters.user_name,
          filters.user_id,
          filters.email,
          filters.phone_number,
          filters.role_name || location.state?.role_name,
          filters.role_id,
          filters.subscription_plan_id,
          filters.is_active,
        );

        setTotal(response.total);
        setDataPerPage(response.page_size);
        setPageNumber(response.page);

        return response?.users;
      } catch (error: any) {
        const msg = error?.message || "";
        if (!(error?.response?.status === 404 || msg.includes("404"))) {
          toast.error(msg || "Error fetching users");
        }
        throw error;
      }
    }
  );


  // Pagination logic
  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // Pagination logic
  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;

  const totalPages = total ? Math.ceil(total / dataPerPage) : 0;
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  // const handleFilter = (filterData: any) => {
  //   setFilters(filterData);
  //   refetch();
  // };

  const handleFilter = async (filterData: any) => {
    setFilterLoading(true); // show the loader

    setFilters(filterData);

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
            showUserName
            showUser
            showEmail
            showRoleName
            showSubsName
            showIsActive
            refresh={refetch}
          />
        </div>
        <div>
          <div className="btn-box  ">
            <Link
              className="btn  btn-sm btn-primary "
              to="/add-user"
              style={{ height: "35px", lineHeight: "38px" }}
            >
              <i className="fa-light fa-plus me-2   "></i> <span>Add User</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="panel ">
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
            <UserTable tableData={data || []} refresh={refetch} isLoading={filterLoading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPage;
