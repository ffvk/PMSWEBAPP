import { useLocation } from "react-router-dom";
import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import PermissionForm from "../../components/forms/menuPermission-form/menuPermissionForm";

const EditPermissionPage = () => {
    const location = useLocation();
    const { state } = location || {};
    const { data, type } = state || {};
    return (
        <div className="row g-4 add-product-page">
            <div className="col-12">
                <BreadcrumbSection title="Edit Permission" link="/permissions" />
            </div>

            <div>
                <PermissionForm data={data} type={type} />
            </div>
        </div>
    );
};
export default EditPermissionPage;