// import { useEffect, useState } from "react";
// import { fetchUsersUsaseListByIdAPI } from "../services/userUsaseList-service";
// import { fetchUsersByIdAPI } from "../services/user-service";
// import { trailLimitExpiredAtom } from "../redux/jotaiStore/planLimitAtom";
// import { useAtom } from "jotai";


// const useTrialStatusHooks = () => {
//     const [trialDays, setTrialDay] = useState<number>(0);

//     const [usageCount, setUsageCount] = useState<number>(0);
//     // const [trailLimitExpired, setTrailLimitExpired] = useState<boolean>();
//     const [trailLimitExpired, setTrailLimitExpired] = useAtom(trailLimitExpiredAtom);
    
//     const [trailLimitFinish, setTrailLimitFinish] = useState<number>();


//     const me = JSON.parse(localStorage.getItem("me") || "{}");
//     const userId = me?.user_id;


//     const fetchUser = async () => {
//         try {
//             const user = await fetchUsersByIdAPI(userId);
//             setTrialDay(user.trial_period_days);
//         } catch (error) {
//             console.error("Error fetching user data:", error);
//         }
//     };

//     const fetchUserUsage = async () => {
//         try {
//             const response = await fetchUsersUsaseListByIdAPI(userId);
//             setUsageCount(response?.total);
//         } catch (error) {
//             console.error("Error fetching user usage list:", error);
//         }
//     };


//     const refreshUsageData = async () => {
//         console.log("call again 11")
//         await fetchUser();
//         await fetchUserUsage();
//     };

//     useEffect(() => {
//         if (!userId) return;
//         console.log("call again 1")

//         refreshUsageData();
//     }, [userId]);

//     useEffect(() => {
//         if (!trialDays) return;

//         if (usageCount === trialDays) {
//             setTrailLimitExpired(true);
//             setTrailLimitFinish(0)

//         }
//         else if (usageCount < trialDays) {
//             const remaining = trialDays - usageCount;
//             setTrailLimitFinish(remaining);
//             setTrailLimitExpired(false);
//         }
//     }, [trialDays, usageCount]);

//     return {
//         trailLimitExpired,
//         trialDays,
//         setTrialDay,
//         setTrailLimitExpired,
//         setTrailLimitFinish,
//         trailLimitFinish,
//         usageCount,
//         setUsageCount,
//         refreshUsageData,
//     };

// };

// export default useTrialStatusHooks;