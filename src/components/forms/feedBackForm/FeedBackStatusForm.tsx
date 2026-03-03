import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { toast } from "react-toastify";
import { feedBackStatusTypeOptions } from "../../../enums/enum";
import { feedBackStatusSchema, FeedBackStatusSchema } from "../../../schema/feedBack.schema";
import { updateFeedBackStatusAPI } from "../../../services/feedback-service";

interface FeedBackStatusProps {
    data?: any;
    type?: "Create" | "Edit" | "View";
    closeModal: () => void;
}


export default function FeedBackStatusForm({
    data,
    type = "Create",
    closeModal
}: FeedBackStatusProps) {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const methods = useForm<FeedBackStatusSchema>({
        resolver: zodResolver(feedBackStatusSchema),
        defaultValues: data ?? { name: "" },
    });

    const {
        handleSubmit,
        register,
        formState: { errors },
        control,
    } = methods;


    const onSubmit: SubmitHandler<FeedBackStatusSchema> = async (formData) => {
        setIsLoading(true);

        try {
            const result = await (type === "Edit"
                ? updateFeedBackStatusAPI(data?.feed_back_id, formData)
                : null); // Ensure `id` is correct

            toast.success(result.message || "Operation successful");
            closeModal();
            navigate("/feedback");
        } catch (error: any) {
            toast.error(error.message || "An error occurred");
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="">
            <div className="panel-body p-0">
                <FormProvider {...methods}>
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="flex flex-grow flex-col gap-6"
                    >
                        <div className="g-3">

                            <div className=" col-12">
                                <label className="form-label">
                                    Status<span className="text-danger">*</span>
                                </label>
                                <Controller
                                    control={control}
                                    name="feed_back_status"
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            options={feedBackStatusTypeOptions}
                                            isClearable={true}
                                            placeholder="Select Feedback Type"
                                            isDisabled={type === "View"}
                                            value={feedBackStatusTypeOptions.find((opt) => opt.value === field.value) || null}
                                            onChange={(selectedOption) => field.onChange(selectedOption ? selectedOption.value : "")}
                                            styles={{
                                                control: (provided) => ({
                                                    ...provided,
                                                    minHeight: "38px",
                                                    backgroundColor: "transparent",
                                                    color: "#222222",
                                                    fontSize: 14,
                                                    borderColor: "#222323",
                                                }),
                                            }}
                                        />
                                    )}
                                />
                                {errors.feed_back_status && (
                                    <p className="text-danger">{errors.feed_back_status.message}</p>
                                )}
                            </div>

                            <div className="col-12">
                                <label className="form-label">
                                    Comment<span className="text-danger">*</span>
                                </label>
                                <input
                                    {...register("comment")}
                                    disabled={type === "View"}
                                    className={`form-control ${type === "View" ? "opacity-50" : ""
                                        }`}
                                />
                                {errors.comment && (
                                    <p className="text-danger">{errors.comment.message}</p>
                                )}
                            </div>


                            <div className="col-12 d-flex gap-4 mt-4 justify-content-end align-items-center">
                                <div className="btn-box border rounded ">
                                    {/* <Link to={"/feedback"} className="btn btn-sm ">
                                        Cancel
                                    </Link> */}
                                    <button type="button"
                                        className="btn btn-sm"
                                        onClick={() => {
                                            closeModal();
                                            navigate("/feedback");
                                        }}
                                    >
                                        Cancel
                                    </button>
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
    )
};