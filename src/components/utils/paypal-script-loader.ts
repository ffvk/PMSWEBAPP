// utils/paypal-script-loader.ts
export const loadPayPalScript = (): Promise<void> => {
	const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;

	if (!clientId) {
		return Promise.reject("PayPal Client ID is missing.");
	}

	return new Promise((resolve, reject) => {
		if (document.getElementById("paypal-sdk")) {
			resolve();
			return;
		}

		const script = document.createElement("script");
		script.id = "paypal-sdk";
		script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`;
		script.async = true;
		script.onload = () => resolve();
		script.onerror = () => reject("PayPal SDK could not be loaded.");
		document.body.appendChild(script);
	});
};
