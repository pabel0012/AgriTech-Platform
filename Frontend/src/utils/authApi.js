// const API_BASE_URL = "http://localhost:8080/api";

// export const registerUser = async (fullName, email, password, role) => {
//     try {
//         const response = await fetch(`${API_BASE_URL}/auth/register`, {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({ fullName, email, password, role }),
//         });

//         const data = await response.json();

//         if (!response.ok) {
//             return { success: false, error: data.error || "Registration failed" };
//         }

//         return { success: true, data };
//     } catch (error) {
//         console.error("Registration API Error:", error);
//         return { success: false, error: "Network error or server unavailable" };
//     }
// };

// export const loginUser = async (email, password) => {
//     try {
//         const response = await fetch(`${API_BASE_URL}/auth/login`, {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({ email, password }),
//         });

//         const data = await response.json();

//         if (!response.ok) {
//             return { success: false, error: data.error || "Login failed" };
//         }

//         return { success: true, data };
//     } catch (error) {
//         console.error("Login API Error:", error);
//         return { success: false, error: "Network error or server unavailable" };
//     }
// };

const API_BASE_URL = "http://localhost:8080/api";

export const registerUser = async (fullName, email, password, role) => {
	try {
		// Validate inputs before sending
		if (!fullName || !email || !password || !role) {
			return {
				success: false,
				error: "All fields are required",
			};
		}

		// Prepare payload with proper formatting
		const payload = {
			fullName: fullName.trim(),
			email: email.trim().toLowerCase(),
			password: password,
			role: role.toUpperCase(), // Ensure role is uppercase (FARMER, EXPERT, ADMIN)
		};

		console.log("📤 Sending registration request:", {
			...payload,
			password: "***", // Hide password in logs
		});

		const response = await fetch(`${API_BASE_URL}/auth/register`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		const data = await response.json();

		console.log("📥 Registration response:", {
			status: response.status,
			ok: response.ok,
			data: data,
		});

		if (!response.ok) {
			return {
				success: false,
				error: data.error || data.message || "Registration failed",
			};
		}

		return { success: true, data };
	} catch (error) {
		console.error("❌ Registration API Error:", error);
		return {
			success: false,
			error:
				"Network error or server unavailable. Please check if backend is running.",
		};
	}
};

export const loginUser = async (email, password) => {
	try {
		// Validate inputs
		if (!email || !password) {
			return {
				success: false,
				error: "Email and password are required",
			};
		}

		// Prepare payload
		const payload = {
			email: email.trim().toLowerCase(),
			password: password,
		};

		console.log("📤 Sending login request:", {
			email: payload.email,
			password: "***", // Hide password in logs
		});

		const response = await fetch(`${API_BASE_URL}/auth/login`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		const data = await response.json();

		console.log("📥 Login response:", {
			status: response.status,
			ok: response.ok,
			data: {
				...data,
				token: data.token ? "***" : undefined, // Hide token in logs
			},
		});

		if (!response.ok) {
			return {
				success: false,
				error: data.error || data.message || "Invalid email or password",
			};
		}

		return { success: true, data };
	} catch (error) {
		console.error("❌ Login API Error:", error);
		return {
			success: false,
			error:
				"Network error or server unavailable. Please check if backend is running.",
		};
	}
};

// Optional: Logout function (client-side only for JWT)
export const logoutUser = () => {
	// Since JWT is stateless, just remove from client storage
	localStorage.removeItem("token");
	localStorage.removeItem("user");
	console.log("✅ User logged out successfully");
};

// Optional: Get current user from token
export const getCurrentUser = async (token) => {
	try {
		const response = await fetch(`${API_BASE_URL}/auth/me`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`,
			},
		});

		if (!response.ok) {
			return { success: false, error: "Failed to get user info" };
		}

		const data = await response.json();
		return { success: true, data };
	} catch (error) {
		console.error("❌ Get current user error:", error);
		return { success: false, error: "Failed to fetch user information" };
	}
};
/**
 * Get user information by ID
 */
export const getUserById = async (userId) => {
	try {
		const response = await fetch(`${API_BASE_URL}/auth/user/${userId}`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		});

		if (!response.ok) {
			return { success: false, error: "User not found" };
		}

		const data = await response.json();
		console.log("👤 User data loaded:", data);
		return { success: true, data };
	} catch (error) {
		console.error("❌ Get user by ID error:", error);
		return { success: false, error: "Failed to fetch user information" };
	}
};
