import { FeedBackDataType } from "../../types";
import FeedBackStatusForm from "../forms/feedBackForm/FeedBackStatusForm";

type Props = {
    show: boolean;
    onClose: () => void;
    item: FeedBackDataType;
    refreshList: () => void;
};

export default function UpdateFeedBackStatusModal({ onClose, item, refreshList }: Props) {
    return (
        <>
            <div
                className="ar-modal-overlay active"
                role="button"
                // onClick={() => onClose()}
                onClick={() => {
                    onClose();
                    refreshList(); // ✅ Refresh after cancel
                }}
            ></div>

            <div
                className="voice-call-modal active mx-auto p-3"
                style={{ maxWidth: "390px", }}
            >
                <div className="">
                    <div className="d-flex justify-content-between">
                        <h6 className="modal-title">Update Feedback Status</h6>
                        <button
                            className="btn btn-sm btn-icon "
                            onClick={onClose}
                        >
                            <i className="fa-light fa-times "></i>
                        </button>
                    </div>
                    <div className="modal-body">
                        <FeedBackStatusForm
                            data={item}
                            type="Edit"
                            // closeModal={onClose}
                            closeModal={() => {
                                onClose();
                                refreshList(); // ✅ Refresh after submit
                            }}
                        />
                    </div>
                </div>
            </div >
        </>
    );
};
