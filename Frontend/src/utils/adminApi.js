const API_BASE_URL = "http://localhost:8080/api";

export const getAllUsers = async (token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/users`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });

        const data = await response.json();

        if (!response.ok) {
            return { success: false, error: data.error || "Failed to fetch users" };
        }

        return { success: true, data };
    } catch (error) {
        console.error("Get all users API Error:", error);
        return { success: false, error: "Network error or server unavailable" };
    }
};

export const deleteUser = async (id, token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            const data = await response.json();
            return { success: false, error: data.error || "Failed to delete user" };
        }

        return { success: true };
    } catch (error) {
        console.error("Delete user API Error:", error);
        return { success: false, error: "Network error or server unavailable" };
    }
};

export const createUser = async (userData, token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();
        if (!response.ok) {
            return { success: false, error: data.error || "Failed to create user" };
        }
        return { success: true, data };
    } catch (error) {
        console.error("Create user API Error:", error);
        return { success: false, error: "Network error or server unavailable" };
    }
};

export const updateUser = async (id, userData, token) => {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/users/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();
        if (!response.ok) {
            return { success: false, error: data.error || "Failed to update user" };
        }
        return { success: true, data };
    } catch (error) {
        console.error("Update user API Error:", error);
        return { success: false, error: "Network error or server unavailable" };
    }
};
