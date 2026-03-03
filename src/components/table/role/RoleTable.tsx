import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteRoleAPI } from "../../../services/role-service";
import { toast } from "react-toastify";
import DeleteConfirmationModal from "../../modal/DeleteConfirmationModal";
import ActionButtonModal from "../../modal/ActionButtonModal";
import { RoleDataType } from "../../../types";

type Props = {
    tableData: RoleDataType[];
    refresh: (parent?: any) => void;
    isLoading?: boolean;
};

const RoleTable = ({ tableData, refresh, isLoading }: Props) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);

    const handleEditClick = (item: any, type: any) => {
        navigate("/edit-role", {
            state: {
                data: item,
                type: type,
            },
        });
    };

    const confirmDelete = (id: any) => {
        setSelectedRoleId(id);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!selectedRoleId) return;
        setLoading(true);

        try {
            const result = await deleteRoleAPI(selectedRoleId);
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
                    ) : tableData?.length > 0 ? (
                        tableData.map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{item.role_name}</td>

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
                                    idKey="role_id"
                                    handleEditClick={handleEditClick}
                                    confirmDelete={confirmDelete}
                                    hideViewButton
                                    hideDeleteButton={item.role_id === 1}
                                    hideEditButton={item.role_id === 1}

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
        </div>
    );
};

export default RoleTable;
