import {
  FormProvider,
  SubmitHandler,
  useForm,
  useWatch,
} from "react-hook-form";
import { toast } from "react-toastify";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { createRoleAPI, updateRoleAPI } from "../../../services/role-service";
import { roleSchema, RoleSchema } from "../../../schema/role.schema";

interface CreateRoleProps {
  data?: any;
  type?: "Create" | "Edit" | "View";
  link?: any;
}

export default function RoleForm({
  data,
  type = "Create",
  link,
}: CreateRoleProps) {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const methods = useForm<RoleSchema>({
    resolver: zodResolver(roleSchema),
    defaultValues: data ?? { name: "" },
  });
  console.log(data, type, link);

  const {
    handleSubmit,
    register,
    formState: { errors },
    control,
    setValue,
  } = methods;

  const isActive = useWatch({ control, name: "is_active" });

  const onSubmit: SubmitHandler<RoleSchema> = async (formData) => {
    setIsLoading(true);

    console.log("formData", formData);

    try {
      const result = await (type === "Create"
        ? createRoleAPI(formData)
        : updateRoleAPI(data?.role_id, formData)); // Ensure `id` is correct

      toast.success(result.message || "Operation successful");
      navigate(link);
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (

    <div
      className="modal d-block d-flex justify-content-center align-items-center ps-5"
      style={{ minHeight: "100vh" }}
    >
      <div className="modal-dialog modal-dialog-centered" style={{ maxWidth: "400px" }}>
        <div className="modal-content border-0 shadow-sm rounded">
          <div className="modal-header border-0 flex-column align-items-start gap-2">
            <h5 className="modal-title fw-bold">Add Role</h5>
            <hr style={{ width: "100%", margin: "0.5rem 0" }} />
          </div>
          <div className="modal-body">
            <FormProvider {...methods}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="d-flex flex-column gap-3 p-3"
              >
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label">
                      Role Name<span className="text-danger">*</span>
                    </label>
                    <input
                      {...register("role_name")}
                      disabled={type === "View"}
                      className={`form-control ${type === "View" ? "opacity-50" : ""}`}
                    />
                    {errors.role_name && (
                      <p className="text-danger">{errors.role_name.message}</p>
                    )}
                  </div>

                  {type !== "Create" && (
                    <div className="col-12">
                      <label className="form-label">Status</label>
                      <div className="d-flex align-items-center mt-2">
                        <div className="form-check form-switch me-2">
                          <input
                            type="checkbox"
                            {...register("is_active")}
                            disabled={type === "View"}
                            checked={isActive}
                            onChange={(e) => setValue("is_active", e.target.checked)}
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
                      <Link to={link} className="btn btn-sm ">
                        Cancel
                      </Link>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-sm btn-primary"
                      disabled={type === "View"}
                    >
                      {isLoading ? "Submitting..." : "Submit"}
                    </button>
                  </div>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </div>
    </div>

    // <div className="panel">
    //   <div className="panel-body w-50">
    //     <FormProvider {...methods}>
    //       <form
    //         onSubmit={handleSubmit(onSubmit)}
    //         className="flex flex-grow flex-col gap-6 p-6"
    //       >
    //         <div className="row g-3">
    //           <div className="col-xxl-3 col-lg-4 col-sm-6">
    //             <label className="form-label">
    //               Name<span className="text-danger">*</span>
    //             </label>
    //             <input
    //               {...register("role_name")}
    //               disabled={type === "View"}
    //               className={`form-control ${type === "View" ? "opacity-50" : ""
    //                 }`}
    //             />
    //             {errors.role_name && (
    //               <p className="text-danger">{errors.role_name.message}</p>
    //             )}
    //           </div>

    //           {type !== "Create" && (
    //             <div className="col-xxl-3 col-lg-4 col-sm-6">
    //               <label className="form-label">Status</label>
    //               <div
    //                 className="d-flex align-items-center"
    //                 style={{ marginTop: "16px" }}
    //               >
    //                 <div className="form-check form-switch me-2">
    //                   <input
    //                     type="checkbox"
    //                     {...register("is_active")}
    //                     disabled={type === "View"}
    //                     checked={isActive}
    //                     onChange={(e) =>
    //                       setValue("is_active", e.target.checked)
    //                     }
    //                     className="form-check-input"
    //                   />
    //                 </div>
    //                 <span className={isActive ? "text-success" : "text-danger"}>
    //                   {isActive ? "Active" : "Inactive"}
    //                 </span>
    //               </div>
    //             </div>
    //           )}

    //           <div className="col-12 d-flex gap-4 mt-4 justify-content-end align-items-center">
    //             <div className="btn-box border rounded ">
    //               <Link to={link} className="btn btn-sm ">
    //                 Cancel
    //               </Link>
    //             </div>

    //             <button
    //               type="submit"
    //               className="btn btn-sm btn-primary"
    //               disabled={type === "View"}
    //             >
    //               {isLoading ? "Submitting..." : "Submit"}
    //             </button>
    //           </div>
    //         </div>
    //       </form>
    //     </FormProvider>
    //   </div>
    // </div>
  );
}
