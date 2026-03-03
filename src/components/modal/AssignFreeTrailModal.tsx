import UpdateShipmentStatusForm from "../forms/AssignFreeTrailForm/AssignFreeTrailForm";


type Props = {
    userId: any;
    show: boolean;
    handleClose: () => void;

};

const AssignFreeTrailModal = ({
    userId,
    handleClose,
    show,

}: Props) => {

    return (
        <>
            <div
                className={`ar-modal-overlay ${show ? "active" : ""}`}
                role="button"
                onClick={handleClose}
            ></div>

            <div className={`voice-call-modal ${show ? "active" : ""}`}>

                <UpdateShipmentStatusForm closeModal={handleClose} userId={userId} />
            </div>
        </>
    );
};

export default AssignFreeTrailModal;
