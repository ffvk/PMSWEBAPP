import { useEffect, useState } from "react";
import { useAppSelector } from "../../redux/hooks";
import Select from "react-select";
import { Option } from "../../types";
import { fetchSubscriptionPlanAPI } from "../../services/subscriptionPlan-service";



type SubscriptionPlanProps = {
    onSubscriptionPlanChange: (subscription_plan_id: string | null) => void;
    resetTrigger: boolean;

};

const SubscriptionPlan = ({ onSubscriptionPlanChange, resetTrigger }: SubscriptionPlanProps) => {
    const [status, setStatus] = useState<Option | null>(null);
    const darkMode = useAppSelector((state) => state.theme.isDark);
    const [subscriptionPlanList, setSubscriptionPlanList] = useState<Option[]>([]);

    useEffect(() => {
        const fetchSubscriptionPlans = async () => {
            try {
                const response = await fetchSubscriptionPlanAPI();
                const mappedSubscriptionPlans = response?.subscription_plans?.map((subscriptionPlan: any) => ({
                    label: subscriptionPlan.subscription_plan_name,
                    value: subscriptionPlan.subscription_plan_id,
                }));
                setSubscriptionPlanList(mappedSubscriptionPlans);
            } catch (error) {
                console.error(error);
            }
        };

        fetchSubscriptionPlans();
    }, []);

    const handleSubscriptionPlanChange = (selectedOption: Option | null) => {
        setStatus(selectedOption);
        onSubscriptionPlanChange(selectedOption ? selectedOption.value : null); // Pass subscriptionPlanId or null
    };

    useEffect(() => {
        setStatus(null);
        onSubscriptionPlanChange(null);
    }, [resetTrigger]);

    return (
        <Select
            options={subscriptionPlanList}
            value={status}
            className="ar-select "
            onChange={handleSubscriptionPlanChange}
            placeholder="Select Plan Name"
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

export default SubscriptionPlan;