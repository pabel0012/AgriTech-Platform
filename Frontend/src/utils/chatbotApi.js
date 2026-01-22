const API_BASE_URL = "http://localhost:8080/api";

export const sendMessage = async (message, token = null) => {
	try {
		console.log("Sending message to:", `${API_BASE_URL}/chat`);
		const headers = {
			"Content-Type": "application/json",
		};

		if (token) {
			headers["Authorization"] = `Bearer ${token}`;
		}

		const response = await fetch(`${API_BASE_URL}/chat`, {
			method: "POST",
			headers: headers,
			body: JSON.stringify({ message }),
		});

		console.log("Response status:", response.status);

		if (!response.ok) {
			const errorBody = await response.text();
			console.error("API Error Response:", response.status, errorBody);
			if (response.status >= 400 && response.status < 500) {
				return {
					success: false,
					error: `দুঃখিত, একটি ক্লায়েন্ট ত্রুটি ঘটেছে (Error: ${response.status}). আপনার অনুরোধটি চেক করুন।`,
				};
			} else if (response.status >= 500) {
				return {
					success: false,
					error: `দুঃখিত, সার্ভারে একটি সমস্যা হয়েছে (Error: ${response.status}). আমরা এটি দেখছি।`,
				};
			}
			throw new Error(`Network response was not ok: ${response.status}`);
		}

		const contentType = response.headers.get("content-type");
		if (!contentType || !contentType.includes("application/json")) {
			const textResponse = await response.text();
			console.warn("Received non-JSON response, treating as text:", textResponse);
			return { success: true, data: textResponse };
		}

		const data = await response.json();
		console.log("API Response data:", data);

		if (data && data.response) {
			return { success: true, data: data.response };
		} else if (data && data.message) {
			console.warn("API response used 'message' field instead of 'response'");
			return { success: true, data: data.message };
		} else if (typeof data === 'string') {
			return { success: true, data: data };
		}
		else {
			console.error("API response is missing 'response' field", data);
			const fallbackResponse = JSON.stringify(data, null, 2);
			return {
				success: true, // Marking as success to display the raw response for debugging
				data: `সার্ভার থেকে একটি অপ্রত্যাশিত ফরম্যাটে প্রতিক্রিয়া এসেছে: ${fallbackResponse}`,
			};
		}
	} catch (error) {
		console.error("API Communication Error:", error);
		return {
			success: false,
			error:
				"দুঃখিত, সার্ভারের সাথে সংযোগ করতে পারছি না। অনুগ্রহ করে আপনার ইন্টারনেট সংযোগ চেক করুন অথবা পরে আবার চেষ্টা করুন।",
		};
	}
};
