import { useEffect, useState } from "react";
import Select from "react-select";
import { useAppSelector } from "../../redux/hooks";
import { fetchAllUserNameAPI } from "../../services/user-service";
import { Option } from "../../types";


type UserFilterDropdownProps = {
    onUserFilterDropdownChange: (user_id: string | null) => void;
    resetTrigger: boolean;

};

const UserFilterDropdown = ({ onUserFilterDropdownChange, resetTrigger }: UserFilterDropdownProps) => {
    const [status, setStatus] = useState<Option | null>(null);
    const darkMode = useAppSelector((state) => state.theme.isDark);
    const [userList, setUserList] = useState<Option[]>([]);

    useEffect(() => {
        const fetchUserFilterDropdowns = async () => {
            try {
                const response = await fetchAllUserNameAPI();
                console.log("Fetched Users Response:", response);
                const mappedUserFilterDropdowns = response?.filter((user: any) => {
                    const name = user?.user_name?.trim();
                    return (
                        name &&
                        name.toLowerCase() !== "none none" &&
                        name !== ""
                    );
                })
                    .map((user: any) => ({
                        // label: `${user.user_name} ${user.last_name}`,
                        label: user.user_name,
                        value: user.user_id,
                    }));
                console.log("Mapped Users:", mappedUserFilterDropdowns);
                setUserList(mappedUserFilterDropdowns);

            } catch (error) {
                console.error(error);
            }
        };

        fetchUserFilterDropdowns();
    }, []);

    const handleUserFilterDropdownChange = (selectedOption: Option | null) => {
        setStatus(selectedOption);
        onUserFilterDropdownChange(selectedOption ? selectedOption.value : null); // Pass userId or null
    };

    useEffect(() => {
        setStatus(null);
        onUserFilterDropdownChange(null);
    }, [resetTrigger]);

    return (
        <Select
            options={userList}
            value={status}
            className="ar-select"
            onChange={handleUserFilterDropdownChange}
            placeholder="Select User Name"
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

export default UserFilterDropdown;