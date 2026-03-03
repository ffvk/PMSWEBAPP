import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { deleteUserAPI } from "../../../services/user-service";
import ActionButtonModal from "../../modal/ActionButtonModal";
import DeleteConfirmationModal from "../../modal/DeleteConfirmationModal";

type Props = {
  tableData: any;
  refresh: (parent?: any) => void;
  isLoading?: boolean;
};

const UserTable = ({ tableData, isLoading, refresh }: Props) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  // const [showAssignFreeTrail, setAssignFreeTrail] = useState(false);

  const handleEditClick = (item: any, type: any) => {
    navigate("/edit-user", {
      state: {
        data: item,
        type: type,
      },
    });
  };

  const confirmDelete = (id: any) => {
    setSelectedUserId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!selectedUserId) return;
    setLoading(true);
    try {
      const result = await deleteUserAPI(selectedUserId);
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
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Status</th>
            <th>Subcription Plan name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {isLoading || loading ? (
            <tr>
              <td colSpan={9} className="text-center py-4">
                <span className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </span>
              </td>
            </tr>
          ) : tableData?.length > 0 ? (
            tableData.map((item: any, index: any) => (
              <tr key={item.user_id ?? index}>
                {/* <td>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" />
                  </div>
                </td> */}
                <td>{index + 1}</td>

                <td>
                  <span
                    className="d-inline-block text-truncate"
                    style={{ maxWidth: "150px", overflow: "hidden", whiteSpace: "nowrap" }}
                    title={`${item.first_name ?? ""} ${item.last_name ?? ""}`}
                  >
                    {item.first_name || item.last_name
                      ? `${item.first_name ?? ""} ${item.last_name ?? ""}`.trim()
                      : "-"}
                  </span></td>

                <td>
                  <span
                    className="d-inline-block text-truncate"
                    style={{ maxWidth: "200px" }}
                    title={item.email}
                  >
                    {item.email ? item.email : "-"}
                  </span></td>
                <td>{item.phone_number && item.phone_number > 0 ? item.phone_number : "-"}</td>
                <td>{item.role_name ? item.role_name : "-"}</td>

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

                <td className="text-center">{item.subscription_plan_name ? item.subscription_plan_name : "-"}</td>

                <ActionButtonModal
                  item={item}
                  idKey="user_id"
                  handleEditClick={handleEditClick}
                  confirmDelete={confirmDelete}
                  hideDeleteButton={item.role_id === 1}
                />
              </tr>
            )
            )
          ) : (
            <tr>
              <td colSpan={9} className="text-center py-4">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <DeleteConfirmationModal
        show={showDeleteModal}
        handleClose={() => setShowDeleteModal(false)}
        handleDelete={handleDelete}
        loading={loading}
      />

      {/* <AssignFreeTrailModal
        show={showAssignFreeTrail}
        handleClose={() => setAssignFreeTrail(false)}
        userId={selectedUserId}
      /> */}

    </div>
  );
};
export default UserTable;
