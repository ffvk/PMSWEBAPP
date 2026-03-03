import { useEffect, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import { Option } from "../../types";
import { useAppSelector } from "../../redux/hooks";
import { fetchCityAPI } from "../../services/city-service";

const CityDropdown = ({
  setStatus,
  data,
  type,
  error,
  stateId,
  addpadding = false, // default false
  offBorderRadius = false,
  showIcon,
}: {
  setStatus?: (status: Option | null) => void;
  data?: any; // Replace with your data type
  type?: "Create" | "Edit" | "View";
  error?: string;
  stateId?: number;
  addpadding?: boolean;
  offBorderRadius?: boolean;
  showIcon?: boolean;
}) => {
  const [statusList, setStatusList] = useState<any[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<Option | null>(null);
  const darkMode = useAppSelector((state) => state.theme.isDark);

  useEffect(() => {
    const fetchIndustry = async () => {
      if (!stateId) return;
      try {
        const response = await fetchCityAPI(stateId);
        setStatusList(
          response.map(
            ({
              city_id,
              city_name,
            }: {
              city_id: number;
              city_name: string;
            }) => ({
              value: city_id,
              label: city_name,
            })
          )
        );
      } catch (error: any) {
        toast.error(error.message || "Error fetching statuses");
      }
    };

    fetchIndustry();
  }, [stateId]);

  useEffect(() => {
    if (data?.city_id) {
      const matchedStatus = statusList.find(
        (status: Option) => status.value === data.city_id
      );
      if (matchedStatus) {
        setSelectedStatus(matchedStatus);
        // setStatus?.(matchedStatus); // Update the parent component's state
      }
    }
  }, [type, data, statusList]);

  // useEffect(() => {
  //     if (!data?.city_id) {
  //         setSelectedStatus(null); // Clear selection if city_id is empty
  //     }
  // }, [data?.city_id]);

  return (
    <div className="">
      {/* <label className="form-label">
        City<span className="text-danger">*</span>
      </label> */}
      <Select
        options={statusList}
        className={`input-group-select ${addpadding ? "add-padding" : ""} ${
          offBorderRadius ? "c-city-border-radius" : ""
        }`}
        value={selectedStatus}
        onChange={(selectedOption: any) => {
          setSelectedStatus(selectedOption);
          setStatus?.(selectedOption); // Update the parent component's state
        }}
        placeholder="Select City"
        isDisabled={type === "View"}
        isClearable={true}
        styles={
          addpadding
            ? {} // No custom styles applied if addpadding is true
            : {
                control: (baseStyles) => ({
                  ...baseStyles,
                  backgroundColor: "transparent",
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

export default CityDropdown;
