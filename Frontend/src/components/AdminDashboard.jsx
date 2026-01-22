import React, { useEffect, useState } from "react";
import { getAllUsers } from "../utils/adminApi";
import { useAuth } from "../context/AuthContext";
import { Users, UserCheck, UserCog, ShieldAlert } from "lucide-react";

const StatCard = ({ icon, title, value, color }) => (
	<div className={`bg-white p-6 rounded-lg shadow-md flex items-center`}>
		<div className={`p-4 rounded-full mr-4 ${color}`}>{icon}</div>
		<div>
			<p className="text-sm font-medium text-gray-500">{title}</p>
			<p className="text-3xl font-bold text-gray-800">{value}</p>
		</div>
	</div>
);

const AdminDashboard = () => {
	const { user } = useAuth();
	const [stats, setStats] = useState({
		total: 0,
		farmers: 0,
		experts: 0,
		admins: 0,
	});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchUsersAndCalcStats = async () => {
			const token = localStorage.getItem("token");
			if (!token) {
				setError("Authentication token not found.");
				setLoading(false);
				return;
			}

			try {
				const response = await getAllUsers(token);
				if (response.success) {
					const users = response.data;
					setStats({
						total: users.length,
						farmers: users.filter((u) => u.role === "FARMER").length,
						experts: users.filter((u) => u.role === "EXPERT").length,
						admins: users.filter((u) => u.role === "ADMIN").length,
					});
				} else {
					setError(response.error);
				}
			} catch (err) {
				setError("Failed to fetch data.");
			} finally {
				setLoading(false);
			}
		};

		fetchUsersAndCalcStats();
	}, []);

	return (
		<div>
			<h1 className="text-3xl font-bold mb-2">Dashboard</h1>
			{user && (
				<p className="text-lg text-gray-600 mb-8">
					Welcome back, <span className="font-semibold">{user.fullName}</span>!
				</p>
			)}

			{loading && <p>Loading dashboard stats...</p>}
			{error && <p className="text-red-500">Error: {error}</p>}
			{!loading && !error && (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					<StatCard
						icon={<Users size={32} className="text-white" />}
						title="Total Users"
						value={stats.total}
						color="bg-blue-500"
					/>
					<StatCard
						icon={<UserCheck size={32} className="text-white" />}
						title="Farmers"
						value={stats.farmers}
						color="bg-green-500"
					/>
					<StatCard
						icon={<UserCog size={32} className="text-white" />}
						title="Experts"
						value={stats.experts}
						color="bg-purple-500"
					/>
					<StatCard
						icon={<ShieldAlert size={32} className="text-white" />}
						title="Admins"
						value={stats.admins}
						color="bg-red-500"
					/>
				</div>
			)}
		</div>
	);
};

export default AdminDashboard;

// import React, { useEffect, useState } from "react";
// import { getAllUsers } from "../utils/adminApi";
// import { getAllProducts } from "../utils/productApi";
// import { getAllOrders } from "../utils/orderApi";
// import { useAuth } from "../context/AuthContext";
// import {
// 	Users,
// 	UserCheck,
// 	UserCog,
// 	ShieldAlert,
// 	Package,
// 	ShoppingCart,
// 	TrendingUp,
// 	DollarSign,
// } from "lucide-react";

// const StatCard = ({ icon, title, value, color, subtitle }) => (
// 	<div className={`bg-white p-6 rounded-lg shadow-md flex items-center`}>
// 		<div className={`p-4 rounded-full mr-4 ${color}`}>{icon}</div>
// 		<div>
// 			<p className="text-sm font-medium text-gray-500">{title}</p>
// 			<p className="text-3xl font-bold text-gray-800">{value}</p>
// 			{subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
// 		</div>
// 	</div>
// );

// const AdminDashboard = () => {
// 	const { user } = useAuth();
// 	const [stats, setStats] = useState({
// 		totalUsers: 0,
// 		farmers: 0,
// 		experts: 0,
// 		admins: 0,
// 		totalProducts: 0,
// 		availableProducts: 0,
// 		totalOrders: 0,
// 		pendingOrders: 0,
// 		totalRevenue: 0,
// 	});
// 	const [loading, setLoading] = useState(true);
// 	const [error, setError] = useState(null);

