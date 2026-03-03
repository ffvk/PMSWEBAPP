import { useState } from "react";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import TableFilter2 from "../../components/filter/TableFilter2";
import PaymentHistoryTable from "../../components/table/paymentHistory/paymentHistoryTable";
import TableBottomControls2 from "../../components/utils/TableBottomControls2";
import { fetchPaymentHistoryAPI } from "../../services/paymentHistory-service";

const PaymentHistoryPage = () => {
  const me = JSON.parse(localStorage.getItem("me") || "{}");
  const roleId = me.role_id;
  // const SubscriptionPlanId = me.subscription_plan_id;
  const user_id = me?.user_id;

  const [filters, setFilters] = useState<any>({
    user_name: "",
    subscription_plan_id: "",
    // payment_date: "",
    start_date: "",
    end_date: "",
    payment_status: "",
  });

  const [filterLoading, setFilterLoading] = useState(false);


  const [currentPage, setCurrentPage] = useState(1);
  const [dataPerPage, setDataPerPage] = useState(2);
  const [total, setTotal] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageamount, setPageamount] = useState(10);
  // const location = useLocation();

  const { data, refetch, } = useQuery(
    ["PaymentHistory", filters, currentPage, pageamount, user_id],
    async () => {
      try {
        const response = await fetchPaymentHistoryAPI(
          currentPage,
          pageamount,
          // user_id,
          filters.user_id,
          filters.user_name,
          filters.subscription_plan_id,
          filters.start_date,
          filters.end_date,
          filters.payment_status,
        );
        setTotal(response.total);
        setDataPerPage(response.page_size);
        setPageNumber(response.page);

        return response?.payment_history;
      } catch (error: any) {
        const msg = error?.message || "";
        if (!(error?.response?.status === 404 || msg.includes("404"))) {
          toast.error(msg || "Error fetching payments");
        }
        throw error;
      }

    }
  );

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
    <>
      <div className="d-flex flex-column gap-4">
        <div className=" d-flex justify-content-between gap-4 ">
          <div className="flex-grow-1">
            <TableFilter2
              onFilter={handleFilter}
              onPageSizeChange={setPageamount}
              showUserName={roleId == 1}
              showSubsName
              showPaymentHistory
              refresh={refetch}
            />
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
              <PaymentHistoryTable
                tableData={data || []}
                refresh={refetch}
                isLoading={filterLoading}
              />
              {/* </OverlayScrollbarsComponent> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentHistoryPage;
