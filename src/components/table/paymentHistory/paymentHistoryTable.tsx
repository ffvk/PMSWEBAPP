import { useAtom } from "jotai";
import { meAtom } from "../../../redux/jotaiStore/planLimitAtom";
import { paymentStatusLabelMap, PaymentStatusType } from "../../../enums/enum";
// import { useNavigate } from "react-router-dom";

type Props = {
  tableData: any;
  refresh: () => void;
  isLoading?: boolean;
};

const PaymentHistoryTable = ({ tableData, isLoading }: Props) => {
  // const navigate = useNavigate();

  // const [loading] = useState(false);
  const [me] = useAtom(meAtom);
  const roleId = me?.role_id;
  const currencySymbol = import.meta.env.VITE_CURRENCY_SYMBOL || "$";

  // const handleEditClick = (item: any, type: any) => {
  //     navigate("/edit-permission", { state: { data: item, type: type } });
  // };

  // if (isLoading) {
  //   return <div className="text-center loading-spinner">Loading...</div>;
  // }

  const colCount = roleId === 1 ? 8 : 7;

  return (
    <div>
      <table
        className="table table-dashed table-hover digi-dataTable all-product-table"
        id="allProductTable"
      >
        <thead>
          <tr>
            {roleId == 1 && <th>User Name</th>}
            <th>Transaction Id</th>
            <th>Plan Name</th>
            <th>Upcoming Plan</th>
            <th>Amount</th>
            <th>Account Holder Name</th>
            <th>Payment Date &amp; Time</th>
            <th>Payment Status</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {
            isLoading ? (
              <tr>

                <td colSpan={colCount} className="text-center">
                  <span className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </span>
                </td>
              </tr>
            ) : tableData?.length > 0 ? (
              tableData?.map((item: any, index: any) => {
                const utcDate = new Date(item.created_at + "Z");

                const datePart = utcDate.toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  timeZone: "Asia/Kolkata",
                });

                const timePart = utcDate.toLocaleTimeString("en-GB", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: true,
                  timeZone: "Asia/Kolkata",
                });

                const finalOutput = `${datePart} at ${timePart}`;

                const accountHolderName = item?.transaction_data?.payer?.name
                  ? `${item.transaction_data.payer.name.given_name} ${item.transaction_data.payer.name.surname}`
                  : "-";

                return (
                  <tr key={index}>
                    {roleId == 1 && <td className="text-center">
                      <span
                        className="d-inline-block text-truncate"
                        style={{ maxWidth: "200px" }}
                        title={item.user_name && item.user_name.trim().toLowerCase() !== "unknown" ? item.user_name : "-"}
                      >
                        {item.user_name && item.user_name.trim().toLowerCase() !== "unknown" ? item.user_name : "-"}
                      </span>
                    </td>
                    }
                    <td>{item.transaction_id || "-"}</td>
                    <td>{item.subscription_plan_name}</td>
                    <td className="text-center">{item.upcomming_plan ? "Upcoming Plan" : "-"}</td>
                    <td>
                      {currencySymbol} {item.price}
                    </td>
                    <td>
                      <span
                        className="d-inline-block text-truncate"
                        style={{ maxWidth: "200px" }}
                        title={accountHolderName}
                      >
                        {accountHolderName}
                      </span></td>
                    <td>{finalOutput}</td>
                    {/* <td>{item.payment_status}</td> */}
                    <td>
                      <span
                        className="inline-block px-3 py-1 text-sm font-medium"
                        style={{
                          backgroundColor:
                            item.payment_status === "COMPLETED"
                              ? "#d4edda"
                              : item.payment_status === "FAILED"
                                ? "#f8d7da"
                                : item.payment_status === "PENDING"
                                  ? "#fff3cd"
                                  : "#e2e3e5",
                          color:
                            item.payment_status === "COMPLETED"
                              ? "#28a745"
                              : item.payment_status === "FAILED"
                                ? "#dc3545"
                                : item.payment_status === "PENDING"
                                  ? "#856404"
                                  : "#6c757d",
                          fontWeight: "500",
                          borderRadius: "9999px",
                          display: "inline-block",
                          lineHeight: "1",
                        }}
                      >
                        {paymentStatusLabelMap[item.payment_status as PaymentStatusType] ||
                          item.payment_status}
                      </span>
                    </td>

                    <td></td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={colCount} className="text-center py-4">
                  No data available
                </td>
              </tr>
            )}
        </tbody>

        <tfoot>
          <tr>
            <td colSpan={9} className="text-start text-muted py-1">
              <small>
                <strong>Note:</strong> Any payment failed, please reach out to
                Customer Support{" "}
                <a href="mailto:demo@gmail.com" className="text-primary">
                  {" "}
                  pms@gmail.com
                </a>
              </small>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default PaymentHistoryTable;
