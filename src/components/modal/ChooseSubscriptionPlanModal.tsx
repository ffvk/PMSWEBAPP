import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
import { fetchSubscriptionPlanAPI } from "../../services/subscriptionPlan-service";
import { useNavigate } from "react-router-dom";


type Props = {
    userId: any;
    show: boolean;
    handleClose: () => void;
};

const ChooseSubscriptionPlanModal = ({ userId, show, handleClose }: Props) => {

    const navigate = useNavigate();
    const [subscriptionPlans, setSubscriptionPlans] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const currencySymbol = import.meta.env.VITE_CURRENCY_SYMBOL || "$";


    const subscriptionPlanTypeLabels: { [key: string]: string } = {
        MONTHLY: "Monthly",
        YEARLY: "Yearly",
        WEEKLY: "Weekly",
        DAILY: "Daily",
    };

    useEffect(() => {
        setLoading(true);
        // console.log("Choose plan modal")

        fetchSubscriptionPlanAPI()
            .then(plans => {
                setSubscriptionPlans(plans);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching subscription plans:", error);
                setError("Failed to load subscription plans.");
                setLoading(false);
            });
    }, [userId]);

    const handlePlanSelect = (plan: any) => {
        handleClose();
        navigate("/payment", { state: { selectedPlan: plan } });
    };

    return (
        <>
            {show && (
                <>
                    <div
                        className={`ar-modal-overlay ${show ? "active" : ""}`}
                        role="button"
                        onClick={handleClose}
                    ></div>

                    <div className="voice-call-modal active pe-3 ps-3 mx-auto" style={{ width: "70%", maxWidth: "1200px", height: "auto", maxHeight: "80vh", overflowY: "auto", }} >
                        <div className="d-flex justify-content-end">
                            <button
                                className="btn btn-sm btn-icon "
                                onClick={handleClose}
                            >
                                <i className="fa-light fa-times "></i>
                            </button>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-center">Choose a Subscription Plan</h2>

                            {loading && <p className="text-center">Loading plans...</p>}
                            {error && <p className="text-center text-danger">{error}</p>}

                            {!loading && !error && subscriptionPlans.length === 0 && (
                                <p className="text-center">No subscription plans available.</p>
                            )}

                            <div className="row">
                                {subscriptionPlans.map((item, index) => (
                                    <div className="col-sm-6 col-md-4 col-lg-3 mb-4 d-flex" key={index}>
                                        <div className="card shadow-sm rounded-lg p-3 border">
                                            <div className="card-body text-center">
                                                <h5 className="fw-bold">{item.subscription_plan_name}</h5>
                                                <p className="text-muted">{item.description}</p>


                                                <p className="fw-bold">
                                                    Price: {currencySymbol}{item.price}/
                                                    {subscriptionPlanTypeLabels[item.billing_cycle] || "Unknown"}
                                                </p>


                                                <p><strong>Currency:</strong> {item.currency}</p>


                                                <p>
                                                    <strong>Image Processing Limit:</strong> {item.imageProcessingLimit || "-"}
                                                </p>

                                                <div className="d-flex justify-content-center align-items-center mt-4">
                                                    <button
                                                        className="btn btn-sm btn-primary"
                                                        onClick={() => handlePlanSelect(item)}
                                                    >
                                                        Choose Plan
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>


                    </div>
                </>
            )}

        </>
    );
}

export default ChooseSubscriptionPlanModal;
