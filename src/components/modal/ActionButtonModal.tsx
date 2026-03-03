import React from "react";

type Props = {
  item: any;
  idKey: string;
  handleEditClick: (item: any, type: string) => void;
  confirmDelete: (id: number) => void;
  hideEditFeedBack?: boolean;
  showStatusButton?: boolean;
  openStatusModal?: (item: any) => void;
  hideViewButton?: boolean;
  hideDeleteButton?: boolean;
  hideEditButton?: boolean;

};

const ActionButtonModal: React.FC<Props> = ({
  item,
  idKey,
  handleEditClick,
  confirmDelete,
  hideEditFeedBack = false,
  showStatusButton,
  openStatusModal,
  hideViewButton,
  hideDeleteButton,
  hideEditButton
}) => {

  return (
    <td>
      <div className="btn-box">
        {!hideEditFeedBack && !hideEditButton && (
          <button onClick={() => handleEditClick(item, "Edit")}>
            <i className="fa-light fa-pen"></i>
          </button>
        )}

        {showStatusButton && openStatusModal && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => openStatusModal(item)}
            title="Edit Status"
          >
            <i className="fa-light fa-pen"></i>
          </button>
        )}

        {!hideViewButton && (
          <button onClick={() => handleEditClick(item, "View")}>
            <i className="fa-light fa-eye"></i>
          </button>
        )}

        {!hideDeleteButton && (
          <button onClick={() => confirmDelete(item[idKey])}>
            <i className="fa-light fa-trash"></i>
          </button>
        )}
      </div>
    </td>
  );
};

export default ActionButtonModal;
