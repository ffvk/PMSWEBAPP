import { useQuery } from "react-query";
import { fetchSubscriptionPlanByIdAPI } from "../../services/subscriptionPlan-service";
import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
import { toggleEditSubPlanModalOpen } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch } from "../../redux/hooks";
import { fetchUsersByIdAPI } from "../../services/user-service";

interface Props {
  onClose?: () => void; // Add onClose prop
}

const CustomerPlanPage = ({ onClose }: Props) => {
  const dispatch = useAppDispatch();
  const me = JSON.parse(localStorage.getItem("me") || "{}");
  const subscriptionPlanId = me?.subscription_plan_id;
  const userId = me?.user_id;
  const currencySymbol = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  // const navigate = useNavigate();
  const queuedPlanId = Array.isArray(me?.upcoming_plan_ids) && me.upcoming_plan_ids.length > 0
    ? me.upcoming_plan_ids[0]
    : null

  const { data: userData } = useQuery("User", async () => {
    try {
      const response = await fetchUsersByIdAPI(userId);

      return response;
    } catch (error: any) {
      toast.error(error.message || "Error fetching subscription plans");
    }
  });

  // const { data, isLoading, isError } = useQuery("Subscription", async () => {
  //   try {
  //     const response = await fetchSubscriptionPlanByIdAPI(subscriptionPlanId);

  //     return response;
  //   } catch (error: any) {
  //     toast.error(error.message || "Error fetching subscription plans");
  //   }
  // });

  const { data, isLoading, isError } = useQuery(
    ["Subscription", subscriptionPlanId],
    async () => {
      console.log("check plan page", subscriptionPlanId)

      const response = await fetchSubscriptionPlanByIdAPI(subscriptionPlanId);
      return response;
    },
    {
      enabled: !!subscriptionPlanId, // Only run query if subscriptionPlanId is truthy
      onError: (error: any) => {
        toast.error(error.message || "Error fetching subscription plans");
      },
    }
  );

  const { data: queuedPlan } = useQuery(
    ["QueuedSubscription", queuedPlanId],
    async () => {
      return await fetchSubscriptionPlanByIdAPI(queuedPlanId);
    },
    {
      enabled: !!queuedPlanId, // only run if queuedPlanId exists
      onError: (error: any) => {
        toast.error(error.message || "Error fetching queued subscription plan");
      },
    }
  );

  const subscriptionPlanTypeLabels: { [key: string]: string } = {
    MONTHLY: "Monthly",
    YEARLY: "Yearly",
    WEEKLY: "Weekly",
    DAILY: "Daily",
  };

  if (isLoading) {
    return <p className="text-center">Loading...</p>;
  }

  if (isError || !data) {
    return (
      <p className="text-center text-danger">No subscription plan found.</p>
    );
  }
  // const handlePlanSelect = (plan: any) => {
  //   navigate("/payment", { state: { selectedPlan: plan } });
  // };

  const openEditModal = () => {
    if (onClose) onClose();
    dispatch(toggleEditSubPlanModalOpen("subsPlan"));
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div
        style={{
          height: '100%',
          width: '100%',
          borderRadius: 24,
          background: 'linear-gradient(135deg, #f8fbff 60%, #e3f0ff 100%)',
          boxShadow: '0 4px 24px 0 rgba(80, 136, 255, 0.10)',
          padding: '32px 24px',
          margin: '0 auto',
        }}
      >
        <div className="text-center">
          <div style={{ fontWeight: 700, fontSize: 24, color: '#1877f2', marginBottom: 4 }}>
            {data.subscription_plan_name}
          </div>
          <div style={{ color: '#7a7a7a', fontSize: 15, marginBottom: 18 }}>{data.description}</div>
          <div style={{ fontWeight: 800, fontSize: 28, color: '#1877f2', marginBottom: 8 }}>
            {currencySymbol}{data.price}
            <span style={{ fontWeight: 600, fontSize: 18, color: '#1877f2', marginLeft: 2 }}>
              /{subscriptionPlanTypeLabels[data.billing_cycle] || "Unknown"}
            </span>
          </div>
          <div style={{ fontWeight: 600, color: '#222', fontSize: 16, marginBottom: 6 }}>
            <span style={{ color: '#222' }}>Currency:</span> <span style={{ color: '#7a7a7a', fontWeight: 400 }}>{data.currency}</span>
          </div>
          <div style={{ fontWeight: 600, color: '#222', fontSize: 16, marginBottom: 6 }}>
            <span style={{ color: '#222' }}>Image Processing Limit:</span> <span style={{ color: '#7a7a7a', fontWeight: 400 }}>{data.imageProcessingLimit || "-"}</span>
          </div>
          <div style={{ fontWeight: 600, color: '#222', fontSize: 16, marginBottom: 18 }}>
            <span style={{ color: '#222' }}>Your Plan End Date:</span> <span style={{ color: '#7a7a7a', fontWeight: 400 }}>{userData?.subscription_end_date
              ? new Date(userData?.subscription_end_date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })
              : "-"}</span>
          </div>



          {queuedPlan && (
            <div
              style={{
                borderTop: "3px solid #ff9800",
                paddingLeft: 16,
                marginTop: 18,
                marginBottom: 18,
                textAlign: "center",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 20, color: "#ff9800", marginBottom: 6 }}>
                Your Upcoming Plan
              </div>
              <div style={{ fontSize: 19, fontWeight: 600, color: "#333", marginBottom: 4 }}>
                {queuedPlan.subscription_plan_name}
              </div>
              <div style={{ fontSize: 15, color: "#555", marginBottom: 4 }}>
                Price: <strong>{currencySymbol}{queuedPlan.price}</strong> /{" "}
                {subscriptionPlanTypeLabels[queuedPlan.billing_cycle] || "Unknown"}
              </div>
              <div style={{ fontSize: 15, color: "#555" }}>
                Image Processing Limit:{" "}
                <strong>{queuedPlan.imageProcessingLimit || "-"}</strong>
              </div>
            </div>
          )}





          <button
            onClick={openEditModal}
            style={{
              background: 'linear-gradient(90deg, #ff9800 0%, #2196f3 100%)',
              color: '#fff',
              fontWeight: 700,
              fontSize: 18,
              border: 'none',
              borderRadius: 24,
              padding: '10px 0',
              width: '80%',
              boxShadow: '0 2px 8px 0 rgba(80, 136, 255, 0.10)',
              margin: '0 auto',
              transition: 'box-shadow 0.2s',
              cursor: 'pointer',
              letterSpacing: 0.5,
              marginTop: 8,
              marginBottom: 4,
              display: 'block',
            }}
          >
            Choose Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerPlanPage;
