import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import { deleteSubscriptionPlanAPI } from "../../../services/subscriptionPlan-service";
import ActionButtonModal from "../../modal/ActionButtonModal";
import DeleteConfirmationModal from "../../modal/DeleteConfirmationModal";
import { SubscriptionPlanDataType } from "../../../types";

type Props = {
    tableData: SubscriptionPlanDataType[];
    refresh: (parent?: any) => void;
    isLoading?: boolean;
};

const SubscriptionPlanTable = ({ tableData, refresh, isLoading }: Props) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedSubscriptionPlanId, setSelectedSubscriptionPlanId] = useState<number | null>(
        null
    );

    const subscriptionPlanTypeLabels: { [key: string]: string } = {
        MONTHLY: "Monthly",
        YEARLY: "Yearly",
        WEEKLY: "Weekly",
        DAILY: "Daily",
    };

    const handleEditClick = (item: any, type: any) => {
        navigate("/edit-subscription-plan", {
            state: {
                data: item,
                type: type,
            },
        });
    };

    const confirmDelete = (id: any) => {
        setSelectedSubscriptionPlanId(id);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!selectedSubscriptionPlanId) return;
        setLoading(true);
        try {
            const result = await deleteSubscriptionPlanAPI(selectedSubscriptionPlanId);
            refresh();
            setLoading(false);
            setShowDeleteModal(false);

            toast.success(result.message || "Delete successful");
        } catch (error: any) {
            toast.error(error.message || "Error deleting item:");
        }
    };


    return (
        <div>
            <table
                className="table table-dashed table-hover digi-dataTable all-product-table"
                id="allProductTable"
            >
                <thead>
                    <tr>
                        <th>#</th>
                        <th>SubscriptionPlan Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Currency</th>
                        {/* <th>Trial Period Days</th> */}
                        <th>Image Processing Limit</th>
                        <th>Billing Cycle Periods</th>
                        <th>Status</th>

                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {isLoading || loading ? (
                        <tr>
                            <td colSpan={5} className="text-center">
                                <span className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </span>
                            </td>
                        </tr>
                    ) : (
                        tableData.map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{item.subscription_plan_name}</td>
                                <td>{item.description}</td>
                                <td>{item.price}</td>
                                <td>{item.currency}</td>
                                {/* <td>{item.trial_period_days}</td> */}
                                <td>{item.imageProcessingLimit}</td>
                                <td>
                                    {subscriptionPlanTypeLabels[item.billing_cycle ?? ""] || "Unknown"}
                                </td>

                                <td>
                                    <span
                                        className={`d-inline-block rounded-circle ${item.is_active ? "bg-success" : "bg-danger"
                                            }`}
                                        style={{ width: "15px", height: "15px" }}
                                    ></span>
                                    <span className="ms-2">
                                        {item.is_active ? "Active" : "Inactive"}
                                    </span>
                                </td>

                                <ActionButtonModal
                                    item={item}
                                    idKey="subscription_plan_id"
                                    handleEditClick={handleEditClick}
                                    confirmDelete={confirmDelete}
                                />


                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <DeleteConfirmationModal
                show={showDeleteModal}
                handleClose={() => setShowDeleteModal(false)}
                handleDelete={handleDelete}
                loading={loading}
            />
        </div>
    );
};

export default SubscriptionPlanTable;
