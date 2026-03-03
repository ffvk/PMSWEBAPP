import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  fetchUsersByIdAPI,
  subscribePlanAPI,
} from "../../services/user-service";
import { useAtom } from "jotai";
import {
  meAtom,
  planLimitExpiredAtom,
} from "../../redux/jotaiStore/planLimitAtom";
import { loadPayPalScript } from "../../components/utils/paypal-script-loader";
// import { loadPayPalScript } from "../../utils/paypal-script-loader";

declare global {
  interface Window {
    paypal: any;
  }
}

const PaymentPageModal = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const plan = location.state?.selectedPlan;
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const currencySymbol = import.meta.env.VITE_CURRENCY_SYMBOL || "";

  console.log("VITE_CURRENCY_SYMBOL", currencySymbol);

  const exchangeRate = parseFloat(import.meta.env.VITE_INR_TO_USD_RATE ?? '1');
  const isINR = currencySymbol === '₹';

  const [me, setMe] = useAtom(meAtom);
  const [, setPlanLimitExpired] = useAtom(planLimitExpiredAtom);

  const paypalRef = useRef<HTMLDivElement | null>(null);
  const userId = me?.user_id;
  const subsPlanId = plan?.subscription_plan_id;


  const isValidEmail = (email: string | undefined) => {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  useEffect(() => {
    if (!plan || !paypalRef.current) return;

    if (!isValidEmail(me?.email)) {
      setErrorMessage("A valid email address is required to proceed with payment.");
      return;
    }

    // let isRendered = false;

    const initPayPal = async () => {
      try {
        await loadPayPalScript();

        // if (
        //   window.paypal &&
        //   !isRendered &&
        //   paypalRef.current?.children.length === 0
        // ) {

        if (window.paypal && paypalRef.current) {
          // Clear existing PayPal button to allow re-rendering
          paypalRef.current.innerHTML = "";

          const fundingSource = window.paypal?.FUNDING?.CARD;
          if (!fundingSource) {
            throw new Error("Card funding source is not available.");
          }

          window.paypal
            .Buttons({
              fundingSource: fundingSource,
              style: {
                layout: "vertical", // Ensure vertical layout for better control
                label: "pay", // Customize the button label
              },
              createOrder: (_data: any, actions: any) => {

                const amountValue = isINR
                  ? (plan.price * exchangeRate).toFixed(2)
                  : plan.price.toFixed(2);

                return actions.order.create({
                  purchase_units: [
                    {
                      amount: {
                        value: amountValue,
                        currency_code: "USD",
                      },
                      description: plan.subscription_plan_name,
                    },
                  ],
                  payer: {
                    email_address: me?.email || "", // Pass the logged-in user's email
                  },
                });
              },
              onApprove: async (_data: any, actions: any) => {
                setIsProcessing(true);
                try {
                  // await actions.order.capture();
                  const order = await actions.order.capture();

                  const transactionId =
                    order?.purchase_units?.[0]?.payments?.captures?.[0]?.id || order?.id;

                  const paymentStatus =
                    order?.purchase_units?.[0]?.payments?.captures?.[0]?.status || order?.status;

                  const transactionAmount =
                    order?.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.value || "0.00";

                  const currencyCode =
                    order?.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.currency_code || "-";

                  await subscribePlanAPI(
                    {
                      subscription_plan_id: subsPlanId,
                      transaction_id: transactionId,
                      transaction_amount: transactionAmount,
                      currency_code: currencyCode,
                      payment_status: paymentStatus,
                      transaction_data: order,
                    },
                    userId,
                    subsPlanId
                  );

                  const updatedUser = await fetchUsersByIdAPI(userId);

                  const newUpcomingPlanIds = updatedUser?.upcoming_plan_ids ?? [];

                  setMe((prev) =>
                    prev
                      ? {
                        ...prev,
                        subscription_plan_id:
                          updatedUser?.subscription_plan_id ?? null,
                        subscription_plan_name:
                          updatedUser?.subscription_plan_name ?? null,
                        email: updatedUser?.email ?? "", // Ensure email is stored
                        subscription_end_date:
                          updatedUser?.subscription_end_date ?? null,
                        subscription_start_date:
                          updatedUser?.subscription_start_date ?? null,
                        upcoming_plan_ids: newUpcomingPlanIds,
                      }
                      : null
                  );
                  setPlanLimitExpired(false);
                  // alert("Payment successful!");
                  setIsProcessing(false);
                  setIsSuccess(true);
                  // navigate("/payment-history");
                  setTimeout(() => {
                    navigate("/payment-history");
                  }, 2000);
                } catch (err) {
                  console.error("Payment failed:", err);
                  alert("Payment failed. Please try again.");
                } finally {
                  setIsProcessing(false);
                }
              },
              onError: (err: any) => {
                console.error("PayPal error:", err);
                alert("PayPal payment failed.");
              },
            })
            .render(paypalRef.current);

          // isRendered = true;
        }
      } catch (err) {
        console.error("PayPal SDK load failed:", err);
        alert("Unable to load PayPal payment.");
      }
    };

    initPayPal();
  }, [plan, userId, subsPlanId, setMe, setPlanLimitExpired, navigate]);


  const handleFreePlanPayment = async () => {
    setIsProcessing(true);
    setErrorMessage(null);

    try {
      await subscribePlanAPI(
        {
          subscription_plan_id: subsPlanId,
          transaction_id: "FREE_PLAN",
          transaction_amount: "0.00",
          currency_code: isINR ? "INR" : "USD",
          payment_status: "COMPLETED",
          transaction_data: {},
        },
        userId,
        subsPlanId
      );

      const updatedUser = await fetchUsersByIdAPI(userId);

      const newUpcomingPlanIds = updatedUser?.upcoming_plan_ids ?? [];

      setMe((prev) =>
        prev
          ? {
            ...prev,
            subscription_plan_id: updatedUser?.subscription_plan_id ?? null,
            subscription_plan_name: updatedUser?.subscription_plan_name ?? null,
            email: updatedUser?.email ?? "",
            subscription_end_date:
              updatedUser?.subscription_end_date ?? null,
            subscription_start_date:
              updatedUser?.subscription_start_date ?? null,
            upcoming_plan_ids: newUpcomingPlanIds,
          }
          : null
      );

      setPlanLimitExpired(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/payment-history");
      }, 2000);
    } catch (error) {
      console.error("Free plan subscription failed:", error);
      setErrorMessage("Something went wrong while processing the free plan.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!plan) return null;

  return (

    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7"> {/* Increased width from col-md-6 to col-md-8 */}
          <div className="card shadow-lg border-0 p-4">
            <h2 className="text-center mb-4 fw-bold">Make Your Payment</h2>

            <ul className="list-group list-group-flush mb-4 rounded-3 shadow-sm">
              <li className="list-group-item d-flex justify-content-between align-items-center bg-light py-3">
                <strong className="text-muted">Plan Name:</strong>
                <span className="badge bg-primary text-white rounded-pill px-3 py-2">{plan.subscription_plan_name}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center py-3">
                <strong className="text-muted">Price:</strong>
                <span className="text-success fw-semibold">
                  {currencySymbol}{isINR ? (plan.price * exchangeRate).toFixed(2) : (plan.price.toFixed(2))}
                  {/*<span className="text-muted">({currencySymbol}{plan.price})</span>*/}
                </span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center bg-light py-3">
                <strong className="text-muted">Billing Cycle:</strong>
                <span className="badge bg-info text-dark rounded-pill px-3 py-2">{plan.billing_cycle}</span>
              </li>
            </ul>

            {/* <div ref={paypalRef} className="mt-4" style={{ width: "100%" }} /> */}

            {subsPlanId !== 1 ? (
              <div ref={paypalRef} className="mt-4" style={{ width: "100%" }} />
            ) : (
              <button
                className="btn btn-success px-4 py-2 d-flex align-items-center justify-content-center"
                onClick={handleFreePlanPayment}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </>
                ) : (
                  <span>Payment</span>
                )}
              </button>
            )}

            {isProcessing && subsPlanId !== 1 && (
              <p className="text-center mt-4 text-warning fw-semibold">
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Processing...
              </p>
            )}
            {errorMessage && <p className="text-center mt-3 text-danger">{errorMessage}</p>}

            {isSuccess && (
              <div className="text-center text-success mt-4 animate__animated animate__fadeIn">
                <div
                  className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle bg-success bg-opacity-10 border border-success"
                  style={{ width: "80px", height: "80px" }}
                >
                  <span style={{ fontSize: "48px", lineHeight: "1" }}>✓</span>
                </div>
                <h5 className="fw-bold text-success">Payment Successful</h5>
                <p className="text-muted mt-2">Thank you for your payment!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

  );
};

export default PaymentPageModal;
