import { Link } from "react-router-dom";
import SideMenuNavSection from "../navigation/SideMenuNavSection";
import { useAppSelector } from "../../redux/hooks";
import { MutableRefObject } from "react";
type Props = {
  logoutBtn?: boolean;
  customLogo?: string;
  noTitle?: boolean;
  sidebarRef: MutableRefObject<HTMLDivElement | null>;
  whiteBg?: boolean;
};
const LeftSidebarSection = ({
  customLogo,
  noTitle,
  sidebarRef,
  whiteBg,
}: Props) => {
  const darkMode = useAppSelector((state) => state.theme.isDark);
  const sidebarBgImage = useAppSelector((state) => state.sidebarBg.sidebarBg);
  return (
    <div
      className={`webdesh-sidemenu-area ${sidebarBgImage !== "" ? "sidebar-bg-detected" : ""
        }`}
      id="sideMenuWrapper"
      style={{
        ...(sidebarBgImage !== "" && {
          backgroundImage: `url(${sidebarBgImage})`,
        }),
      }}
      ref={sidebarRef}
    >
      <div className="webdesh-logo">
        {customLogo ? (
          <Link to="/dashboard">
            <img className="white-logo" src={customLogo} alt="logo" />
          </Link>
        ) : (
          <Link to="/dashboard">
            <img
              src={
                whiteBg && !darkMode
                  ? "/img/core-img/logo-white.png"
                  : whiteBg && darkMode
                    ? "/img/core-img/logo.png"
                    : "/img/core-img/logo.png"
              }
              alt="logo"
            />
          </Link>
        )}
      </div>
      <div className="webdesh-sidenav" id="webdeshSideNav">
        <SideMenuNavSection noTitle={noTitle} />
      </div>
    </div>
  );
};
export default LeftSidebarSection;
