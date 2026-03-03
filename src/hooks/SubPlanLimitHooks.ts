import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { planLimitExpiredAtom } from "../redux/jotaiStore/planLimitAtom";
import { sendLimitFinishEmailAPI } from "../services/auth-service";
import { fetchSubscriptionPlanByIdAPI } from "../services/subscriptionPlan-service";
import { fetchUsersUsaseListBySubscriptionIdAPI } from "../services/userUsaseList-service";
import { triggerNextQueuedPlanAPI } from "../services/user-service";

const SubPlanLimitHooks = () => {
    const [planlimitDays, setPlanlimitDays] = useState<number>(0);
    const [usageCount, setUsageCount] = useState<number>(0);
    const [planLimitExpired, setPlanLimitExpired] = useAtom(planLimitExpiredAtom);
    const [planLimitFinish, setPlanLimitFinish] = useState<number>();
    const [subscriptionName, setSubscriptionName] = useState<string>();


    const me = JSON.parse(localStorage.getItem("me") || "{}");
    const userId = me?.user_id;
    const subscriptionPlanId = me?.subscription_plan_id;
    const subscriptionEndDate = me?.subscription_end_date;

    const fetchUserUsage = async () => {
        if (!subscriptionPlanId) return; // Don't proceed if ID is not present

        try {
            const response = await fetchUsersUsaseListBySubscriptionIdAPI(subscriptionPlanId);
            const newUsageCount = response?.total ?? 0;
            setUsageCount(newUsageCount);
        } catch (error) {
            console.error("Error fetching user usage list:", error);
        }
    };

    const fetchSubscription = async () => {
        try {
            const response = await fetchSubscriptionPlanByIdAPI(subscriptionPlanId);
            setPlanlimitDays(response?.imageProcessingLimit);
            setSubscriptionName(response?.subscription_plan_name);
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };

    const refreshUsageData = async () => {
        await fetchSubscription();
        await fetchUserUsage();
    };

    useEffect(() => {
        if (!userId) return;
        refreshUsageData();
    }, [subscriptionPlanId]);

    useEffect(() => {
        if (!planlimitDays || !subscriptionEndDate) return;

        const today = new Date().setHours(0, 0, 0, 0);
        const endDate = new Date(subscriptionEndDate).setHours(0, 0, 0, 0);

        const usageExceeded = usageCount >= planlimitDays;
        const dateExpired = today >= endDate;

        if (usageExceeded || dateExpired) {
            setPlanLimitExpired(true);
            setPlanLimitFinish(0);

            if (usageExceeded) {
                console.log("Plan expired by usage count", usageCount);
            }
            if (dateExpired) {
                console.log("Plan expired by subscription end date");
            }
        } else {
            const remaining = planlimitDays - usageCount;
            setPlanLimitFinish(remaining);
            setPlanLimitExpired(false);
            localStorage.removeItem("limit_email_sent");
        }
    }, [planlimitDays, usageCount, subscriptionEndDate]);


    useEffect(() => {
        if (planLimitExpired && planLimitFinish !== undefined) {
            const triggerNextPlan = async () => {
                try {
                    const response = await triggerNextQueuedPlanAPI();
                    console.log("Next queued plan activated");

                    console.log("Before update:", me);
                    console.log("Response:", response);


                    me.subscription_plan_id = response.subscription_info.subscription_plan_id;
                    me.subscription_end_date = response.subscription_info.subscription_end_date;
                    me.subscription_start_date = response.subscription_info.subscription_start_date;

                    if (Array.isArray(me.upcoming_plan_ids) && me.upcoming_plan_ids.length > 0) {
                        me.upcoming_plan_ids = me.upcoming_plan_ids.slice(1);
                    } else {
                        me.upcoming_plan_ids = [];
                    }

                    console.log("After update:", me);

                    localStorage.setItem("me", JSON.stringify(me));


                } catch (error) {
                    console.error("Error triggering next queued plan:", error);
                }
            };

            triggerNextPlan();
        }
    }, [planLimitExpired, planLimitFinish]);


    // useEffect(() => {
    //     if (!planlimitDays) return;

    //     if (usageCount === planlimitDays || usageCount > planlimitDays) {
    //         setPlanLimitExpired(true);
    //         setPlanLimitFinish(0);

    //     } else if (usageCount < planlimitDays) {
    //         const remaining = planlimitDays - usageCount;
    //         setPlanLimitFinish(remaining);
    //         // setPlanLimitExpired(false);
    //         localStorage.removeItem("limit_email_sent");
    //     }

    // }, [planlimitDays, usageCount]);

    useEffect(() => {

        if (planLimitExpired && subscriptionName && localStorage.getItem("limit_email_sent") !== "true") {
            const sendEmailIfLimitReached = async () => {
                try {

                    localStorage.setItem("limit_email_sent", "true"); // prevent duplicate sends

                    await sendLimitFinishEmailAPI(
                        me.email,
                        // me.first_name, 
                        `${me.first_name} ${me.last_name}`,
                        subscriptionName
                    );
                } catch (error) {
                    console.error("Error sending limit finish email:", error);
                }
            };

            sendEmailIfLimitReached();
        }
    }, [planLimitExpired]);

    return {
        planLimitExpired,
        planLimitFinish,
        setPlanLimitExpired,
        setPlanLimitFinish,
        usageCount,
        setUsageCount,
        setPlanlimitDays,
        planlimitDays,
        refreshUsageData,
    };
};

export default SubPlanLimitHooks;
