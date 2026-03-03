import RoleForm from "../../components/forms/role-form/RoleForm";

const CreateRolePage = () => {
    return (
        <div className="row g-4 add-product-page">
            {/* <div className="col-12">
                <BreadcrumbSection title="Add Role" link="/roles" />
            </div> */}

            <div>
                <RoleForm link="/roles" />
            </div>
        </div>
    );
};
export default CreateRolePage;