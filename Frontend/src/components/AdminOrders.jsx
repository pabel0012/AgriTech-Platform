import React, { useState, useEffect } from "react";
import {
	Search,
	Eye,
	CheckCircle,
	XCircle,
	Clock,
	Package,
	Truck,
	User,
	Calendar,
} from "lucide-react";
import { getAllOrders, updateOrderStatus } from "../utils/shopApi";

const AdminOrders = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedStatus, setSelectedStatus] = useState("all");
	const [selectedOrder, setSelectedOrder] = useState(null);

	useEffect(() => {
		fetchOrders();
	}, []);

	const fetchOrders = async () => {
		setLoading(true);
		const response = await getAllOrders();
		if (response.success) {
			setOrders(response.data);
		}
		setLoading(false);
	};

	const statusColors = {
		pending: "bg-yellow-100 text-yellow-700",
		processing: "bg-blue-100 text-blue-700",
		shipped: "bg-purple-100 text-purple-700",
		delivered: "bg-green-100 text-green-700",
		cancelled: "bg-red-100 text-red-700",
	};

	const statusIcons = {
		pending: Clock,
		processing: Package,
		shipped: Truck,
		delivered: CheckCircle,
		cancelled: XCircle,
	};

	const filteredOrders = orders.filter(
		(order) =>
			(selectedStatus === "all" || order.status === selectedStatus) &&
			(order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
				order.customerName.toLowerCase().includes(searchTerm.toLowerCase()))
	);

	const handleStatusChange = async (orderId, newStatus) => {
		const response = await updateOrderStatus(orderId, newStatus);
		if (response.success) {
			await fetchOrders();
		}
	};

	const getStatusCount = (status) => {
		return orders.filter((order) => order.status === status).length;
	};

	const totalOrders = orders.length;
	const totalRevenue = orders
		.filter((o) => o.status !== "cancelled")
		.reduce((sum, o) => sum + o.totalPrice, 0);

	return (
		<div className="space-y-6">
			{/* Header */}
			<div>
				<h1 className="text-3xl font-bold text-gray-800">Orders Management</h1>
				<p className="text-gray-600 mt-1">Track and manage customer orders</p>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
				<div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-blue-100 text-sm">Total Orders</p>
							<p className="text-3xl font-bold mt-2">{totalOrders}</p>
						</div>
						<Package className="w-12 h-12 text-blue-200" />
					</div>
				</div>

				<div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-yellow-100 text-sm">Pending</p>
							<p className="text-3xl font-bold mt-2">
								{getStatusCount("pending")}
							</p>
						</div>
						<Clock className="w-12 h-12 text-yellow-200" />
					</div>
				</div>

				<div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-purple-100 text-sm">In Transit</p>
							<p className="text-3xl font-bold mt-2">
								{getStatusCount("shipped")}
							</p>
						</div>
						<Truck className="w-12 h-12 text-purple-200" />
					</div>
				</div>

				<div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-green-100 text-sm">Revenue</p>
							<p className="text-3xl font-bold mt-2">৳{totalRevenue}</p>
						</div>
						<CheckCircle className="w-12 h-12 text-green-200" />
					</div>
				</div>
			</div>

			{/* Search and Filter */}
			<div className="bg-white p-6 rounded-xl shadow-md">
				<div className="flex flex-col md:flex-row gap-4">
					<div className="flex-1 relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
						<input
							type="text"
							placeholder="Search by Order ID or Customer Name..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
						/>
					</div>
					<select
						value={selectedStatus}
						onChange={(e) => setSelectedStatus(e.target.value)}
						className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
					>
						<option value="all">All Status</option>
						<option value="pending">Pending</option>
						<option value="processing">Processing</option>
						<option value="shipped">Shipped</option>
						<option value="delivered">Delivered</option>
						<option value="cancelled">Cancelled</option>
					</select>
				</div>
			</div>

			{/* Orders Table */}
			<div className="bg-white rounded-xl shadow-md overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 border-b border-gray-200">
							<tr>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Order ID
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Customer
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Product
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Quantity
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Total
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Status
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Date
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-200">
							{filteredOrders.map((order) => {
								const StatusIcon = statusIcons[order.status];
								return (
									<tr
										key={order.id}
										className="hover:bg-gray-50 transition-colors"
									>
										<td className="px-6 py-4 font-medium text-gray-800">
											{order.orderId}
										</td>
										<td className="px-6 py-4">
											<div className="flex items-center gap-2">
												<User className="w-4 h-4 text-gray-400" />
												<span className="text-gray-700">
													{order.customerName}
												</span>
											</div>
										</td>
										<td className="px-6 py-4 text-gray-700">
											{order.productName}
										</td>
										<td className="px-6 py-4 text-gray-700">
											{order.quantity}
										</td>
										<td className="px-6 py-4 font-semibold text-gray-800">
											৳{order.totalPrice}
										</td>
										<td className="px-6 py-4">
											<span
												className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
													statusColors[order.status]
												}`}
											>
												<StatusIcon className="w-3 h-3" />
												{order.status.charAt(0).toUpperCase() +
													order.status.slice(1)}
											</span>
										</td>
										<td className="px-6 py-4">
											<div className="flex items-center gap-2 text-gray-600 text-sm">
												<Calendar className="w-4 h-4" />
												{order.date}
											</div>
										</td>
										<td className="px-6 py-4">
											<div className="flex items-center gap-2">
												<button
													onClick={() => setSelectedOrder(order)}
													className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
													title="View Details"
												>
													<Eye className="w-4 h-4" />
												</button>
												<select
													value={order.status}
													onChange={(e) =>
														handleStatusChange(order.id, e.target.value)
													}
													className="text-xs px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
												>
													<option value="pending">Pending</option>
													<option value="processing">Processing</option>
													<option value="shipped">Shipped</option>
													<option value="delivered">Delivered</option>
													<option value="cancelled">Cancelled</option>
												</select>
											</div>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</div>

			{/* Order Details Modal */}
			{selectedOrder && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-8">
						<div className="flex justify-between items-start mb-6">
							<div>
								<h2 className="text-2xl font-bold text-gray-800">
									Order Details
								</h2>
								<p className="text-gray-600 text-sm mt-1">{selectedOrder.id}</p>
							</div>
							<button
								onClick={() => setSelectedOrder(null)}
								className="text-gray-400 hover:text-gray-600"
							>
								<XCircle className="w-6 h-6" />
							</button>
						</div>

						<div className="space-y-6">
							<div className="grid grid-cols-2 gap-6">
								<div>
									<p className="text-sm text-gray-600 mb-1">Customer Name</p>
									<p className="font-semibold text-gray-800">
										{selectedOrder.customerName}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Email</p>
									<p className="font-semibold text-gray-800">
										{selectedOrder.customerEmail}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Order Date</p>
									<p className="font-semibold text-gray-800">
										{new Date(selectedOrder.orderDate).toLocaleDateString()}
									</p>
								</div>
								<div>
									<p className="text-sm text-gray-600 mb-1">Status</p>
									<span
										className={`px-3 py-1 rounded-full text-xs font-medium ${
											statusColors[selectedOrder.status]
										}`}
									>
										{selectedOrder.status.charAt(0).toUpperCase() +
											selectedOrder.status.slice(1)}
									</span>
								</div>
							</div>

							<div className="border-t pt-6">
								<p className="text-sm text-gray-600 mb-3">Product Details</p>
								<div className="bg-gray-50 p-4 rounded-lg">
									<p className="font-semibold text-gray-800 mb-2">
										{selectedOrder.productName}
									</p>
									<div className="flex justify-between text-sm">
										<span className="text-gray-600">
											Quantity: {selectedOrder.quantity}
										</span>
										<span className="font-semibold text-gray-800">
											Total: ৳{selectedOrder.totalPrice}
										</span>
									</div>
								</div>
							</div>

							<div className="border-t pt-6">
								<p className="text-sm text-gray-600 mb-1">Delivery Address</p>
								<p className="text-gray-800">{selectedOrder.address}</p>
							</div>
						</div>

						<button
							onClick={() => setSelectedOrder(null)}
							className="w-full mt-6 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
						>
							Close
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default AdminOrders;
