import { useEffect, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import { Option } from "../../types";
import { useAppSelector } from "../../redux/hooks";
import { fetchStateAPI } from "../../services/state-service";

const StateDropdown = ({
  setStatus,
  data,
  type,
  error,
  disable,
  countryId,
  addpadding = false, // default false
  offBorderRadius = false,
  showIcon,
}: {
  setStatus?: (status: Option | null) => void;
  data?: any; // Replace with your data type
  type?: "Create" | "Edit" | "View";
  error?: string;
  disable?: true;
  countryId?: number;
  addpadding?: boolean;
  offBorderRadius?: boolean;
  showIcon?: boolean;
}) => {
  const [statusList, setStatusList] = useState<any[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<Option | null>(null);
  const darkMode = useAppSelector((state) => state.theme.isDark);

  useEffect(() => {
    const fetchStatuses = async () => {
      if (!countryId) return;
      try {
        const response = await fetchStateAPI(countryId);
        setStatusList(
          response.map(
            ({
              state_id,
              state_name,
            }: {
              state_id: number;
              state_name: string;
            }) => ({
              value: state_id,
              label: state_name,
            })
          )
        );
      } catch (error: any) {
        toast.error(error.message || "Error fetching statuses");
      }
    };

    fetchStatuses();
  }, [countryId]);

  useEffect(() => {
    if (data?.state_id) {
      const matchedStatus = statusList.find(
        (status: Option) => status.value === data.state_id
      );
      if (matchedStatus) {
        setSelectedStatus(matchedStatus);
        // setStatus?.(matchedStatus);
      }
    }
  }, [type, data, statusList]);

  return (
    <div>
      <Select
        options={statusList}
        className={`input-group-select ${addpadding ? "add-padding" : ""} ${
          offBorderRadius ? "state-border-radius" : ""
        }`}
        value={selectedStatus}
        onChange={(selectedOption: any) => {
          setSelectedStatus(selectedOption);
          setStatus?.(selectedOption); // Update the parent component's state
        }}
        placeholder="Select States"
        isDisabled={type === "View" || disable}
        isClearable={true}
        styles={
          addpadding
            ? {} // No custom styles applied if addpadding is true
            : {
                control: (baseStyles) => ({
                  ...baseStyles,
                  color: darkMode ? "#c4c4c4" : "#222222",
                  fontSize: 14,
                  borderColor: darkMode
                    ? "rgba(255, 255, 255, 0.12)"
                    : "#222323",
                  boxShadow: "none",
                }),
              }
        }
      />
      {!showIcon && error && <p className="text-danger">{error}</p>}
    </div>
  );
};

export default StateDropdown;