// 	useEffect(() => {
// 		const fetchAllStats = async () => {
// 			const token = localStorage.getItem("token");
// 			if (!token) {
// 				setError("Authentication token not found.");
// 				setLoading(false);
// 				return;
// 			}

// 			try {
// 				// Fetch users
// 				const usersResponse = await getAllUsers(token);
// 				// Fetch products
// 				const productsResponse = await getAllProducts();
// 				// Fetch orders
// 				const ordersResponse = await getAllOrders(token);

// 				if (
// 					usersResponse.success &&
// 					productsResponse.success &&
// 					ordersResponse.success
// 				) {
// 					const users = usersResponse.data;
// 					const products = productsResponse.data;
// 					const orders = ordersResponse.data;

// 					const totalRevenue = orders.reduce((sum, order) => {
// 						if (order.status !== "CANCELLED") {
// 							return sum + parseFloat(order.totalAmount);
// 						}
// 						return sum;
// 					}, 0);

// 					setStats({
// 						totalUsers: users.length,
// 						farmers: users.filter((u) => u.role === "FARMER").length,
// 						experts: users.filter((u) => u.role === "EXPERT").length,
// 						admins: users.filter((u) => u.role === "ADMIN").length,
// 						totalProducts: products.length,
// 						availableProducts: products.filter((p) => p.status === "AVAILABLE")
// 							.length,
// 						totalOrders: orders.length,
// 						pendingOrders: orders.filter((o) => o.status === "PENDING").length,
// 						totalRevenue: totalRevenue.toFixed(2),
// 					});
// 				} else {
// 					setError("Failed to fetch dashboard data");
// 				}
// 			} catch (err) {
// 				setError("Failed to fetch data.");
// 			} finally {
// 				setLoading(false);
// 			}
// 		};

// 		fetchAllStats();
// 	}, []);

// 	return (
// 		<div>
// 			<h1 className="text-3xl font-bold mb-2">Dashboard</h1>
// 			{user && (
// 				<p className="text-lg text-gray-600 mb-8">
// 					Welcome back, <span className="font-semibold">{user.fullName}</span>!
// 				</p>
// 			)}

// 			{loading && <p>Loading dashboard stats...</p>}
// 			{error && <p className="text-red-500">Error: {error}</p>}
// 			{!loading && !error && (
// 				<>
// 					<h2 className="text-xl font-semibold mb-4 text-gray-700">
// 						User Statistics
// 					</h2>
// 					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
// 						<StatCard
// 							icon={<Users size={32} className="text-white" />}
// 							title="Total Users"
// 							value={stats.totalUsers}
// 							color="bg-blue-500"
// 						/>
// 						<StatCard
// 							icon={<UserCheck size={32} className="text-white" />}
// 							title="Farmers"
// 							value={stats.farmers}
// 							color="bg-green-500"
// 						/>
// 						<StatCard
// 							icon={<UserCog size={32} className="text-white" />}
// 							title="Experts"
// 							value={stats.experts}
// 							color="bg-purple-500"
// 						/>
// 						<StatCard
// 							icon={<ShieldAlert size={32} className="text-white" />}
// 							title="Admins"
// 							value={stats.admins}
// 							color="bg-red-500"
// 						/>
// 					</div>

// 					<h2 className="text-xl font-semibold mb-4 text-gray-700">
// 						Business Statistics
// 					</h2>
// 					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
// 						<StatCard
// 							icon={<Package size={32} className="text-white" />}
// 							title="Total Products"
// 							value={stats.totalProducts}
// 							subtitle={`${stats.availableProducts} available`}
// 							color="bg-indigo-500"
// 						/>
// 						<StatCard
// 							icon={<ShoppingCart size={32} className="text-white" />}
// 							title="Total Orders"
// 							value={stats.totalOrders}
// 							subtitle={`${stats.pendingOrders} pending`}
// 							color="bg-orange-500"
// 						/>
// 						<StatCard
// 							icon={<TrendingUp size={32} className="text-white" />}
// 							title="Active Orders"
// 							value={stats.pendingOrders}
// 							color="bg-yellow-500"
// 						/>
// 						<StatCard
// 							icon={<DollarSign size={32} className="text-white" />}
// 							title="Total Revenue"
// 							value={`৳${stats.totalRevenue}`}
// 							color="bg-green-600"
// 						/>
// 					</div>
// 				</>
// 			)}
// 		</div>
// 	);
// };

// export default AdminDashboard;
