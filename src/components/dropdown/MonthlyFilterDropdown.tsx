
export const getLastThreeMonths = () => {
    const monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const currentDate = new Date();
    const months = [];

    for (let i = 0; i < 3; i++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i);
        const name = monthNames[date.getMonth()];
        months.push({ label: `${name} `, value: name });
    }

    return months;
};