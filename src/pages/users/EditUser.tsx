import { useLocation } from "react-router-dom";
import BreadcrumbSection from "../../components/breadcrumb/BreadcrumbSection";
import UserForm from "../../components/forms/users-form/UserForm";

const EditUserPage = () => {
  const location = useLocation();
  const { state } = location || {};
  const { data, type } = state || {};
  return (
    <div className="row g-4 add-product-page">
      <div className="col-12">
        <BreadcrumbSection title="Edit User" link="/users" />
      </div>

      <div>
        <UserForm data={data} type={type} />

      </div>
    </div>
  );
};
export default EditUserPage;
