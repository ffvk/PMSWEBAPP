import { useAtom } from "jotai";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "react-query";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { toggleEditSubPlanModalOpen } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { planLimitExpiredAtom } from "../../redux/jotaiStore/planLimitAtom";
import { fetchMenuListAPI } from "../../services/menuPrivilege-service";
import NavSingleSection from "./NavSingleSection";
import PopUpModal from "../modal/pop-up";

const SideMenuNavSection = ({
  noTitle,
  noDefaultOpen,
}: {
  noTitle?: boolean;
  noDefaultOpen?: boolean;
}) => {
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();
  const navRef = useRef<HTMLDivElement>(null);
  const activeLayout = useAppSelector((state) => state.layout.isLayout);
  const [planLimitExpired] = useAtom(planLimitExpiredAtom);
  const [activeDropdown, setActiveDropdown] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const me = JSON.parse(localStorage.getItem("me") || "{}");
  const { role_name, role_id, subscription_plan_id } = me || {};

  const { data: navData = [] } = useQuery("MenuQuery", () =>
    fetchMenuListAPI(role_id).catch((err) => {
      toast.error(err?.message || "Error fetching menu");
      return [];
    })
  );

  useEffect(() => {
    const found = navData.find(
      (item: any) =>
        item?.hasSub && item?.subLinks?.some((s: any) => s.subUrl === pathname)
    );
    if (!noDefaultOpen && found) setActiveDropdown(found.name);
  }, [navData, pathname, noDefaultOpen]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        activeLayout === "style-5" &&
        navRef.current &&
        !navRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown("");
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [activeLayout]);

  const hasSubscription = !!subscription_plan_id;
  const shouldShowBanner = hasSubscription
    ? planLimitExpired
    : !planLimitExpired;

  return (
    <OverlayScrollbarsComponent className="side-menu-area">
      <nav ref={navRef}>
        <ul className="ps-0 sidebar-menu">
          <NavSingleSection
            navData={navData}
            activeDropdown={activeDropdown}
            pathname={pathname}
            toggleDropdown={(dropdown) =>
              setActiveDropdown((prev) => (prev === dropdown ? "" : dropdown))
            }
            noTitle={noTitle}
          />
        </ul>
      </nav>

      {role_name?.toLowerCase() === "subscriber" && (
        <>
          <button
            className="btn btn-sm btn-primary position-absolute bottom-0 w-100 mb-1"
            onClick={() =>
              shouldShowBanner
                ? dispatch(toggleEditSubPlanModalOpen(true))
                : setShowModal(true)
            }
          >
            {shouldShowBanner ? "Subscribe Now" : "Check Your Subscription Status"}
          </button>
          <PopUpModal
            show={showModal}
            handleClose={() => setShowModal(false)}
          />
        </>
      )}
    </OverlayScrollbarsComponent>
  );
};

export default SideMenuNavSection;
