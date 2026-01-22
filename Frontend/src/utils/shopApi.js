const API_BASE_URL = "http://localhost:8080/api";

// Product APIs
export const getAllProducts = async () => {
	try {
		const response = await fetch(`${API_BASE_URL}/products`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching products:", error);
		return { success: false, error: error.message };
	}
};

export const getAvailableProducts = async () => {
	try {
		const response = await fetch(`${API_BASE_URL}/products/available`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching available products:", error);
		return { success: false, error: error.message };
	}
};

export const getProductById = async (id) => {
	try {
		const response = await fetch(`${API_BASE_URL}/products/${id}`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching product:", error);
		return { success: false, error: error.message };
	}
};

export const getProductsByCategory = async (category) => {
	try {
		const response = await fetch(
			`${API_BASE_URL}/products/category/${category}`
		);
		return await response.json();
	} catch (error) {
		console.error("Error fetching products by category:", error);
		return { success: false, error: error.message };
	}
};

export const searchProducts = async (keyword) => {
	try {
		const response = await fetch(
			`${API_BASE_URL}/products/search?keyword=${keyword}`
		);
		return await response.json();
	} catch (error) {
		console.error("Error searching products:", error);
		return { success: false, error: error.message };
	}
};

export const createProduct = async (product) => {
	try {
		const response = await fetch(`${API_BASE_URL}/products`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(product),
		});
		return await response.json();
	} catch (error) {
		console.error("Error creating product:", error);
		return { success: false, error: error.message };
	}
};

export const updateProduct = async (id, product) => {
	try {
		const response = await fetch(`${API_BASE_URL}/products/${id}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(product),
		});
		return await response.json();
	} catch (error) {
		console.error("Error updating product:", error);
		return { success: false, error: error.message };
	}
};

export const deleteProduct = async (id) => {
	try {
		const response = await fetch(`${API_BASE_URL}/products/${id}`, {
			method: "DELETE",
		});
		return await response.json();
	} catch (error) {
		console.error("Error deleting product:", error);
		return { success: false, error: error.message };
	}
};

// Order APIs
export const getAllOrders = async () => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching orders:", error);
		return { success: false, error: error.message };
	}
};

export const getOrderById = async (id) => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders/${id}`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching order:", error);
		return { success: false, error: error.message };
	}
};

export const getOrdersByUserId = async (userId) => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders/user/${userId}`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching user orders:", error);
		return { success: false, error: error.message };
	}
};

export const getOrdersByStatus = async (status) => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders/status/${status}`);
		return await response.json();
	} catch (error) {
		console.error("Error fetching orders by status:", error);
		return { success: false, error: error.message };
	}
};

export const createOrder = async (order) => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(order),
		});
		return await response.json();
	} catch (error) {
		console.error("Error creating order:", error);
		return { success: false, error: error.message };
	}
};

export const updateOrderStatus = async (id, status) => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders/${id}/status`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({ status }),
		});
		return await response.json();
	} catch (error) {
		console.error("Error updating order status:", error);
		return { success: false, error: error.message };
	}
};

export const cancelOrder = async (id) => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders/${id}/cancel`, {
			method: "PUT",
		});
		return await response.json();
	} catch (error) {
		console.error("Error cancelling order:", error);
		return { success: false, error: error.message };
	}
};

export const deleteOrder = async (id) => {
	try {
		const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
			method: "DELETE",
		});
		return await response.json();
	} catch (error) {
		console.error("Error deleting order:", error);
		return { success: false, error: error.message };
	}
};
