import { Link } from "react-router-dom";
import ConvertedFileTable from "../table/convertedFiles/ConvertedFileTable";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import useConvertedFiles from "../../hooks/useConvertedFiles";
import { useEffect, useState } from "react";

const ShowRecentConvertedInagesCard = () => {
  const { data, refetch, isLoading, total } = useConvertedFiles();

  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFallback(true);
    }, 2000); // 3 seconds delay

    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  return (
    <div className="py-4 px-2 full-height panel">
      <div className="mb-4 card-header-content d-flex align-items-center justify-content-between flex-wrap">
        <div className="me-4">
          <h6 className="mb-1">Recent Conversions</h6>
          {/* <p className="mb-0">Total Converted: {total} image</p> */}
          <p className="mb-0">
            Total Converted:{" "}
            {typeof total !== "number" ? (
              showFallback ? (
                "0 images"
              ) : (
                <span
                  className="spinner-border spinner-border-sm text-primary"
                  style={{ borderWidth: "0.15em" }}
                  role="status"
                  aria-hidden="true"
                ></span>
              )
            ) : total === 0 ? (
              "0 images"
            ) : (
              <>
                {total ?? 0} {total === 1 ? "image" : "images"}
              </>
            )}
          </p>



        </div>

        <div className="text-center ">
          <Link to="/converted-file" className="btn btn-sm btn-primary px-4">
            View All
          </Link>
        </div>

      </div>
      <div className="table-responsive">
        <OverlayScrollbarsComponent>
          <ConvertedFileTable
            tableData={data || []}
            refresh={refetch}
            isLoading={isLoading}
          />
        </OverlayScrollbarsComponent>
      </div>

    </div>
  );
};
export default ShowRecentConvertedInagesCard;
