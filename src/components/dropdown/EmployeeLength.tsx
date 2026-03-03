import { useState, useEffect } from "react";
import Select from "react-select";
import { Option } from "../../types";

const employeeLengthOptions: Option[] = [
  { value: "10", label: "10" },
  { value: "25", label: "25" },
  { value: "50", label: "50" },
  { value: "100", label: "100" },
];

type Props = {
  onPageSizeChange: (size: number) => void;
};

const EmployeeLength = ({ onPageSizeChange }: Props) => {
  const [employeeLength, setEmployeeLength] = useState<Option | null>(null);

  useEffect(() => {
    if (employeeLength) {
      onPageSizeChange(Number(employeeLength.value));
    }
  }, [employeeLength, onPageSizeChange]);

  return (
    <label htmlFor="length" id="employee_length">
      {/* Show */}
      <Select
        options={employeeLengthOptions}
        value={employeeLength}
        onChange={(selectedOption) =>
          setEmployeeLength(selectedOption as Option)
        }
        placeholder="10"
        className="ar-select"
        styles={{
          control: (baseStyles) => ({
            ...baseStyles,
            backgroundColor: "transparent",
            fontSize: 14,
          }),
        }}
      />
    </label>
  );
};

export default EmployeeLength;
