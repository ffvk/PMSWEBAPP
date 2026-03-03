import { useQuery } from "react-query";
import { toast } from "react-toastify";
import ProfileSidebar from "../../components/profile/ProfileSidebar";
import { fetchUsersByIdAPI } from "../../services/user-service";

const ProfilePage = () => {
  const me = JSON.parse(localStorage.getItem("me") || "{}");
  const user_id = me.user_id;

  const { data } = useQuery("ProfileQuery", async () => {
    try {
      const response = await fetchUsersByIdAPI(user_id);
      return response;
    } catch (error: any) {
      toast.error(error.message || "Error fetching profile");
    }
  });

  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="dashboard-breadcrumb">
          <h6 className="mb-0">Profile Information</h6>
        </div>
      </div>

      <div className="col-12 col-xl-12">
        <div className="panel">
          <div className="panel-body">
            {data && <ProfileSidebar profile={data} />}
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
