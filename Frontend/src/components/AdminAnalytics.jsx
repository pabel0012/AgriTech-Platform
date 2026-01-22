import React, { useState } from "react";
import {
	TrendingUp,
	TrendingDown,
	Users,
	Package,
	DollarSign,
	ShoppingCart,
	BarChart3,
	PieChart,
	Calendar,
} from "lucide-react";

const AdminAnalytics = () => {
	const [selectedPeriod, setSelectedPeriod] = useState("week");

	// Sample data
	const salesData = [
		{ day: "Mon", sales: 4500, orders: 12 },
		{ day: "Tue", sales: 6200, orders: 18 },
		{ day: "Wed", sales: 5800, orders: 15 },
		{ day: "Thu", sales: 7500, orders: 22 },
		{ day: "Fri", sales: 8900, orders: 25 },
		{ day: "Sat", sales: 12000, orders: 35 },
		{ day: "Sun", sales: 9500, orders: 28 },
	];

	const categoryData = [
		{ name: "Fertilizers", sales: 15000, percentage: 35, color: "bg-blue-500" },
		{ name: "Tools", sales: 12000, percentage: 28, color: "bg-green-500" },
		{ name: "Seeds", sales: 8000, percentage: 19, color: "bg-yellow-500" },
		{ name: "Equipment", sales: 7800, percentage: 18, color: "bg-purple-500" },
	];

	const topProducts = [
		{ name: "Organic Fertilizer - NPK", sold: 85, revenue: 38250 },
		{ name: "Garden Sprayer 5L", sold: 32, revenue: 28480 },
		{ name: "Seed Starter Kit", sold: 150, revenue: 37500 },
		{ name: "Plant Growth LED Light", sold: 8, revenue: 20000 },
		{ name: "Compost Bin 50L", sold: 22, revenue: 26400 },
	];

	const totalSales = salesData.reduce((sum, day) => sum + day.sales, 0);
	const totalOrders = salesData.reduce((sum, day) => sum + day.orders, 0);
	const avgOrderValue = totalSales / totalOrders;
	const maxSales = Math.max(...salesData.map((d) => d.sales));

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-gray-800">
						Analytics Dashboard
					</h1>
					<p className="text-gray-600 mt-1">
						Track your business performance and insights
					</p>
				</div>
				<select
					value={selectedPeriod}
					onChange={(e) => setSelectedPeriod(e.target.value)}
					className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
				>
					<option value="week">This Week</option>
					<option value="month">This Month</option>
					<option value="year">This Year</option>
				</select>
			</div>

			{/* Key Metrics */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
				<div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between mb-4">
						<DollarSign className="w-10 h-10 text-green-200" />
						<div className="flex items-center gap-1 text-green-100 text-sm">
							<TrendingUp className="w-4 h-4" />
							<span>+12.5%</span>
						</div>
					</div>
					<p className="text-green-100 text-sm mb-1">Total Revenue</p>
					<p className="text-3xl font-bold">${totalSales.toLocaleString()}</p>
				</div>

				<div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between mb-4">
						<ShoppingCart className="w-10 h-10 text-blue-200" />
						<div className="flex items-center gap-1 text-blue-100 text-sm">
							<TrendingUp className="w-4 h-4" />
							<span>+8.3%</span>
						</div>
					</div>
					<p className="text-blue-100 text-sm mb-1">Total Orders</p>
					<p className="text-3xl font-bold">{totalOrders}</p>
				</div>

				<div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between mb-4">
						<Package className="w-10 h-10 text-purple-200" />
						<div className="flex items-center gap-1 text-purple-100 text-sm">
							<TrendingDown className="w-4 h-4" />
							<span>-2.1%</span>
						</div>
					</div>
					<p className="text-purple-100 text-sm mb-1">Products Sold</p>
					<p className="text-3xl font-bold">297</p>
				</div>

				<div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between mb-4">
						<Users className="w-10 h-10 text-orange-200" />
						<div className="flex items-center gap-1 text-orange-100 text-sm">
							<TrendingUp className="w-4 h-4" />
							<span>+5.7%</span>
						</div>
					</div>
					<p className="text-orange-100 text-sm mb-1">Avg. Order Value</p>
				<p className="text-3xl font-bold">${avgOrderValue.toFixed(0)}</p>
				</div>
			</div>

			{/* Sales Chart */}
			<div className="bg-white p-6 rounded-xl shadow-md">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h2 className="text-xl font-bold text-gray-800">Sales Overview</h2>
						<p className="text-gray-600 text-sm mt-1">
							Daily sales performance
						</p>
					</div>
					<BarChart3 className="w-6 h-6 text-gray-400" />
				</div>

				<div className="space-y-4">
					{salesData.map((day, index) => {
						const percentage = (day.sales / maxSales) * 100;
						return (
							<div key={index} className="space-y-2">
								<div className="flex justify-between items-center">
									<span className="text-sm font-medium text-gray-700 w-12">
										{day.day}
									</span>
									<div className="flex-1 mx-4">
										<div className="bg-gray-200 rounded-full h-8 overflow-hidden">
											<div
												className="bg-gradient-to-r from-green-500 to-green-600 h-full flex items-center justify-end pr-3 transition-all duration-500"
												style={{ width: `${percentage}%` }}
											>
												<span className="text-white text-xs font-semibold">
													{day.orders} orders
												</span>
											</div>
										</div>
									</div>
									<span className="text-sm font-bold text-gray-800 w-24 text-right">
										${day.sales.toLocaleString()}
									</span>
								</div>
							</div>
						);
					})}
				</div>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Category Performance */}
				<div className="bg-white p-6 rounded-xl shadow-md">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h2 className="text-xl font-bold text-gray-800">
								Category Performance
							</h2>
							<p className="text-gray-600 text-sm mt-1">
								Sales by product category
							</p>
						</div>
						<PieChart className="w-6 h-6 text-gray-400" />
					</div>

					<div className="space-y-4">
						{categoryData.map((category, index) => (
							<div key={index} className="space-y-2">
								<div className="flex justify-between items-center">
									<span className="text-sm font-medium text-gray-700">
										{category.name}
									</span>
									<span className="text-sm font-bold text-gray-800">
										${category.sales.toLocaleString()}
									</span>
								</div>
								<div className="flex items-center gap-3">
									<div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
										<div
											className={`${category.color} h-full transition-all duration-500`}
											style={{ width: `${category.percentage}%` }}
										></div>
									</div>
									<span className="text-xs font-semibold text-gray-600 w-12 text-right">
										{category.percentage}%
									</span>
								</div>
							</div>
						))}
					</div>

					<div className="mt-6 pt-6 border-t">
						<div className="flex justify-between items-center">
							<span className="font-semibold text-gray-800">Total</span>
							<span className="text-lg font-bold text-green-600">
								৳
								{categoryData
									.reduce((sum, cat) => sum + cat.sales, 0)
									.toLocaleString()}
							</span>
						</div>
					</div>
				</div>

				{/* Top Products */}
				<div className="bg-white p-6 rounded-xl shadow-md">
					<div className="flex items-center justify-between mb-6">
						<div>
							<h2 className="text-xl font-bold text-gray-800">Top Products</h2>
							<p className="text-gray-600 text-sm mt-1">Best selling items</p>
						</div>
						<TrendingUp className="w-6 h-6 text-gray-400" />
					</div>

					<div className="space-y-4">
						{topProducts.map((product, index) => (
							<div
								key={index}
								className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
							>
								<div className="flex-shrink-0 w-10 h-10 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold">
									{index + 1}
								</div>
								<div className="flex-1 min-w-0">
									<p className="font-medium text-gray-800 truncate">
										{product.name}
									</p>
									<p className="text-sm text-gray-600">
										{product.sold} units sold
									</p>
								</div>
								<div className="text-right">
									<p className="font-bold text-green-600">
										${product.revenue.toLocaleString()}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Recent Activity */}
			<div className="bg-white p-6 rounded-xl shadow-md">
				<div className="flex items-center justify-between mb-6">
					<div>
						<h2 className="text-xl font-bold text-gray-800">Recent Activity</h2>
						<p className="text-gray-600 text-sm mt-1">
							Latest business updates
						</p>
					</div>
					<Calendar className="w-6 h-6 text-gray-400" />
				</div>

				<div className="space-y-4">
					<div className="flex items-start gap-4 p-4 border-l-4 border-green-500 bg-green-50 rounded-r-lg">
						<div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center">
							<ShoppingCart className="w-5 h-5" />
						</div>
						<div>
							<p className="font-medium text-gray-800">New order received</p>
							<p className="text-sm text-gray-600">
								Order #ORD-006 - $2,500 from John Smith
							</p>
							<p className="text-xs text-gray-500 mt-1">2 hours ago</p>
						</div>
					</div>

					<div className="flex items-start gap-4 p-4 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
						<div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center">
							<Package className="w-5 h-5" />
						</div>
						<div>
							<p className="font-medium text-gray-800">Product restocked</p>
							<p className="text-sm text-gray-600">
								Organic Fertilizer - 100 units added
							</p>
							<p className="text-xs text-gray-500 mt-1">5 hours ago</p>
						</div>
					</div>

					<div className="flex items-start gap-4 p-4 border-l-4 border-purple-500 bg-purple-50 rounded-r-lg">
						<div className="flex-shrink-0 w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center">
							<Users className="w-5 h-5" />
						</div>
						<div>
							<p className="font-medium text-gray-800">New user registered</p>
							<p className="text-sm text-gray-600">
								Fatema Begum joined as Farmer
							</p>
							<p className="text-xs text-gray-500 mt-1">1 day ago</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AdminAnalytics;
