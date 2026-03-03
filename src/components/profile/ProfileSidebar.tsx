import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";

interface Props {
  profile: any;
  // refetch: () => void;
}

const ProfileSidebar = ({ profile }: Props) => {
  const [activeDropdown, setActiveDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleOutsideClick = useCallback((event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setActiveDropdown(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [handleOutsideClick]);

  const formattedDate = new Date(profile.created_at).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short", // Use "short" to get "Jul" instead of "July"
    year: "numeric",
  });

  const formattedTime = new Date(profile.created_at).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="profile-sidebar">
      <div className="d-flex justify-content-between align-items-center">
        {/* <h5 className="profile-sidebar-title">User Information</h5> */}
        <h5 className="profile-sidebar-title"></h5>

        <div
          className="profile-view-action dropdown dropstart"
          ref={dropdownRef}
        >
          {/* <button
            className="btn btn-sm btn-icon btn-light"
            onClick={toggleDropdown}
          >
            <i className="fa-solid fa-ellipsis"></i>
          </button> */}
          {activeDropdown && (
            <ul className="dropdown-menu dropdown-menu-sm dropdown-menu-sm-end show">
              <li>
                <a className="dropdown-item" href="edit-profile">
                  <i className="fa-regular fa-pen-to-square"></i> Edit
                  Information
                </a>
              </li>
            </ul>
          )}
          {/* <Link to="/edit-profile" className="btn btn-sm border">
            Edit Profile
          </Link> */}

          <Link
            to="/edit-profile"
            state={{ profileData: profile }} // 👈 pass the profile data here
            className="btn btn-sm border"
          >
            Edit Profile
          </Link>
        </div>
      </div>
      <div className="top">
        <div className="image-wrap">
          <div className="part-img rounded-circle overflow-hidden">
            <img
              src={profile.avatar || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='gray'><circle cx='12' cy='7' r='5'/><path d='M12 14c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z'/></svg>"}
              alt="profile"
            />
          </div>
          {/* <button className="image-change">
            <i className="fa-light fa-camera"></i>
          </button> */}
        </div>
        <div className="part-txt d-flex flex-column">
          <h4
            className="admin-name text-truncate d-inline-block"
            style={{ maxWidth: "350px" }}
            title={`${profile.first_name} ${profile.last_name}`}>

            {`${profile.first_name} ${profile.last_name}`}

            {/* {profile.first_name} {profile.last_name} */}
          </h4>
          <span className="admin-role">{profile.role_name}</span>
          {/* <div className="admin-social">
            <a href="#">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-google"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div> */}
        </div>
      </div>
      <div className="bottom ps-2">
        <h6 className="profile-sidebar-subtitle">Communication Info</h6>
        <ul>
          <li className="d-flex">
            <span>Full Name:</span>
            {/* {profile.first_name} {profile.last_name} */}
            <span
              className="text-truncate d-inline-block"
              style={{ maxWidth: "350px" }}
              title={`${profile.first_name} ${profile.last_name}`}>

              {`${profile.first_name} ${profile.last_name}`}
            </span>
          </li>
          <li>
            <span>Mobile:</span> {profile.phone_number}
          </li>
          <li>
            <span>E-mail:</span> {profile.email}
          </li>
          <li>
            <span>Address:</span> {profile.address}
          </li>
          <li>
            <span>Joining Date:</span>{formattedDate} at {formattedTime}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ProfileSidebar;
