import React from "react";
import { toast } from "react-toastify";
import { deleteSubscriptionPlanAPI } from "../../../services/subscriptionPlan-service";
import DeleteConfirmationModal from "../../modal/DeleteConfirmationModal";
import { SubscriptionPlanDataType } from "../../../types";
import { useNavigate } from "react-router-dom";

type Props = {
  tableData: SubscriptionPlanDataType[];
  refresh: (parent?: any) => void;
  isLoading?: boolean;
};

const SubscriptionPlanCard = ({ tableData, refresh, isLoading }: Props) => {

  const navigate = useNavigate();
  const [loading, setLoading] = React.useState(false);
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [selectedSubscriptionPlanId, setSelectedSubscriptionPlanId] =
    React.useState(null);
  const currencySymbol = import.meta.env.VITE_CURRENCY_SYMBOL || "$";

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
      const result = await deleteSubscriptionPlanAPI(
        selectedSubscriptionPlanId
      );
      refresh();
      setLoading(false);
      setShowDeleteModal(false);
      toast.success(result.message || "Delete successful");
    } catch (error: any) {
      toast.error(error.message || "Error deleting item");
    }
  };

  if (isLoading || loading) {
    // return <div className="loading-spinner">Loading...</div>;
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
        <span className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </span>
      </div>
    )
  }

  return (
    <div className="container ">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 ">
        {Array.isArray(tableData) && tableData.length > 0 ? (
          tableData?.map((item, index) => (
            <div className=" mb-4  " key={index}>
              <div className="card shadow-sm rounded p-3 border h-100">
                <div className="card-body text-center">
                  <h5 className="fw-bold">{item.subscription_plan_name}</h5>
                  <p
                    className="text-muted d-inline-block text-truncate"
                    style={{ maxWidth: "150px" }}
                    title={item.description}>{item.description}</p>

                  <p className="fw-bold">
                    Price: {currencySymbol} {item.price}/
                    {subscriptionPlanTypeLabels[item.billing_cycle ?? ""] ||
                      "Unknown"}
                  </p>

                  <p>
                    <strong>Currency:</strong> {item.currency}
                  </p>

                  <p>
                    <strong>Image Processing Limit:</strong>{" "}
                    {item.imageProcessingLimit || "-"}
                  </p>

                  <div className="row mt-3">
                    <div className="col-6">
                      <button
                        className="btn btn-outline-danger btn-sm w-100"
                        onClick={() => confirmDelete(item.subscription_plan_id)}
                      >
                        Delete
                      </button>
                    </div>
                    <div className="col-6">
                      <button
                        className="btn btn-outline-primary btn-sm w-100"
                        onClick={() => handleEditClick(item, "Edit")}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center w-100 py-5 text-muted">No data available</div>
        )}
      </div>

      <DeleteConfirmationModal
        show={showDeleteModal}
        handleClose={() => setShowDeleteModal(false)}
        handleDelete={handleDelete}
        loading={loading}
      />
    </div>
  );
};

export default SubscriptionPlanCard;
