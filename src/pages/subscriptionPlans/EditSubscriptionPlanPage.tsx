import { useLocation } from "react-router-dom";
import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import SubscriptionPlanForm from "../../components/forms/subscriptionPlan-form/SubscriptionPlanForm";

const EditSubscriptionPlanPage = () => {
    const location = useLocation();
    const { state } = location || {};
    const { data, type } = state || {};

    return (
        <div className="row g-4 add-product-page">
            <div className="col-12">
                <BreadcrumbSection title="Edit Subscription Plan" link="/subscription-plans" />
            </div>

            <div>
                <SubscriptionPlanForm data={data} type={type} />

            </div>
        </div>
    );
};
export default EditSubscriptionPlanPage;
