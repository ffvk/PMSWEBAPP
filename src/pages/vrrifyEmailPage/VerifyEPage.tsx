import AuthTopLogo from "../../components/auth/AuthTopLogo";
import { useAppSelector } from "../../redux/hooks";
import VerifyEmailPage from "./VerifyEmailPage";

const VerifyEPage = () => {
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
                    <div className="bottom text-center">
                        <h3 className="panel-title">Email Verification</h3>

                        <VerifyEmailPage />
                    </div>
                </div>
            </div>
        </main>
    );
};
export default VerifyEPage;
