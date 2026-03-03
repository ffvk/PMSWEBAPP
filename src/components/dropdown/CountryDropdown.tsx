import { useEffect, useState } from "react";
import Select from "react-select";
import { toast } from "react-toastify";
import { Option } from "../../types";
import { useAppSelector } from "../../redux/hooks";
import { fetchCountryAPI } from "../../services/country-service";

const CountryDropdown = ({
  setStatus,
  data,
  type,
  error,
  addpadding = false,
  offBorderRadius = false,
  showIcon,
}: {
  setStatus?: (status: Option | null) => void;
  data?: any; // Replace with your data type
  type?: "Create" | "Edit" | "View";
  error?: string;
  countId?: number;
  addpadding?: boolean;
  offBorderRadius?: boolean;
  showIcon?: boolean;
}) => {
  const [statusList, setStatusList] = useState<any[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<Option | null>(null);
  const darkMode = useAppSelector((state) => state.theme.isDark);

  useEffect(() => {
    const fetchIndustry = async () => {
      try {
        const response = await fetchCountryAPI();
        setStatusList(
          response.map(
            ({
              country_id,
              country_name,
            }: {
              country_id: number;
              country_name: string;
            }) => ({
              value: country_id,
              label: country_name,
            })
          )
        );
      } catch (error: any) {
        toast.error(error.message || "Error fetching statuses");
      }
    };

    fetchIndustry();
  }, []);

  useEffect(() => {
    if (data?.country_id) {
      const matchedStatus = statusList.find(
        (status: Option) => status.value === data.country_id
      );
      if (matchedStatus) {
        setSelectedStatus(matchedStatus);
        // setStatus?.(matchedStatus); // Update the parent component's state
      }
    }
  }, [type, data, statusList]);

  // useEffect(() => {
  //     if (!data?.country_id) {
  //         setSelectedStatus(null); // Clear selection if country_id is empty
  //     }
  // }, [data?.country_id]);

  return (
    <>
      {/* <label className="form-label">
        Country<span className="text-danger">*</span>
      </label> */}
      <div className="">
        <Select
          options={statusList}
          value={selectedStatus}
          className={`input-group-select ${addpadding ? "add-padding" : ""} ${
            offBorderRadius ? "c-city-border-radius" : ""
          }`}
          onChange={(selectedOption: any) => {
            setSelectedStatus(selectedOption);
            setStatus?.(selectedOption); // Update the parent component's state
          }}
          placeholder="Select Country"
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
    </>
  );
};

export default CountryDropdown;
