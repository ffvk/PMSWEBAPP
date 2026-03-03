import { Link, useLocation } from "react-router-dom";

const PageNotExist = () => {
    const location = useLocation();

    const previousLink = location.state?.from?.pathname || "/";

    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="panel p-5">
                <div className="panel-body">
                    <h3 className="text-danger">Access Denied !</h3>
                    <p>Access to this page is not authorized</p>
                    {/* Fixed the dynamic link */}

                    <div className="d-flex justify-content-center">
                        <Link to={previousLink} className="btn btn-sm btn-primary">
                            Back to Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageNotExist;
