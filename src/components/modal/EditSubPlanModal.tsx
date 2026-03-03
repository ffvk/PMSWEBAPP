import { useEffect, useState } from "react";
import { toggleEditSubPlanModalClose } from "../../redux/features/editSubPlanModalSlice";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import SubscribtionPlan from "../SubscribtionPlan";

const EditSubPlanModal = () => {
  const dispatch = useAppDispatch();
  // const { isModalOpen, props } = useAppSelector(
  //   (state) => state.editSubPlanModal
  // );
  const { isModalOpen } = useAppSelector((state) => state.editSubPlanModal);
  const [, setFormKey] = useState(0);

  const closeModal = () => {
    dispatch(toggleEditSubPlanModalClose());
  };

  useEffect(() => {
    if (!isModalOpen) {
      setFormKey((prevKey) => prevKey + 1); // Change key to force re-render
    }
  }, [isModalOpen]);

  return (
    <>
      <div
        className={`ar-modal-overlay ${isModalOpen ? "active" : ""}`}
        role="button"
        onClick={closeModal}
      ></div>
      <div
        className={`edit-task-modal-container ar-modal ${isModalOpen ? "active" : ""
          }`}
        style={{
          height: "auto",
          width: "auto",
        }}
      >
        <div className="ar-modal-content pe-3 ps-3 mx-auto">
          <div className="d-flex justify-content-end mt-2">
            <button className="btn btn-sm btn-icon" onClick={closeModal}>
              <i className="fa-light fa-times"></i>
            </button>
          </div>
          <SubscribtionPlan onClose={closeModal} />
        </div>
      </div>
    </>
  );
};

export default EditSubPlanModal;
