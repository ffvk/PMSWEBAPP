import { Link } from "react-router-dom";
import { useAppSelector } from "../../redux/hooks";

const AuthTopLogo = () => {
  const darkMode = useAppSelector((state) => state.theme.isDark);
  return (
    <>
      <div className="logo">
        <a href="#">
          {darkMode ? (
            <img
              src="/img/core-img/logo.png"
              alt="logo"
              className="img-fluid w-70 h-auto"
            />
          ) : (
            <img
              src="/img/core-img/logo.png"
              alt="logo"
              className="img-fluid w-50 h-auto"
            />
          )}
        </a>
      </div>
      <Link to="/">
        <i className="fa-duotone fa-house-chimney"></i>
      </Link>
    </>
  );
};
export default AuthTopLogo;
