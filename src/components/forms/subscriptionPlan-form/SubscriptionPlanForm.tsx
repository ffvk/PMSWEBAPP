import { useState } from "react";
import {
  FormProvider,
  SubmitHandler,
  useForm,
  useWatch,
} from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import {
  createSubscriptionPlanAPI,
  updateSubscriptionPlanAPI,
} from "../../../services/subscriptionPlan-service";
import {
  subscriptionPlanSchema,
  SubscriptionPlanSchema,
} from "../../../schema/subscriptionPlan.schema";
import { BillingTypeEnum } from "../../../enums/enum";

interface CreateSubscriptionPlanProps {
  data?: any;
  type?: "Create" | "Edit" | "View";
}

export default function SubscriptionPlanForm({
  data,
  type = "Create",
}: CreateSubscriptionPlanProps) {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const methods = useForm<SubscriptionPlanSchema>({
    resolver: zodResolver(subscriptionPlanSchema),
    defaultValues: data,
  });

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    setValue,
  } = methods;

  const isActive = useWatch({ control, name: "is_active" });

  const onSubmit: SubmitHandler<SubscriptionPlanSchema> = async (formData) => {
    setIsLoading(true);

    try {
      const result = await (type === "Create"
        ? createSubscriptionPlanAPI(formData)
        : updateSubscriptionPlanAPI(data?.subscription_plan_id, formData)); // Ensure `id` is correct

      toast.success(result.message || "Create successful");
      navigate("/subscription-plans");
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-body">
        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-grow flex-col gap-6 p-6"
          >
            <div className="row g-3">
              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Plan Name<span className="text-danger">*</span>
                </label>
                <input
                  {...register("subscription_plan_name")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.subscription_plan_name && (
                  <p className="text-danger">
                    {errors.subscription_plan_name.message}
                  </p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Description<span className="text-danger">*</span>
                </label>
                <input
                  {...register("description")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.description && (
                  <p className="text-danger">{errors.description.message}</p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Price<span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  {...register("price",
                  )}
                  onInput={(e: React.FormEvent<HTMLInputElement>) => {
                    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9.]/g, "");
                  }}
                  disabled={type === "View"}
                  className={`form-control `}
                />
                {errors.price && (
                  <p className="text-danger">{errors.price.message}</p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Currency<span className="text-danger">*</span>
                </label>
                <input
                  {...register("currency")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.currency && (
                  <p className="text-danger">{errors.currency.message}</p>
                )}
              </div>

              {/* SubscriptionPlan Type Dropdown */}
              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Subscription Plan Type<span className="text-danger">*</span>
                </label>
                <select
                  {...register("billing_cycle")}
                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                >
                  <option value="">Select Subscription Plan Type</option>
                  {Object.values(BillingTypeEnum).map((billingCycle) => (
                    <option key={billingCycle} value={billingCycle}>
                      {billingCycle}
                    </option>
                  ))}
                </select>
                {errors.billing_cycle && (
                  <p className="text-danger">{errors.billing_cycle.message}</p>
                )}
              </div>

              <div className="col-xxl-3 col-lg-4 col-sm-6">
                <label className="form-label">
                  Image Processing Limit<span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  {...register("imageProcessingLimit")}

                  onInput={(e: React.FormEvent<HTMLInputElement>) => {
                    e.currentTarget.value = e.currentTarget.value.replace(/[^0-9.]/g, "");
                  }}

                  disabled={type === "View"}
                  className={`form-control ${type === "View" ? "opacity-50" : ""
                    }`}
                />
                {errors.imageProcessingLimit && (
                  <p className="text-danger">
                    {errors.imageProcessingLimit.message}
                  </p>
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
                        checked={isActive} // ✅ React controls the checked state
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

              <div className="col-12 text-end gp-16 d-flex gap-4 mt-4 justify-content-end">
                <div className="btn-box border rounded">
                  <Link to="/subscription-plans" className="btn btn-sm ">
                    Cancel
                  </Link>
                </div>

                <button
                  type="submit"
                  className="btn btn-sm btn-primary"
                  disabled={type === "View" || isLoading}
                >
                  {isLoading ? "Submitting..." : "Submit"}
                </button>
              </div>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
