import { useLocation } from "react-router-dom";
import ProfileForm from "./ProfileForm";
import { useQuery } from "react-query";
import { fetchUsersByIdAPI } from "../../../services/user-service";
import { toast } from "react-toastify";

const EditProfileForm = () => {

    const location = useLocation();
    const profileDataFromState = location.state?.profileData;

    const me = JSON.parse(localStorage.getItem("me") || "{}");
    const user_id = me.user_id;

    const { data, } = useQuery("ProfileQuery", async () => {
        try {
            const response = await fetchUsersByIdAPI(user_id);
            return response;
        } catch (error: any) {
            toast.error(error.message || "Error fetching edit profile");
        }

    },
        {
            enabled: !profileDataFromState,
        }
    );

    const profileData = profileDataFromState || data;

    if (!profileData) return <p>No profile data found</p>;



    return (
        <div>
            <ProfileForm profileData={profileData} />
        </div>
    );
};

export default EditProfileForm;
