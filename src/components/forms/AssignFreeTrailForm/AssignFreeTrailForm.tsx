import { useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { assignFreetrailSchema, AssignFreeTrailSchema } from "../../../schema/user.schema";
import { assignFreeTrailAPI } from "../../../services/user-service";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod";

interface ShipmentStatusProps {
    data?: any;
    type?: "Create" | "Edit" | "View";
    closeModal: () => void;
    userId: any;

}

export default function UpdateShipmentStatusForm({
    type = "Edit",
    closeModal,
    userId,

}: ShipmentStatusProps) {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const methods = useForm<AssignFreeTrailSchema>({
        resolver: zodResolver(assignFreetrailSchema),
    });

    const {
        handleSubmit,
        register,
        formState: { errors },

    } = methods;

    const onSubmit: SubmitHandler<AssignFreeTrailSchema> = async (
        formData
    ) => {
        setIsLoading(true);

        try {

            const result = await assignFreeTrailAPI(formData, Number(userId));

            toast.success(result.message || "Create successful");
            navigate("/users");
            closeModal();
        } catch (error: any) {
            toast.error(error.message || "An error occurred"); //backend error message
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="panel shadow-none">
            <div className="panel-body">
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-grow">
                        <div className="row g-3 ">


                            <div className="">
                                <label className="form-label">
                                    Trial Period Days<span className="text-danger">*</span>
                                </label>
                                <input
                                    type="number"
                                    {...register("trial_period_days", { valueAsNumber: true, })}
                                    disabled={type === "View"}
                                    className={`form-control ${type === "View" ? "opacity-50" : ""
                                        }`}
                                />
                                {errors.trial_period_days && (
                                    <p className="text-danger">{errors.trial_period_days.message}</p>
                                )}
                            </div>



                            <div className="d-flex gap-2 justify-content-end">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="btn btn-sm d-flex border "
                                >
                                    Cancel
                                </button>


                                <button
                                    type="submit"
                                    className="btn btn-sm d-flex btn-primary "
                                    disabled={isLoading}
                                >
                                    Submit
                                </button>

                            </div>
                        </div>
                    </form>
                </FormProvider>
            </div>
        </div>
    );
}