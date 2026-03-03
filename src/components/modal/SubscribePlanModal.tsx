import { useAtom } from "jotai";
import { useState } from "react";
import { toggleEditSubPlanModalOpen } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch } from "../../redux/hooks";
import {
  meAtom,
  planLimitExpiredAtom,
} from "../../redux/jotaiStore/planLimitAtom";

// ({ onClose }: { onClose: () => void })


const SubscribePlanModal = () => {
  //   const [showPopup, setBannerVisible] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);

  const dispatch = useAppDispatch();
  const [me] = useAtom(meAtom);
  const hasSubscription = !!me?.subscription_plan_id;
  const roleName = me?.role_name;


  const [planLimitExpired] = useAtom(planLimitExpiredAtom);

  const shouldShowBanner = hasSubscription
    ? planLimitExpired && bannerVisible
    : planLimitExpired == false || bannerVisible;

  const openEditModal = () => {
    dispatch(toggleEditSubPlanModalOpen("subsPlan"));
  };

  return (
    <>
      {roleName?.toLowerCase() == "subscriber" && (
        <>
          {shouldShowBanner && (
            <>
              <div
                className="ar-modal-overlay active"
                role="button"
                onClick={() => { setBannerVisible(false) }}
              ></div>

              <div
                className="voice-call-modal active pe-3 ps-3 mx-auto w-auto"
                style={{ maxWidth: "600px" }}
              >
                <div className="d-flex justify-content-end">
                  <button
                    className="btn btn-sm btn-icon "
                    onClick={() => {
                      setBannerVisible(false);
                    }}
                  >
                    <i className="fa-light fa-times "></i>
                  </button>
                </div>

                {!hasSubscription && (
                  <div className="d-flex flex-column align-items-center justify-content-center rounded">
                    <style>{`
                        @keyframes planExpiredShine {
                          0% { background-position: -200% 0; }
                          100% { background-position: 200% 0; }
                        }
                        @keyframes planExpiredPulse {
                          0% { transform: scale(1); opacity: 0.7; }
                          50% { transform: scale(1.08); opacity: 1; }
                          100% { transform: scale(1); opacity: 0.7; }
                        }
                      `}</style>
                    <h2
                      className="text-center"
                      style={{
                        fontSize: '1rem',
                        fontWeight: 700,
                        letterSpacing: '1px',
                        background: 'linear-gradient(90deg, #d32f2f 30%, #ff9800 50%, #d32f2f 70%)',
                        backgroundSize: '200% auto',
                        color: 'transparent',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        animation: 'planExpiredShine 2.2s linear infinite, planExpiredPulse 1.5s infinite',
                        display: 'inline-block',
                      }}>
                      Subscribe Now
                      {/* Start your free trial now. */}
                    </h2>
                    <p className="text-center">
                      {/* Access Free Trial to Convert File ! */}
                      Subscribe to unlock file conversion.
                    </p>
                  </div>
                )}

                {hasSubscription &&
                  planLimitExpired &&
                  me?.subscription_plan_id == 1 && (
                    <div className="d-flex flex-column align-items-center justify-content-center rounded">
                      <style>{`
                        @keyframes planExpiredShine {
                          0% { background-position: -200% 0; }
                          100% { background-position: 200% 0; }
                        }
                        @keyframes planExpiredPulse {
                          0% { transform: scale(1); opacity: 0.7; }
                          50% { transform: scale(1.08); opacity: 1; }
                          100% { transform: scale(1); opacity: 0.7; }
                        }
                      `}</style>
                      <div style={{ fontSize: '4rem', color: '#ff9800' }}>
                        <i className="fa-solid fa-triangle-exclamation"></i>
                      </div>
                      <h2
                        className="text-center"
                        style={{
                          fontSize: '2rem',
                          fontWeight: 700,
                          letterSpacing: '1px',
                          background: 'linear-gradient(90deg, #d32f2f 30%, #ff9800 50%, #d32f2f 70%)',
                          backgroundSize: '200% auto',
                          color: 'transparent',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          animation: 'planExpiredShine 2.2s linear infinite, planExpiredPulse 1.5s infinite',
                          display: 'inline-block',
                        }}
                      >
                        Plan Expired
                      </h2>
                      <p className="text-center " style={{ color: '#333', fontSize: '1rem' }}>
                        Your current subscription has ended.<br />
                        To continue enjoying all features, please subscribe your plan.
                      </p>
                    </div>
                  )}

                {hasSubscription &&
                  planLimitExpired &&
                  me?.subscription_plan_id !== 1 && (
                    <div className="d-flex flex-column align-items-center justify-content-center rounded">
                      <style>{`
                        @keyframes planExpiredShine {
                          0% { background-position: -200% 0; }
                          100% { background-position: 200% 0; }
                        }
                        @keyframes planExpiredPulse {
                          0% { transform: scale(1); opacity: 0.7; }
                          50% { transform: scale(1.08); opacity: 1; }
                          100% { transform: scale(1); opacity: 0.7; }
                        }
                      `}</style>
                      <div style={{ fontSize: '3rem', color: '#ff9800' }}>
                        <i className="fa-solid fa-triangle-exclamation"></i>
                      </div>
                      <h2
                        className="text-center"
                        style={{
                          fontSize: '1.2rem',
                          fontWeight: 700,
                          letterSpacing: '1px',
                          background: 'linear-gradient(90deg, #d32f2f 30%, #ff9800 50%, #d32f2f 70%)',
                          backgroundSize: '200% auto',
                          color: 'transparent',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          animation: 'planExpiredShine 2.2s linear infinite, planExpiredPulse 1.5s infinite',
                          display: 'inline-block',
                        }}
                      >
                        Subscription Expired
                      </h2>
                      <p className="text-center pt-2" style={{ color: '#333', fontSize: '0.9rem' }}>
                        Your current plan has ended.<br />
                        Please renew to continue enjoying premium features.
                      </p>
                    </div>
                  )}

                <div className="d-flex justify-content-center align-items-center m-4 mt-0">
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => {
                      setBannerVisible(false); // Close trial popup
                      openEditModal(); // Open login popup
                    }}
                  >
                    Subscribe
                  </button>
                </div>
              </div>
            </>
          )}
        </>
      )}

      {/* Login Popup */}
      {/* <ChooseSubscriptionPlanModal show={showSubscriptionPopup}
                handleClose={() => setShowSubscriptionPopup(false)}
                userId={userId} /> */}
    </>
  );
};

export default SubscribePlanModal;
