import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import {
  FormProvider,
  SubmitHandler,
  useForm,
  useWatch,
} from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userSchema, UserSchema } from "../../../schema/user.schema";
import { createUserAPI, updateUserAPI } from "../../../services/user-service";
import RoleDropdown from "../../dropdown/RoleDropdown";
import CustomCityStateCountry from "../cityStateCountry/CustomCityStateCountry";

interface CreateUserProps {
  data?: any;
  type?: "Create" | "Edit" | "View";
  defaultRole?: number;
}

export default function UserForm({
  data,
  type = "Create",
  defaultRole,
}: CreateUserProps) {
  const [isLoading, setIsLoading] = useState(false);
  // const [selectedRole, setSelectedRole] = useState(data?.role_id || ""); // Track selected role
  const navigate = useNavigate();

  const sanitizedData = {
    first_name: data?.first_name ?? "",
    last_name: data?.last_name ?? "",
    phone_number: data?.phone_number ?? "",
    email: data?.email ?? "",
    address: data?.address ?? "",
    pincode: data?.pincode ?? "",
    city_id: data?.city_id ?? "",
    state_id: data?.state_id ?? "",
    country_id: data?.country_id ?? "",
    role_id: data?.role_id ?? defaultRole ?? "",
    is_active: data?.is_active ?? true, // fallback for toggle
  };

  const methods = useForm<UserSchema>({
    resolver: zodResolver(userSchema),
    defaultValues: sanitizedData,
  });

  // const methods = useForm<UserSchema>({
  //   resolver: zodResolver(userSchema),
  //   defaultValues: {
  //     ...data,
  //     role_id: data?.role_id || defaultRole || "",
  //   },
  // });
  console.log("formData", methods);
  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    setValue,
    trigger,
  } = methods;

  const isActive = useWatch({ control, name: "is_active" });

  const onSubmit: SubmitHandler<UserSchema> = async (formData) => {
    setIsLoading(true);

    console.log("formData", formData);

    try {
      const payload = {
        ...formData,
        password_hash: "",
      };

      const result = await (type === "Create"
        ? createUserAPI(payload)
        : updateUserAPI(data?.user_id, payload)); // Ensure `id` is correct

      toast.success(result.message || "Operation successful");
      navigate("/users");
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    console.log("Current form errors", errors);
  }, [errors]);





  return (
    <div className="panel">
      <div className="panel-body">
        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit, (formErrors) => {
              console.error("Form validation failed:", formErrors);
              toast.error("Please fill all required fields");
            })}
            className="flex flex-grow flex-col gap-6 p-6"
          >
            <div className="row g-3">
              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  First Name<span className="text-danger">*</span>
                </label>
                <input
                  {...register("first_name")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.first_name && (
                  <p className="text-danger">{errors.first_name.message}</p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Last Name<span className="text-danger">*</span>
                </label>
                <input
                  {...register("last_name")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.last_name && (
                  <p className="text-danger">{errors.last_name.message}</p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Email<span className="text-danger">*</span>
                </label>
                <input
                  {...register("email")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.email && (
                  <p className="text-danger">{errors.email.message}</p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Phone Number<span className="text-danger">*</span>
                </label>
                <input
                  {...register("phone_number")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                  type="tel"
                />
                {errors.phone_number && (
                  <p className="text-danger">{errors.phone_number.message}</p>
                )}
              </div>

              <div className="col-3">
                <RoleDropdown
                  // setStatus={(e: any) => {
                  //   setValue("role_id", e.value);
                  // }}

                  setStatus={(e: any) => {
                    setValue("role_id", e ? e.value : null); // Handle clearing the selection
                    trigger("role_id"); // Trigger validation after setting the value
                  }}
                  data={data}
                  defaultRole={defaultRole}
                  type={type}
                  error={errors.role_id?.message}
                  disable={
                    type === "Edit" && data?.role_name === "Customer"
                      ? true
                      : undefined
                  }
                />
              </div>

              <CustomCityStateCountry errors={errors} selectHeight="39px" type={type} />

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Pincode<span className="text-danger">*</span>
                </label>
                <input
                  {...register("pincode")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.pincode && (
                  <p className="text-danger">{errors.pincode.message}</p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Address<span className="text-danger">*</span>
                </label>
                <textarea
                  {...register("address")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                  rows={3}
                  style={{ minHeight: "50px" }}
                />
                {errors.address && (
                  <p className="text-danger">{errors.address.message}</p>
                )}
              </div>

              {type !== "Create" && (
                <div className="col-xxl-3 col-lg-4 col-sm-6">
                  <label className="form-label">Status</label>
                  <div
                    className="d-flex align-items-center"
                    style={{ marginTop: "16px" }}
                  >
                    <div className="form-check form-switch me-2">
                      <input
                        type="checkbox"
                        {...register("is_active")}
                        disabled={type === "View"}
                        checked={isActive}
                        onChange={(e) =>
                          setValue("is_active", e.target.checked)
                        }
                        className="form-check-input"
                      />
                    </div>
                    <span className={isActive ? "text-success" : "text-danger"}>
                      {isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              )}

              <div className="col-12 d-flex gap-4 mt-4 justify-content-end align-items-center">
                <div className="btn-box border rounded ">
                  <Link to="/users" className="btn btn-sm ">
                    Cancel
                  </Link>
                </div>


                {type !== "View" && (
                  <button
                    type="submit"
                    className="btn btn-sm btn-primary"
                  // disabled={type === "View"}
                  >
                    {isLoading ? "Submitting..." : "Submit"}
                  </button>
                )}
              </div>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
