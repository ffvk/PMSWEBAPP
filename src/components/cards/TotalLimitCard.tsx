import { useEffect, useRef, useState } from "react";
import SubPlanLimitHooks from "../../hooks/SubPlanLimitHooks";
import { useQuery } from "react-query";
import { fetchSubscriptionPlanByIdAPI } from "../../services/subscriptionPlan-service";
import { toast } from "react-toastify";

const TotalLimitCard = () => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const me = JSON.parse(localStorage.getItem("me") || "{}");
  //  const [me] = useAtom(meAtom);
  // const user_id = me.user_id;
  const subscriptionPlanId = me?.subscription_plan_id;

  const { planLimitFinish } = SubPlanLimitHooks();

  const [showFallback, setShowFallback] = useState(false);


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

  const { data } = useQuery(
    ["Subscription", subscriptionPlanId],
    async () => {
      // console.log("total limit card", subscriptionPlanId)

      const response = await fetchSubscriptionPlanByIdAPI(subscriptionPlanId);
      return response;
    },
    {
      enabled: !!subscriptionPlanId, // Only run if subscriptionPlanId is truthy
      onError: (error: any) => {
        toast.error(error.message || "Error fetching subscription plans");
      },
    }
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFallback(true);
    }, 3000); // 3 seconds delay

    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);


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
          <p className="p-0 m-0 text-dark">Total Limit</p>
        </div>
      </div>

      <div className="card-content  px-2 ">
        <div >
          {planLimitFinish === 0 ? (
            <div className="d-flex align-items-end pb-1">
              <h6 className="pt-2">Limit Expired!</h6>
            </div>
          ) : (
            <div className="d-flex align-items-center justify-content-between pb-2">
              {/* <h4 className="mb-0">
                {(planLimitFinish ?? 0)}/{data?.imageProcessingLimit ?? 0}
              </h4> */}

              <h4 className="mb-0">
                {(planLimitFinish === undefined || data?.imageProcessingLimit === undefined) ? (
                  showFallback ? (
                    <>0/0</>
                  ) : (
                    <span
                      className="spinner-border spinner-border-sm text-primary"
                      style={{ borderWidth: '0.15em' }}
                      role="status"
                      aria-hidden="true"
                    ></span>
                  )
                ) : (
                  <>
                    {planLimitFinish ?? 0}/{data.imageProcessingLimit ?? 0}
                  </>
                )}
              </h4>

              {/* <p className="text-muted small mb-0">
                Remaining: {planLimitFinish ?? 0} out of {data?.imageProcessingLimit ?? 0} conversions
              </p> */}

              <p className="text-muted small mb-0">
                Remaining:{" "}
                {(planLimitFinish === undefined && !showFallback) ? (
                  <span
                    className="spinner-border spinner-border-sm text-primary"
                    style={{ borderWidth: '0.15em' }}
                    role="status"
                    aria-hidden="true"
                  ></span>
                ) : (
                  planLimitFinish ?? 0
                )}{" "}
                out of{" "}
                {(data?.imageProcessingLimit === undefined && !showFallback) ? (
                  <span
                    className="spinner-border spinner-border-sm text-primary"
                    style={{ borderWidth: '0.15em' }}
                    role="status"
                    aria-hidden="true"
                  ></span>
                ) : (
                  data?.imageProcessingLimit ?? 0
                )}{" "}
                conversions
              </p>

            </div>

          )}


        </div>
      </div>
    </div>
  );
};
export default TotalLimitCard;
