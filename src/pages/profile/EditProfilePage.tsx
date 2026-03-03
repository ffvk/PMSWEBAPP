import { useState } from "react";
import ProfileOtherSettings from "../../components/profile/ProfileOtherSettings";
import ChangePasswordForm from "../../components/forms/profileForm/ChangePasswordForm";
import EditProfileForm from "../../components/forms/profileForm/EditProfileForm";
import { Link, useLocation } from "react-router-dom";

const EditProfilePage = () => {
  const location = useLocation();
  const { state } = location || {};
  //   const [activeTab, setActiveTab] = useState<string>("edit");
  const [activeTab, setActiveTab] = useState<string>(state?.tab || "edit");
  const toggleTab = (tab: string) => {
    setActiveTab(tab);
  };


  return (
    <div className="row g-4 edit-profile-tab-content">
      <div className="col-12">
        <div className="dashboard-breadcrumb">
          <Link to="/profile">
            <h6 className="mb-0">View Profile</h6>
          </Link>
          {/* <div className="btn-box"> */}
          {/* <Link to="/view-profile" className=" btn-primary">
            View
          </Link> */}
          {/* </div> */}
        </div>
      </div>

      <div className="col-12">
        <div className="panel">
          <div className="panel-header">
            <nav>
              <div
                className="btn-box d-flex flex-wrap gap-1"
                id="nav-tab"
                role="tablist"
              >
                <button
                  className={`btn btn-sm btn-outline-primary ${activeTab === "edit" ? "active" : ""
                    }`}
                  id="nav-edit-profile-tab"
                  onClick={() => toggleTab("edit")}
                >
                  Edit Profile
                </button>
                <button
                  className={`btn btn-sm btn-outline-primary ${activeTab === "change" ? "active" : ""
                    }`}
                  id="nav-change-password-tab"
                  onClick={() => toggleTab("change")}
                >
                  Change Password
                </button>
              </div>
            </nav>
            <div className="d-flex justify-end">
              <Link className="btn btn-sm border" to={"/profile"}>
                Back
              </Link>
            </div>
          </div>

          <div className="panel-body">
            <div className="tab-content profile-edit-tab" id="nav-tabContent">
              {activeTab == "edit" && (
                <div
                  className={`ar-tab-pane ${activeTab === "edit" ? "active" : ""
                    }`}
                  id="nav-edit-profile"
                  aria-labelledby="nav-edit-profile-tab"
                >
                  <EditProfileForm />
                </div>
              )}

              {activeTab == "change" && (
                <div
                  className={`ar-tab-pane ${activeTab === "change" ? "active" : ""
                    }`}
                  id="nav-change-password"
                  role="tabpanel"
                  aria-labelledby="nav-change-password-tab"
                >
                  <ChangePasswordForm />
                </div>
              )}

              <div
                className={`ar-tab-pane ${activeTab === "other" ? "active" : ""
                  }`}
                id="nav-other-settings"
                role="tabpanel"
                aria-labelledby="nav-other-settings-tab"
              >
                <ProfileOtherSettings />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default EditProfilePage;
