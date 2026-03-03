import CustomerPlanPage from "../../pages/subscriptionPlans/CustomerPlanPage";

type Props = {
  show: boolean;
  handleClose: () => void;
};

const PopUpModal = ({ handleClose, show }: Props) => {
  return (
    <>
      <div
        className={`ar-modal-overlay ${show ? "active" : ""}`}
        role="button"
        onClick={handleClose}
      ></div>

      <div className={`voice-call-modal ${show ? "active" : ""}`}>
        <CustomerPlanPage onClose={handleClose} />
      </div>
    </>
  );
};

export default PopUpModal;
