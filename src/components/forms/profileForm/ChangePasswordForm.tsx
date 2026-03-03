import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "react-query";
import { toast } from "react-toastify";
import {
  passwordSchema,
  PasswordSchema,
} from "../../../schema/password.schema";
import { updatePasswordAPI } from "../../../services/auth-service";
import { Link, useNavigate } from "react-router-dom";

const ChangePasswordForm = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordSchema>({
    resolver: zodResolver(passwordSchema),
  });

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const mutation = useMutation(
    ({ old_password, new_password }: PasswordSchema) =>
      updatePasswordAPI(old_password, new_password),
    {
      onSuccess: () => {
        toast.success("Password updated successfully!");
        navigate("/profile");
        reset();
      },
      onError: (error: any) => {
        toast.error(
          error?.message || "Failed to update password. Please try again."
        );
      },
    }
  );

  const onSubmit = (data: PasswordSchema) => {
    if (data.new_password !== data.confirm_password) {
      toast.error("New Password and Confirm Password do not match!");
      return;
    }
    mutation.mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="profile-edit-tab-title">
        <h6>Change Password</h6>
      </div>
      <div className="social-information">
        <div className="row g-3">
          {/* Old Password */}
          <div className="col-6">
            <label className="form-label">
              Current Password <span className="text-danger">*</span>
            </label>
            <div className="input-group">
              {/* <span className="input-group-text bold border border-black">
                <i className="fa-light fa-lock"></i>
              </span> */}
              <input
                type={showOld ? "text" : "password"}
                placeholder="Current Password"
                className={`form-control ${
                  errors.old_password ? "is-invalid" : ""
                }`}
                style={{ boxShadow: "none" }}
                {...register("old_password")}
              />
              <span
                className="input-group-text bold border border-black"
                style={{ cursor: "pointer" }}
                onClick={() => setShowOld((prev) => !prev)}
              >
                <i className={`fa-light fa-eye${showOld ? "-slash" : ""}`}></i>
              </span>
            </div>
            {errors.old_password && (
              <small className="text-danger">
                {errors.old_password.message}
              </small>
            )}
          </div>

          {/* New Password */}
          <div className="col-lg-6 col-6">
            <label className="form-label">
              New Password <span className="text-danger">*</span>
            </label>
            <div className="input-group">
              {/* <span className="input-group-text bold border border-black">
                <i className="fa-light fa-lock"></i>
              </span> */}
              <input
                type={showNew ? "text" : "password"}
                placeholder="New Password"
                className={`form-control ${
                  errors.new_password ? "is-invalid" : ""
                }`}
                style={{ boxShadow: "none" }}
                {...register("new_password")}
              />
              <span
                className="input-group-text bold border border-black"
                style={{ cursor: "pointer" }}
                onClick={() => setShowNew((prev) => !prev)}
              >
                <i className={`fa-light fa-eye${showNew ? "-slash" : ""}`}></i>
              </span>
            </div>
            {errors.new_password && (
              <small className="text-danger">
                {errors.new_password.message}
              </small>
            )}
          </div>

          {/* Confirm Password */}
          <div className=" col-6 ">
            <label className="form-label">
              Confirm Password <span className="text-danger">*</span>
            </label>
            <div className="input-group">
              {/* <span className="input-group-text bold">
                <i className="fa-light fa-lock"></i>
              </span> */}
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                className={`form-control ${
                  errors.confirm_password ? "is-invalid" : ""
                }`}
                style={{ boxShadow: "none" }}
                {...register("confirm_password")}
              />
              <span
                className="input-group-text bold border border-black"
                style={{ cursor: "pointer" }}
                onClick={() => setShowConfirm((prev) => !prev)}
              >
                <i
                  className={`fa-light fa-eye${showConfirm ? "-slash" : ""}`}
                ></i>
              </span>
            </div>
            {errors.confirm_password && (
              <small className="text-danger">
                {errors.confirm_password.message}
              </small>
            )}
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-end ms-3 mt-3 gap-2">
        <Link className="btn btn-sm border" to={"/profile"}>
          Cancel
        </Link>

        <button
          type="submit"
          className="btn btn-sm btn-primary "
          disabled={mutation.isLoading}
        >
          {mutation.isLoading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
};

export default ChangePasswordForm;
