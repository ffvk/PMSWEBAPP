import { Navigate, useLocation, matchPath } from "react-router-dom";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import { fetchMenuListAPI } from "../../services/menuPrivilege-service";

export default function PrivateRoute({ children }: any) {
    const accessToken = localStorage.getItem("accessToken");
    const location = useLocation();
    const currentPath = location.pathname;

    const me = JSON.parse(localStorage.getItem("me") || "{}");

    const { data, isLoading } = useQuery(
        "AccessMenuQuery",
        async () => await fetchMenuListAPI(me?.role_id),
        {
            enabled: !!accessToken,
            onError: (error: any) =>
                toast.error(error.message || "Error fetching menu data"),
        }
    );

    if (!accessToken) {
        return <Navigate to="/login" replace />;
    }

    if (isLoading) {
        return <div className="d-flex justify-content-center align-items-center vh-100">Loading...</div>;
    }

    const allowedPaths: string[] = [];

    data?.forEach((item: any) => {
        if (item.url) allowedPaths.push(item.url);
        if (item.route_slug) {
            const routes = item.route_slug
                .split(",")
                .map((route: string) => `/${route.trim()}`);
            allowedPaths.push(...routes);
        }
    });

    // const isAllowed =
    //   allowedPaths.some((path) => matchPath({ path, end: true }, currentPath)) ||
    //   currentPath === "/";

    const isAllowed =
        allowedPaths.some((path) =>
            matchPath({ path: `${path}/*`, end: false }, currentPath)
        ) || currentPath === "/";

    if (!isAllowed) {
        return <Navigate to="/unauthorize" replace />;
    }

    return children;
}
