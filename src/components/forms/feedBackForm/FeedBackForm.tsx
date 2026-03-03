import { useState } from "react";
import { Controller, FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { feedBackSchema, FeedBackSchema } from "../../../schema/feedBack.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { createFeedBackAPI, updateFeedBackAPI } from "../../../services/feedback-service";
import { toast } from "react-toastify";
import { feedBackStatusTypeOptions, feedBackTypeOptions, StatusTpye } from "../../../enums/enum";
import Select from "react-select";
import { useAtom } from "jotai";
import { meAtom } from "../../../redux/jotaiStore/planLimitAtom";

interface CreateFeedBackProps {
    data?: any;
    type?: "Create" | "Edit" | "View";
    link?: any;
}

export default function FeedBackForm({
    data,
    type = "Create",
    link,
}: CreateFeedBackProps) {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const [me] = useAtom(meAtom);
    const RoleId = me?.role_id;



    const methods = useForm<FeedBackSchema>({
        resolver: zodResolver(feedBackSchema),
        defaultValues: data ?? {
            name: data?.name || `${me?.first_name ?? ""} ${me?.last_name ?? ""}`.trim() || "",
            email: data?.email || me?.email || "",
            feed_back_type: data?.feed_back_type || "",
            feed_back_status: data?.feed_back_status || StatusTpye.NEW,
            message: data?.message || "",
        },
    });

    const {
        handleSubmit,
        register,
        formState: { errors },
        control,
    } = methods;


    const onSubmit: SubmitHandler<FeedBackSchema> = async (formData) => {
        setIsLoading(true);

        try {
            const result = await (type === "Create"
                ? createFeedBackAPI(formData)
                : updateFeedBackAPI(data?.feed_back_id, formData)); // Ensure `id` is correct

            toast.success(result.message || "Operation successful");
            navigate(link || "/feedback");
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
                                    Name<span className="text-danger">*</span>
                                </label>
                                <input
                                    {...register("name")}
                                    disabled

                                    className={`form-control ${type !== "Create" ? "opacity-50" : ""
                                        }`}
                                />
                                {errors.name && (
                                    <p className="text-danger">{errors.name.message}</p>
                                )}
                            </div>

                            <div className="col-xxl-3 col-lg-4 col-sm-6">
                                <label className="form-label">
                                    Email<span className="text-danger">*</span>
                                </label>
                                <input
                                    {...register("email")}
                                    disabled
                                    className={`form-control ${type !== "Create" ? "opacity-50" : ""
                                        }`}
                                />
                                {errors.email && (
                                    <p className="text-danger">{errors.email.message}</p>
                                )}
                            </div>

                            <div className="col-xxl-3 col-lg-4 col-sm-6">
                                <label className="form-label">
                                    Feedback Type<span className="text-danger">*</span>
                                </label>
                                <Controller
                                    control={control}
                                    name="feed_back_type"
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            options={feedBackTypeOptions}
                                            isClearable={true}
                                            placeholder="Select Feedback Type"
                                            isDisabled={type !== "Create"}
                                            value={feedBackTypeOptions.find((opt) => opt.value === field.value) || null}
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
                                {errors.feed_back_type && (
                                    <p className="text-danger">{errors.feed_back_type.message}</p>
                                )}
                            </div>

                            {RoleId !== 3 && (
                                <>
                                    <div className="col-xxl-3 col-lg-4 col-sm-6">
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
                                </>
                            )}

                            <div className="col-12">
                                <label className="form-label">
                                    Message<span className="text-danger">*</span>
                                </label>
                                <textarea
                                    {...register("message")}
                                    disabled={type !== "Create"}
                                    className={`form-control ${type !== "Create" ? "opacity-50" : ""}`}
                                    rows={4}
                                    maxLength={1500}
                                    style={{
                                        minHeight: "38px",
                                        resize: "vertical",
                                    }}

                                />
                                {errors.message && (
                                    <p className="text-danger">{errors.message.message}</p>
                                )}
                            </div>

                            <div className="col-12 d-flex gap-4 mt-4 justify-content-end align-items-center">
                                <div className="btn-box border rounded ">
                                    <Link to={link || "/feedback"} className="btn btn-sm ">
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
    )
}