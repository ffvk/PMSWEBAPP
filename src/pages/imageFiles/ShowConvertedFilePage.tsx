import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TableFilter2 from "../../components/filter/TableFilter2";
import SubscribePlanModal from "../../components/modal/SubscribePlanModal";
import ConvertedFileTable from "../../components/table/convertedFiles/ConvertedFileTable";
import TableBottomControls2 from "../../components/utils/TableBottomControls2";
import { convertedTypeOptions } from "../../enums/enum";
import useConvertedFiles from "../../hooks/useConvertedFiles";
import { converterTypeAtom } from "../../redux/jotaiStore/converterTypeAtom";
import { meAtom } from "../../redux/jotaiStore/planLimitAtom";
import SubPlanLimitHooks from "../../hooks/SubPlanLimitHooks";

const ShowConvertedFilePage = () => {
  const [me] = useAtom(meAtom);
  const roleId = me?.role_id;
  const [filterLoading, setFilterLoading] = useState(false);

  const [conversionType, setConversionType] = useAtom(converterTypeAtom);

  const [showSubscribeModal, setShowSubscribeModal] = useState(false);

  const { planLimitExpired } = SubPlanLimitHooks();

  const hasActivePlan = !!me?.subscription_plan_id


  const navigate = useNavigate();
  const {
    data,
    refetch,
    setFilters,
    currentPage,
    setCurrentPage,
    dataPerPage,
    total,
    pageNumber,
    setPageamount,

  } = useConvertedFiles();

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // Pagination logic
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

  useEffect(() => {
    setConversionType("");
  }, []);
  return (
    <>
      <div className="d-flex flex-column gap-4 ">
        <div className="">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex justify-content-between gap-4">
              <div className="flex-grow-1">
                <TableFilter2
                  onFilter={handleFilter}
                  onPageSizeChange={setPageamount}
                  showImage
                  showUserName={roleId == 1}
                  refresh={refetch}
                />
              </div>
            </div>

            <div className="d-flex  justify-content-end">
              <div className="d-flex gap-4 ">
                <div className="position-relative">
                  <i className="ti ti-upload position-absolute top-50 start-0 translate-middle-y text-white ps-3"
                  ></i>
                  <select
                    name="selected_type"
                    id="conversionType"
                    required
                    className="form-select form-select-sm shadow-sm rounded-3 btn-sm border-0 custom-select ps-5"
                    value={conversionType}
                    onChange={(e) => {
                      const selected = e.target.value;
                      setConversionType(selected);
                      // navigate(`/multiple-files`);

                      if (roleId === 3 && (!hasActivePlan || planLimitExpired)) {
                        setShowSubscribeModal(true);
                      } else {
                        navigate(`/multiple-files`);
                      }

                    }}
                  >
                    <option value="" disabled hidden>
                      Select to Upload
                    </option>
                    {convertedTypeOptions.map(({ value, label }) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}

                  </select>
                </div>
              </div>

              {showSubscribeModal && roleId === 3 && (
                <SubscribePlanModal key={conversionType} />
              )}
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-body">
            <div className="mb-2 ">
              <TableBottomControls2
                indexOfFirstData={indexOfFirstData}
                indexOfLastData={pageNumber * dataPerPage}
                dataList={data || []}
                currentPage={currentPage}
                totalPages={total ?? 0}
                paginate={paginate}
                pageNumbers={pageNumbers}
                onPageSizeChange={setPageamount}
              />
            </div>
            <div className="table-responsive">
              {/* <OverlayScrollbarsComponent> */}
              <ConvertedFileTable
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

export default ShowConvertedFilePage;
