import { useAtom } from "jotai";
import { useState } from "react";
import { toggleEditSubPlanModalOpen } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch } from "../../redux/hooks";
import {
  meAtom,
  planLimitExpiredAtom,
} from "../../redux/jotaiStore/planLimitAtom";

const BannerPage = () => {
  const dispatch = useAppDispatch();
  const [me] = useAtom(meAtom);
  const hasSubscription = !!me?.subscription_plan_id;
  const roleName = me?.role_name;
  // const subscription_planName = me?.subscription_plan_name;

  const [planLimitExpired] = useAtom(planLimitExpiredAtom);
  const [bannerVisible, setBannerVisible] = useState(true);

  console.log("hasSubscription: ", hasSubscription);
  console.log("planLimitExpired: ", planLimitExpired);
  console.log("bannerVisible: ", bannerVisible);

  const shouldShowBanner = hasSubscription
    ? planLimitExpired && bannerVisible
    : planLimitExpired == false || bannerVisible;

  console.log("shouldShowBanner: ", shouldShowBanner);

  const openEditModal = () => {
    dispatch(toggleEditSubPlanModalOpen("subsPlan"));
  };

  return (
    <>
      {roleName?.toLowerCase() == "subscriber" && (
        <>
          {shouldShowBanner && (
            <div
              className="fw-medium w-100  p-1 position-relative global-banner "
              style={{
                fontSize: "10px",
                background: "rgb(237 222 187)",
              }}
            >
              <button
                className="btn btn-sm position-absolute top-50 end-0 translate-middle-y me-2"
                style={{ fontSize: "10px" }}
                onClick={() => setBannerVisible(false)}
              >
                <i className="fa-light fa-xmark"></i>
              </button>

              <div className="d-flex justify-content-center align-items-center gap-2 ">
                {!hasSubscription && (
                  <div className="d-flex gap-1">
                    <p className="mb-0" style={{ fontSize: "10px" }}>
                      📢
                    </p>

                    <p className="mb-0 text-danger"
                      style={{ fontSize: "10px" }}>
                      {/* Subscribe First. */}
                      {/* This feature requires a subscription. */}
                      Subscribe to unlock file conversion.
                    </p>
                    <p className="mb-0 text-danger"
                      style={{ fontSize: "10px" }}>
                      Start your free trial now.
                    </p>

                  </div>
                )}

                {hasSubscription &&
                  planLimitExpired &&
                  me?.subscription_plan_id == 1 && (
                    <div className="d-flex gap-3">
                      <p className="mb-0" style={{ fontSize: "10px" }}>
                        📢
                      </p>
                      <p
                        className="mb-0 text-danger"
                        style={{ fontSize: "10px" }}
                      >
                        Your Free Trial Limit Finished.
                      </p>
                    </div>
                  )}

                {hasSubscription &&
                  planLimitExpired &&
                  me?.subscription_plan_id !== 1 && (
                    <div className="d-flex gap-2">
                      <p className="mb-0" style={{ fontSize: "10px" }}>
                        📢
                      </p>
                      <p
                        className="mb-0 text-danger"
                        style={{ fontSize: "11px" }}
                      >
                        Your Plan Expired. Please Renew Your plan
                      </p>
                    </div>
                  )}

                <style>{`
                  @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.2; }
                  }
                  .blink-animate {
                    animation: blink 1s steps(2, start) infinite;
                  }
                `}</style>
                <a
                  style={{ fontWeight: "bold" }}
                  href="#"
                  className="blink-animate"
                  onClick={openEditModal}
                >
                  SUBSCRIBE NOW
                </a>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default BannerPage;
