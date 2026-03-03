import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import { fetchAllrecentSubscribersAPI, fetchAllSubscribersAPI } from "../../services/user-service";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const FleetTonnageCard = () => {
  const [totalvalue, setTotal] = useState<number | undefined>(undefined);
  const currencySymbol = import.meta.env.VITE_CURRENCY_SYMBOL || "$";

  const { data, isLoading } = useQuery(["RecentSubscribersQuery",], async () => {

    try {

      const res = await fetchAllSubscribersAPI()
      setTotal(res?.total);

      const response = await fetchAllrecentSubscribersAPI();

      // setTotal(response?.total);

      return response?.subscriber;
    } catch (error: any) {
      toast.error(error.message || "Error fetching fetch all unsubscribers");
    }
  });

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
          <h6 className="mb-1">Recent Subscribers</h6>
          {/* <p className="mb-0">Total {totalvalue} subscriber</p> */}

          <p className="mb-0">
            Total Subscriber:{" "}
            {typeof totalvalue !== "number" ? (
              showFallback ? (
                "0 subscriber"
              ) : (
                <span
                  className="spinner-border spinner-border-sm text-primary"
                  style={{ borderWidth: "0.15em" }}
                  role="status"
                  aria-hidden="true"
                ></span>
              )
            ) : totalvalue === 0 ? (
              "0 subscriber"
            ) : (
              <>
                {totalvalue ?? 0} {totalvalue === 1 ? "subscriber" : "subscribers"}
              </>
            )}
          </p>
        </div>
        {/* <button className="btn btn-lean">Review Fleet</button> */}

        <div className="text-center ">
          <Link
            to="/users"
            state={{ role_name: "subscriber" }}
            className="btn btn-sm btn-primary px-4"
          >
            View All
          </Link>
        </div>
      </div>

      <table
        className="table table-dashed table-hover digi-dataTable all-product-table"
        id="allProductTable"
      >
        <thead>
          <tr>
            <th>Subscriber</th>
            <th>Plan</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={3} className="text-center">
                <span className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </span>
              </td>
            </tr>
          ) : (
            data?.slice(0, 10).map((item: any) => (
              <tr key={item.user_id}>
                <td>
                  <div className="fleet-tonnage-card d-flex align-items-center">
                    <div
                      className="icon"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        backgroundColor: "#f0f0f0",
                        padding: "5px",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle cx="12" cy="8" r="4" fill="#444392" />
                        <path
                          d="M12 13C9.23858 13 6 14.2386 6 16V18H18V16C18 14.2386 14.7614 13 12 13Z"
                          fill="#444392"
                        />
                      </svg>
                    </div>
                    <div className="content d-flex align-items-center justify-content-between w-100">
                      <div>
                        <p
                          className="mb-0 d-inline-block text-truncate"
                          style={{ maxWidth: "100px", overflow: "hidden", whiteSpace: "nowrap" }}
                          title={`${item.first_name ?? ""} ${item.last_name ?? ""}`}>
                          {item.first_name && item.last_name
                            ? `${item.first_name} ${item.last_name}`
                            : "-"}
                        </p>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="text-end">
                  <p className="mb-0">{item.subscription_plan_name}</p>
                </td>
                <td className="text-end">
                  <p className="mb-0">{item.subscription_plan_price} {currencySymbol}</p>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
export default FleetTonnageCard;
