import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import SubscriptionPlanForm from "../../components/forms/subscriptionPlan-form/SubscriptionPlanForm";

const CreateSubscriptionPlanPage = () => {
    return (
        <div className="row g-4 add-product-page">
            <div className="col-12">
                <BreadcrumbSection title="Add Subscription Plan" link="/subscription-plans" />
            </div>

            <div>
                <SubscriptionPlanForm />
            </div>
        </div>
    );
};
export default CreateSubscriptionPlanPage;