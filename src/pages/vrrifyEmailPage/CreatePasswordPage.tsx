import { useState } from "react";
import { createPasswordAPI } from "../../services/auth-service";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

function CreatePasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const location = useLocation();
  const token = location.state?.token;

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleConfirmPasswordChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setConfirmPassword(e.target.value);
  };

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
    setError(null); // Reset error state on submit

    // Check if passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!isPasswordStrong(password)) {
      setError(
        "Password must be at least 8 characters long and include an uppercase letter, a number, and a special character."
      );
      return;
    }

    try {
      // Send the password data as JSON

      setIsLoading(true);
      const response = await createPasswordAPI(
        { password_hash: password },
        token
      );
      setSuccessMessage("Password created successfully!");
      setPassword(""); // Clear password field
      setConfirmPassword(""); // Clear confirm password field
      toast.success(response.message);
      navigate("/login");
    } catch (err) {
      setError("Failed to create password. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="input-group mb-4">
          <span className="input-group-text">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input
            type={passwordVisible ? "text" : "password"}
            placeholder="New Password"
            className="form-control"
            value={password}
            onChange={handlePasswordChange}
            required
          />
          <button
            type="button"
            className="password-show btn btn-link"
            onClick={togglePasswordVisibility}
            aria-label={passwordVisible ? "Hide password" : "Show password"}
          >
            <i
              className={`fa-duotone fa-${passwordVisible ? "eye-slash" : "eye"
                }`}
            ></i>
          </button>
        </div>

        <div className="input-group mb-4">
          <span className="input-group-text">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input
            type={confirmPasswordVisible ? "text" : "password"}
            placeholder="Confirm Password"
            className="form-control"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            required
          />
          <button
            type="button"
            className="password-show btn btn-link"
            onClick={toggleConfirmPasswordVisibility}
            aria-label={
              confirmPasswordVisible ? "Hide password" : "Show password"
            }
          >
            <i
              className={`fa-duotone fa-${confirmPasswordVisible ? "eye-slash" : "eye"
                }`}
            ></i>
          </button>
        </div>

        {error && <p className="text-danger">{error}</p>}

        {successMessage && <p className="text-success">{successMessage}</p>}

        <button
          disabled={isLoading}
          className="btn btn-primary w-100 mt-3"
          type="submit"
        >
          {/* Submit */}
          {isLoading ? "Submit..." : "Submit"}
        </button>
      </form>
    </>
  );
}

export default CreatePasswordPage;
