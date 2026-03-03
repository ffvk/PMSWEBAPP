import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import UserForm from "../../components/forms/users-form/UserForm";

const AddNewUserPage = () => {
  return (
    <div className="row g-4 add-product-page">
      <div className="col-12">
        <BreadcrumbSection title="Add User" link="/users" />
      </div>

      <div>
        <UserForm />
      </div>
    </div>
  );
};
export default AddNewUserPage;
