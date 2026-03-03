import { Link, useSearchParams } from "react-router-dom";
import AuthTopLogo from "../../components/auth/AuthTopLogo";
import { useAppSelector } from "../../redux/hooks";
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { resetPasswordAPI } from "../../services/auth-service";

const ResetPasswordPage = () => {
  const navigate = useNavigate();

  const darkMode = useAppSelector((state) => state.theme.isDark);
  const [new_password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [searchParams] = useSearchParams();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const token = searchParams.get("token");

  const togglePasswordVisibility = () => {
    setPasswordVisible((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmPasswordVisible((prev) => !prev);
  };

  const isPasswordStrong = (pwd: string) => {
    return (
      pwd.length >= 8 &&
      /[A-Z]/.test(pwd) &&
      /[0-9]/.test(pwd) &&
      /[!@#$%^&*(),.?":{}|<>]/.test(pwd)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      toast.error("Invalid reset link.");
      return;
    }
    if (new_password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (!isPasswordStrong(new_password)) {
      setError(
        "Password must be at least 8 characters long and include an uppercase letter, a number, and a special character."
      );
      return;
    }

    try {
      const data = new FormData();
      data.append("new_password", new_password);
      data.append("token", token);

      const result = await resetPasswordAPI(data);
      toast.success(result.message || "Password updated successfully.");
      navigate("/");
    } catch (error: any) {
      console.error("Error object:", error);

      toast.error(error.message);
    }
  };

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
            <h3 className="panel-title">Reset Password</h3>
            <form onSubmit={handleSubmit}>
              <div className="input-group mb-4">
                <span className="input-group-text">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input
                  type={passwordVisible ? "text" : "password"}
                  className="form-control"
                  placeholder="New Password"
                  value={new_password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-show btn btn-link"
                  onClick={togglePasswordVisibility}
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                >
                  <i
                    className={`fa-duotone fa-${passwordVisible ? "eye-slash" : "eye"}`}
                  ></i>
                </button>
              </div>

              {/* Confirm Password Input */}
              <div className="input-group mb-4">
                <span className="input-group-text">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input
                  type={confirmPasswordVisible ? "text" : "password"}
                  className="form-control"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="password-show btn btn-link"
                  onClick={toggleConfirmPasswordVisibility}
                  aria-label={confirmPasswordVisible ? "Hide password" : "Show password"}
                >
                  <i
                    className={`fa-duotone fa-${confirmPasswordVisible ? "eye-slash" : "eye"}`}
                  ></i>
                </button>
              </div>

              {error && <p className="text-danger">{error}</p>}

              <button type="submit" className="btn btn-primary w-100 login-btn">
                Update Password
              </button>
            </form>
            <div className="other-option">
              <p className="mb-0">
                Remember the password? <Link to="/">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ResetPasswordPage;
