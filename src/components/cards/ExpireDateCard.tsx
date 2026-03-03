import { useEffect, useRef } from "react";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import SubPlanLimitHooks from "../../hooks/SubPlanLimitHooks";
import { fetchUsersByIdAPI } from "../../services/user-service";

const ExpireDateCard = () => {

  const dropdownRef = useRef<HTMLDivElement>(null);
  // const [total, setTotal] = useState(1);

  const me = JSON.parse(localStorage.getItem("me") || "{}");
  //  const [me] = useAtom(meAtom);
  const user_id = me.user_id;

  const { planLimitFinish } = SubPlanLimitHooks();

  console.log("planLimitFinish:", planLimitFinish);
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {

      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const { data: userData } = useQuery("User", async () => {
    try {
      const response = await fetchUsersByIdAPI(user_id);

      return response;
    } catch (error: any) {
      toast.error(error.message || "Error fetching subscription plans");
    }
  });


  return (
    <div className="panel  px-2 ">
      <div className="top-content mb-2 d-flex align-items-center justify-content-between pt-1">
        <div className="d-flex  align-items-center ">
          <div
            className="icon-wrap me-4 bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: "32px", height: "32px" }}
          >
            <i className="ti ti-user-check text-primary fs-5"></i>
          </div>
          <p className="p-0 m-0 text-dark">Expire Date</p>
        </div>

      </div>
      <div className="card-content  px-2 d-flex align-items-end justify-content-between">
        {/* <div className="me-4">
          {userData?.subscription_end_date ? (
            (() => {
              const endDate = new Date(userData.subscription_end_date);
              const today = new Date();
              endDate.setHours(0, 0, 0, 0);
              today.setHours(0, 0, 0, 0);

              const daysLeft = Math.ceil(
                (endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
              );

              if (daysLeft <= 0 || planLimitFinish === 0) {
                return <h6 className="mt-2">Plan Expired</h6>;
              }

              const formattedDate = endDate
                .toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .replace(/ /g, ", ");

              return <h4>{formattedDate}</h4>;
            })()
          ) : (
            <h4>-</h4>
          )}
        </div> */}

        <div className="me-4">
          {userData?.subscription_end_date === undefined ? (
            <span
              className="spinner-border spinner-border-sm text-primary"
              style={{ borderWidth: '0.15em' }}
              role="status"
              aria-hidden="true"
            ></span>
          ) : userData?.subscription_end_date ? (
            (() => {
              const endDate = new Date(userData.subscription_end_date);
              const today = new Date();
              endDate.setHours(0, 0, 0, 0);
              today.setHours(0, 0, 0, 0);

              const daysLeft = Math.ceil(
                (endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
              );

              if (daysLeft <= 0 || planLimitFinish === 0) {
                return <h6 className="mt-2">Plan Expired</h6>;
              }

              const formattedDate = endDate
                .toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .replace(/ /g, ", ");

              return <h4>{formattedDate}</h4>;
            })()
          ) : (
            <h4>-</h4>
          )}
        </div>

      </div>
    </div>
  );
};
export default ExpireDateCard;
