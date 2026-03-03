import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import FeedBackForm from "../../components/forms/feedBackForm/FeedBackForm";

const CreateFeedBackPage = () => {
    return (
        <div className="row g-4 add-product-page">
            <div className="col-12">
                <BreadcrumbSection title="Add Feed Back" link="/feedback" />
            </div>

            <div>
                <FeedBackForm />
            </div>
        </div>
    );
};
export default CreateFeedBackPage;