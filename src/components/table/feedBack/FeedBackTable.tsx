import { useAtom } from "jotai";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { feedBackLabels, feedBackStatusLabels, FeedBackType, StatusTpye } from "../../../enums/enum";
import { meAtom } from "../../../redux/jotaiStore/planLimitAtom";
import { deleteFeedBackAPI } from "../../../services/feedback-service";
import { FeedBackDataType } from "../../../types";
import ActionButtonModal from "../../modal/ActionButtonModal";
import DeleteConfirmationModal from "../../modal/DeleteConfirmationModal";
import UpdateFeedBackStatusModal from "../../modal/UpdateFeedBackStatusModal";

type Props = {
    tableData: FeedBackDataType[];
    refresh: (parent?: any) => void;
    isLoading?: boolean;
};

const FeedBackTable = ({ tableData, refresh, isLoading }: Props) => {

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedFeedBackId, setSelectedFeedBackId] = useState<number | null>(null);

    const [me] = useAtom(meAtom);
    const roleId = me?.role_id;

    const handleEditClick = (item: any, type: any) => {
        navigate("/edit-feedback", {
            state: {
                data: item,
                type: type,
            },
        });
    };

    const confirmDelete = (id: any) => {
        setSelectedFeedBackId(id);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!selectedFeedBackId) return;
        setLoading(true);

        try {
            const result = await deleteFeedBackAPI(selectedFeedBackId);
            refresh();
            setLoading(false);

            setShowDeleteModal(false);

            toast.success(result.message || "Delete successful");
        } catch (error: any) {
            toast.error(error.message || "Error deleting item:");
        }
    };

    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [selectedFeedBackItem, setSelectedFeedBackItem] = useState<FeedBackDataType | null>(null);

    const openStatusModal = (item: FeedBackDataType) => {
        setSelectedFeedBackItem(item);
        setShowUpdateModal(true);
    };

    const getFeedbackStatusClass = (status: StatusTpye) => {
        switch (status) {
            case StatusTpye.NEW:
                return "badge bg-success text-white";
            case StatusTpye.INPROGRESS:
                return "badge bg-warning text-dark";
            case StatusTpye.CLOSED:
                return "badge bg-danger text-white";
            default:
                return "badge bg-secondary text-white";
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
                        <th>Feedback Type</th>
                        <th>Feedback</th>
                        <th>Comments</th>
                        <th className="text-start">Feedback Status</th>
                        <th>Created Date</th>
                        {roleId !== 3 && (
                            <>
                                <th>Created By</th>
                                <th>Resolved By</th>
                                <th>Action</th>
                            </>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {isLoading || loading ? (
                        <tr>
                            <td colSpan={12} className="text-center">
                                <span className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </span>
                            </td>
                        </tr>
                    ) : tableData?.length > 0 ? (
                        tableData.map((item, index) => {
                            const utcDate = new Date(item.created_at + "Z");

                            const datePart = utcDate.toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "long",
                                year: "numeric",
                                timeZone: "Asia/Kolkata",
                            });

                            const timePart = utcDate.toLocaleTimeString("en-GB", {
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                                hour12: true,
                                timeZone: "Asia/Kolkata",
                            });

                            const finalOutput = `${datePart} at ${timePart}`;

                            return (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>

                                    <td>{feedBackLabels[item.feed_back_type as FeedBackType]}</td>

                                    <td><span
                                        className="d-inline-block text-truncate"
                                        style={{ maxWidth: "200px" }}
                                        title={item.message}
                                    >{item.message}</span></td>

                                    <td>
                                        <span
                                            className="d-inline-block text-truncate"
                                            style={{ maxWidth: "200px" }}
                                            title={item.comment}
                                        >{item.comment || "-"} </span>
                                    </td>

                                    <td className="text-start">
                                        <span className={getFeedbackStatusClass(item.feed_back_status as StatusTpye)}>
                                            {feedBackStatusLabels[item.feed_back_status as StatusTpye]}
                                        </span>
                                    </td>

                                    <td>{finalOutput}</td>

                                    {roleId !== 3 && (
                                        <>
                                            {/* <td>{item.created_by_name}</td>
                                        <td>{item.resolved_by_name}</td> */}
                                            <td className="text-center">{!item.created_by_name || item.created_by_name.trim().toLowerCase() === 'unknown' ? '-' : item.created_by_name}</td>
                                            <td className="text-center">{!item.resolved_by_name || item.resolved_by_name.trim().toLowerCase() === 'unknown' ? '-' : item.resolved_by_name}</td>

                                            <ActionButtonModal
                                                item={item}
                                                idKey="feed_back_id"
                                                handleEditClick={handleEditClick}
                                                confirmDelete={confirmDelete}
                                                hideEditFeedBack={true}
                                                showStatusButton={true}
                                                openStatusModal={openStatusModal}
                                            />
                                        </>
                                    )}

                                </tr>
                            )
                        })
                    ) : (
                        <tr>
                            <td colSpan={12} className="text-center py-4">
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

            {showUpdateModal && selectedFeedBackItem && (
                <UpdateFeedBackStatusModal
                    show={showUpdateModal}
                    onClose={() => setShowUpdateModal(false)}
                    item={selectedFeedBackItem}
                    refreshList={refresh}
                />
            )}
        </div>
    );

}

export default FeedBackTable;