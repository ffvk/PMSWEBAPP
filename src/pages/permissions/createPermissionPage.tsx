import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import PermissionForm from "../../components/forms/menuPermission-form/menuPermissionForm";

const CreatePermissionPage = () => {
    return (
        <div className="row g-4 add-product-page">
            <div className="col-12">
                <BreadcrumbSection title="Add Permission" link="/permissions" />
            </div>

            <div>
                <PermissionForm />
            </div>
        </div>
    );
};
export default CreatePermissionPage;