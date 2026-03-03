import AuthTopLogo from "../../components/auth/AuthTopLogo";
import { useAppSelector } from "../../redux/hooks";
import CreatePasswordPage from "./CreatePasswordPage";

const PasswordPage = () => {
    const darkMode = useAppSelector((state) => state.theme.isDark);

    return (
        <main
            className={`home-call-center ${darkMode ? "dark-theme" : "light-theme"}`}
        >
            <div className="main-content login-panel">
                <div className="login-body">
                    <div className="top d-flex justify-content-between align-items-center">
                        <AuthTopLogo />
                    </div>
                    <div className="bottom">
                        <h3 className="panel-title">Create Password</h3>

                        <CreatePasswordPage />
                        {/* <OtherAuthOptions /> */}
                    </div>
                </div>
            </div>
        </main>
    );
};
export default PasswordPage;
