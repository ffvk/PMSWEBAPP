import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  PermissionSchema,
  permissionSchema,
} from "../../../schema/menuPermission.schema";
import {
  createMenuPrivilegeAPI,
  updateMenuPrivilegeAPI,
} from "../../../services/menuPrivilege-service";
import { toast } from "react-toastify";
import RoleDropdown from "../../dropdown/RoleDropdown";
import MenuForm from "../menuPrivilege-form/menuForm";

interface OrderProps {
  data?: any;
  type?: "Create" | "Edit" | "View";
}

export default function PermissionForm({ data, type = "Create" }: OrderProps) {
  const navigate = useNavigate();
  const methods = useForm<any>({
    resolver: zodResolver(permissionSchema),
    defaultValues: data,
  });

  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<PermissionSchema> = async (formData) => {
    try {
      if (type === "Create") {
        // Call both APIs in parallel
        await Promise.all([
          // createRolePermissionAPI({
          //     role_ids: [formData.role_id],
          //     permission_ids: formData.permission_ids,
          //     is_active: formData.is_active,
          // }),
          createMenuPrivilegeAPI({
            role_ids: [formData.role_id],
            menu_ids: formData.menu_ids,
            is_active: formData.is_active,
          }),
        ]);
      } else {
        // Call update APIs
        await Promise.all([
          // updateRolePermissionAPI(data?.role_id, {
          //     role_ids: [formData.role_id],
          //     permission_ids: formData.permission_ids,
          //     is_active: formData.is_active,
          // }),
          updateMenuPrivilegeAPI(data?.role_id, {
            role_ids: [formData.role_id],
            menu_ids: formData.menu_ids,
            is_active: formData.is_active,
          }),
        ]);
      }
      toast.success("Operation successful");
      navigate("/permissions");
    } catch (error: any) {
      toast.error(error.message || "An error occurred");
    }
  };

  return (
    <div className="panel">
      <div className="panel-body product-title-input">
        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6 p-6"
          >
            <div className="p-4 col-6 ">
              <RoleDropdown
                setStatus={(e: any) =>
                  setValue("role_id", e.value ?? undefined, {
                    shouldValidate: true,
                  })
                }
                data={data}
                type={type}
                {...(type === "Edit" && { disable: true })}
                error={
                  errors?.role_id ? String(errors.role_id.message) : undefined
                }
              />
            </div>

            {/* <PermissionForm data={data} /> */}
            <MenuForm data={data} />
            <div className="d-flex  justify-content-end  gap-4">
              <button
                type="button"
                onClick={() => navigate("/permissions")}
                className="btn btn-sm border"
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-sm btn-primary">
                {type === "Create" ? "Create Permission" : "Update  Permission"}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
