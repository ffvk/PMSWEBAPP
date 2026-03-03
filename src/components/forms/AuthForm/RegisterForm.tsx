import { zodResolver } from "@hookform/resolvers/zod";
// import { useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  registerSchema,
  RegisterSchema,
} from "../../../schema/register.schema";
import { createRegisterUserAPI } from "../../../services/user-service";
import CustomCityStateCountry from "../cityStateCountry/CustomCityStateCountry";
import { useState } from "react";

const RegisterForm = () => {
  // const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  // const [passwordVisible, setPasswordVisible] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  // const togglePasswordVisibility = () => setPasswordVisible((prev) => !prev);
  const methods = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<RegisterSchema> = async (formData) => {
    try {
      setIsLoading(true);
      const result = await createRegisterUserAPI(formData);

      toast.success(result.message || "Operation successful");
      setRegistrationSuccess(true);
      // navigate("/login");
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
      //   setLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!registrationSuccess ? (
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row g-4">
              {/* First Name */}
              <div className="col-12 col-md-6">
                <label className="form-label">
                  First Name <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-regular fa-user"></i>
                  </span>
                  <input
                    {...register("first_name")}
                    type="text"
                    className="form-control"
                    placeholder="First Name"
                  />
                </div>
                {errors.first_name && (
                  <p className="text-danger m-0">{errors.first_name.message}</p>
                )}
              </div>

              {/* Last Name */}
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Last Name <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-regular fa-user"></i>
                  </span>
                  <input
                    {...register("last_name")}
                    type="text"
                    className="form-control"
                    placeholder="Last Name"
                  />
                </div>
                {errors.last_name && (
                  <p className="text-danger m-0">{errors.last_name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Email<span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-regular fa-envelope"></i>
                  </span>
                  <input
                    {...register("email")}
                    type="email"
                    className="form-control"
                    placeholder="Email Address"
                  />
                </div>
                {errors.email && (
                  <p className="text-danger m-0">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Phone <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-regular fa-phone"></i>
                  </span>
                  <input
                    {...register("phone_number", {
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: "Phone number must be exactly 10 digits",
                      },
                    }
                    )}
                    type="tel"
                    className="form-control"
                    placeholder="Phone"
                    maxLength={10}
                  />
                </div>
                {errors.phone_number && (
                  <p className="text-danger m-0">{errors.phone_number.message}</p>
                )}
              </div>

              {/* <RegisterCustomCSC /> */}
              <CustomCityStateCountry
                errors={errors}
                col={6}
                showIcon
                // addpadding
                iconWidth="50px"
                iconHeight="47.5px"
                borderClass="border-light"
                selectBorderRadius="0px 5px 5px 0px"
              />

              {/* Pincode */}
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Pincode<span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-regular fa-map-pin"></i>
                  </span>
                  <input
                    {...register("pincode")}
                    type="text"
                    className="form-control"
                    placeholder="Pincode"
                  />
                </div>
                {errors.pincode && (
                  <p className="text-danger m-0">{errors.pincode.message}</p>
                )}
              </div>

              {/* Address */}
              <div className="col-12">
                <label className="form-label">
                  Address<span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="fa-solid fa-location-dot"></i>
                  </span>
                  <input
                    {...register("address")}
                    type="text"
                    className="form-control"
                    placeholder="Address"
                  />
                </div>
                {errors.address && (
                  <p className="text-danger m-0">{errors.address.message}</p>
                )}
              </div>

              {/* Terms */}
              {/* <div className="col-12 d-flex justify-content-center">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="loginCheckbox"
              />
              <label
                className="form-check-label text-white"
                htmlFor="loginCheckbox"
              >
                I agree{" "}
                <a href="#" className="text-white text-decoration-underline">
                  Terms & Policy
                </a>
              </label>
            </div>
          </div> */}

              {/* Submit */}
              <div className="col-12">
                <button type="submit" className="btn btn-primary w-100 login-btn" disabled={isLoading}>

                  {isLoading ? "Registering..." : "Register"}
                </button>
              </div>

              {/* Login Link */}
              <div className="col-12 d-flex justify-content-center mt-2">
                <Link to="/login" className="text-white fs-14">
                  Login
                </Link>
              </div>
            </div>
          </form>
        </FormProvider>
      ) : (

        <div className="d-flex flex-column align-items-center mt-4">
          <div
            className="d-flex justify-content-center align-items-center rounded-circle border border-success"
            style={{
              width: "80px",
              height: "80px",
              fontSize: "40px",
              color: "#28a745", // Bootstrap's green
              borderWidth: "3px",
            }}
          >
            ✓
          </div>
          <p className="text-success fw-bold mt-3 fs-5 text-center">
            Registration completed successfully.
          </p>
          <p className="text-success fw-bold mt-3 fs-5 text-center">Please check your email to verify your account.</p>
        </div>
      )}

    </>
  );
};

export default RegisterForm;
