import { useLocation } from "react-router-dom";
import RoleForm from "../../components/forms/role-form/RoleForm";

const EditRolePage = () => {
    const location = useLocation();
    const { state } = location || {};
    const { data, type } = state || {};
    return (
        <div className="row g-4 add-product-page">
            {/* <div className="col-12">
                <BreadcrumbSection title="Edit Role" link="/roles" />
            </div> */}

            <div>
                <RoleForm data={data} type={type} link="/roles" />
            </div>
        </div>
    );
};
export default EditRolePage;