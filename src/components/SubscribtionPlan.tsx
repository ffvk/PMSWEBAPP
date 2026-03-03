import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { fetchSubscriptionPlanAPI } from "../services/subscriptionPlan-service";
interface Props {
  onClose?: () => void; // Add onClose prop
}

const SubscribtionPlan = ({ onClose }: Props) => {
  const navigate = useNavigate();
  const [subscriptionPlans, setSubscriptionPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const currencySymbol = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const [isActive,] = useState(true);

  const subscriptionPlanTypeLabels: { [key: string]: string } = {
    MONTHLY: "Monthly",
    YEARLY: "Yearly",
    WEEKLY: "Weekly",
    DAILY: "Daily",
  };

  const me = JSON.parse(localStorage.getItem("me") || "{}");
  const subscription_plan_id = me?.subscription_plan_id;

  useEffect(() => {
    setLoading(true);
    // console.log("subscription plan")

    fetchSubscriptionPlanAPI(undefined, undefined, undefined, undefined, isActive)
      .then((response) => {
        setSubscriptionPlans(response?.subscription_plans);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching subscription plans:", error);
        setError("Failed to load subscription plans.");
        setLoading(false);
      });
  }, [isActive]);

  const handlePlanSelect = (plan: any) => {
    if (onClose) {
      onClose();
    }
    navigate("/payment", { state: { selectedPlan: plan } });
  };

  return (
    <>
      <style>{`
        @keyframes planHeadingShine {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .plan-heading-animated {
          background: linear-gradient(90deg, #ff9800 30%, #064EC6 50%, #ff9800 70%);
          background-size: 200% auto;
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: planHeadingShine 2.2s linear infinite;
          font-size: 2.1rem;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 1.5rem;
        }
        .plan-card {
          background: linear-gradient(135deg, #f8fafc 60%, #e3f2fd 100%);
          border-radius: 18px;
          transition: transform 0.18s, box-shadow 0.18s;
          border: none;
        }
        .plan-card:hover {
          transform: translateY(-6px) scale(1.03);
          box-shadow: 0 16px 40px rgba(44,62,80,0.18);
          border: 1.5px solid #1976d2;
        }
        .plan-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1976d2;
          margin-bottom: 0.5rem;
        }
        .plan-btn {
          border-radius: 20px;
          font-weight: 700;
          font-size: 1rem;
          background: linear-gradient(90deg, #ff9800 60%, #1976d2 100%);
          border: none;
          color: #fff;
          box-shadow: 0 2px 8px rgba(25,118,210,0.10);
          transition: background 0.18s, box-shadow 0.18s;
        }
        .plan-btn:hover {
          background: linear-gradient(90deg, #1976d2 60%, #ff9800 100%);
          color: #fff;
          box-shadow: 0 4px 16px rgba(255,152,0,0.12);
        }
      `}</style>
      <div style={{ padding: '32px 16px', maxWidth: 900, margin: '0 auto' }}>
        <h2 className="plan-heading-animated text-center">
          Choose a Subscription Plan
        </h2>

        {loading && <p className="text-center">Loading plans...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        {!loading && !error && subscriptionPlans.length === 0 && (
          <p className="text-center">No subscription plans available.</p>
        )}

        <div
          style={
            subscriptionPlans.length <= 3
              ? { display: "flex", justifyContent: "center", gap: "1.5rem", padding: "10px", overflowX: "auto" }
              : { overflowX: "auto", whiteSpace: "nowrap", padding: "10px", paddingBottom: "20px" }
          }
        >
          <div className="d-inline-flex gap-4 justify-content-center">
            {subscriptionPlans.map((item, index) => {
              if (item?.subscription_plan_id == 1 && subscription_plan_id)
                return null;

              return (
                <div
                  className="plan-card p-3"
                  key={index}
                  style={{
                    minWidth: "270px",
                    maxWidth: "270px",
                    flex: "0 0 auto",
                    marginBottom: '12px',
                  }}
                >
                  <div className="card-body text-center w-100">
                    <h5 className="fw-bold" style={{ fontSize: '1.25rem', color: '#1976d2', marginBottom: 6 }}>{item.subscription_plan_name}</h5>
                    <p
                      className="text-muted"
                      style={{
                        minHeight: 36,
                        maxWidth: '100%',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'normal',
                        wordBreak: 'break-word',
                        margin: '0 auto',
                      }}
                      title={item.description}
                    >
                      {item.description}
                    </p>
                    <div className="plan-price">
                      {currencySymbol}{item.price}/
                      {subscriptionPlanTypeLabels[item.billing_cycle] || "Unknown"}
                    </div>
                    <p style={{ marginBottom: 4 }}>
                      <strong>Currency:</strong> {item.currency}
                    </p>
                    <p style={{ marginBottom: 4 }}>
                      <strong>Image Processing Limit:</strong> {item.imageProcessingLimit || "-"}
                    </p>
                    <div className="d-flex justify-content-center align-items-center mt-4">
                      <button
                        className="plan-btn px-4 py-2"
                        onClick={() => handlePlanSelect(item)}
                      >
                        Choose Plan
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default SubscribtionPlan;
