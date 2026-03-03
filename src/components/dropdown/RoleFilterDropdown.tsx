import { useEffect, useState } from "react";
import { useAppSelector } from "../../redux/hooks";
import { Option } from "../../types";
import Select from "react-select";
import { fetchRoleAPI } from "../../services/role-service";


type RolesFilterProps = {
    onRoleChange: (role_id: string | null) => void;
    resetTrigger: boolean;
};

const RolesFilterDropdown = ({ onRoleChange, resetTrigger }: RolesFilterProps) => {
    const [status, setStatus] = useState<Option | null>(null);
    const darkMode = useAppSelector((state) => state.theme.isDark);
    const [roleList, setRoleList] = useState<Option[]>([]);

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const response = await fetchRoleAPI();
                const mappedRoles = response.roles.map((role: any) => ({
                    label: role.role_name,
                    value: role.role_id,
                }));
                setRoleList(mappedRoles);
            } catch (error) {
                console.error(error);
            }
        };

        fetchRoles();
    }, []);

    const handleRoleChange = (selectedOption: Option | null) => {
        setStatus(selectedOption);
        onRoleChange(selectedOption ? selectedOption.value : null); // Pass roleId or null
    };

    useEffect(() => {
        setStatus(null);
        onRoleChange(null);
    }, [resetTrigger]);

    return (
        <Select
            options={roleList}
            value={status}
            className="ar-select "
            onChange={handleRoleChange}
            placeholder="Select Role"
            isClearable={true}
            styles={{
                control: (baseStyles) => ({
                    ...baseStyles,
                    backgroundColor: "transparent",
                    color: darkMode ? "#c4c4c4" : "#222222",
                    fontSize: 14,
                    borderColor: darkMode ? "rgba(255, 255, 255, 0.12)" : "#222323",
                }),
                placeholder: (baseStyles) => ({
                    ...baseStyles,
                    color: darkMode ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.5)",
                    fontSize: 14,
                }),
            }}
        />
    );
};

export default RolesFilterDropdown;