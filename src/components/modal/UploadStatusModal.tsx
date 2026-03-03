import React from "react";

type Props = {
  show: boolean;
  onClose: () => void;
  fileStatusList: any;
};

const UploadStatusModal: React.FC<Props> = ({
  show,
  onClose,
  // fileStatusList,
}) => {
  // const handleOkClick = () => {
  //   onClose();
  // };

  return (
    <>
      <div
        className={`ar-modal-overlay ${show ? "active" : ""}`}
        role="button"
        onClick={onClose}
      ></div>
      <div
        className={`edit-task-modal-container ar-modal ${show ? "active" : ""}`}
        style={{
          maxWidth: "30vw",
          height: "auto",
          maxHeight: "80vh",
        }}
      >
        <div className="ar-modal-content pe-3 ps-3 mx-auto">
          <div className="d-flex justify-content-end mt-2">
            <button className="btn btn-sm btn-icon" onClick={onClose}>
              <i className="fa-light fa-times"></i>
            </button>
          </div>


          <div className="modal-body text-center">

            <div className="d-flex justify-content-center mb-3">
              <span
                className="border border-3 rounded-circle d-flex align-items-center justify-content-center border-warning text-warning"
                style={{ width: "60px", height: "60px", }}
              >
                <i className="fas fa-exclamation fa-3x ps-1"></i>
              </span>
            </div>
            <h2 className="modal-title text-black fs-5" >
              Processing Large File Upload!
            </h2>
            <p className="mt-3" style={{ color: "#6c757d" }}>
              The file size is large and may result in a longer upload time. Uploading will proceed in the background!!
            </p>
          </div>

          <div className="d-flex justify-content-center my-3">
            <button
              type="button"
              className="btn btn-primary btn-sm px-4 rounded-pill shadow-sm"
              onClick={onClose}
              aria-label="Close and confirm"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UploadStatusModal;
