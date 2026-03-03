import { useLocation } from "react-router-dom";
import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import FeedBackForm from "../../components/forms/feedBackForm/FeedBackForm";

const EditFeedBackPage = () => {
    const location = useLocation();
    const { state } = location || {};
    const { data, type } = state || {};

    return (
        <div className="row g-4 add-product-page">
            <div className="col-12">
                <BreadcrumbSection title="Edit Feed Back" link="/feedback" />
            </div>

            <div>
                <FeedBackForm data={data} type={type} />

            </div>
        </div>
    );
};
export default EditFeedBackPage;