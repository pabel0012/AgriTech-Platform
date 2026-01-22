import React, { useState, useEffect } from "react";
import {
	Plus,
	Search,
	Edit2,
	Trash2,
	Package,
	DollarSign,
	TrendingUp,
	AlertCircle,
} from "lucide-react";
import {
	getAllProducts,
	createProduct,
	updateProduct,
	deleteProduct,
} from "../utils/shopApi";

const AdminAccessories = () => {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);

	const [searchTerm, setSearchTerm] = useState("");
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [showAddModal, setShowAddModal] = useState(false);
	const [editingProduct, setEditingProduct] = useState(null);

	const [formData, setFormData] = useState({
		name: "",
		category: "",
		price: "",
		stock: "",
		image: "",
		description: "",
	});

	const categories = ["All", "Fertilizers", "Tools", "Seeds", "Equipment"];

	useEffect(() => {
		fetchProducts();
	}, []);

	const fetchProducts = async () => {
		setLoading(true);
		const response = await getAllProducts();
		if (response.success) {
			setProducts(response.data);
		}
		setLoading(false);
	};

	const filteredProducts = products.filter(
		(product) =>
			(selectedCategory === "All" || product.category === selectedCategory) &&
			product.name.toLowerCase().includes(searchTerm.toLowerCase())
	);

	const handleAddProduct = async () => {
		if (
			formData.name &&
			formData.category &&
			formData.price &&
			formData.stock
		) {
			const newProduct = {
				name: formData.name,
				category: formData.category,
				price: parseFloat(formData.price),
				stock: parseInt(formData.stock),
				sold: 0,
				image: formData.image || "📦",
				description: formData.description || "",
			};
			const response = await createProduct(newProduct);
			if (response.success) {
				await fetchProducts();
				setFormData({
					name: "",
					category: "",
					price: "",
					stock: "",
					image: "",
					description: "",
				});
				setShowAddModal(false);
			}
		}
	};

	const handleUpdateProduct = async () => {
		if (editingProduct) {
			const updatedProduct = {
				name: formData.name,
				category: formData.category,
				price: parseFloat(formData.price),
				stock: parseInt(formData.stock),
				image: formData.image,
				description: formData.description || "",
			};
			const response = await updateProduct(editingProduct.id, updatedProduct);
			if (response.success) {
				await fetchProducts();
				setEditingProduct(null);
				setFormData({
					name: "",
					category: "",
					price: "",
					stock: "",
					image: "",
					description: "",
				});
			}
		}
	};

	const handleDeleteProduct = async (id) => {
		if (window.confirm("Are you sure you want to delete this product?")) {
			const response = await deleteProduct(id);
			if (response.success) {
				await fetchProducts();
			}
		}
	};

	const handleEditClick = (product) => {
		setEditingProduct(product);
		setFormData({
			name: product.name,
			category: product.category,
			price: product.price,
			stock: product.stock,
			image: product.image,
			description: product.description || "",
		});
	};

	const totalRevenue = products.reduce((sum, p) => sum + p.price * p.sold, 0);
	const totalProducts = products.length;
	const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
	const lowStockProducts = products.filter((p) => p.stock < 20).length;

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold text-gray-800">
						Accessories Management
					</h1>
					<p className="text-gray-600 mt-1">
						Manage agricultural accessories and products
					</p>
				</div>
				<button
					onClick={() => {
						setShowAddModal(true);
						setEditingProduct(null);
						setFormData({
							name: "",
							category: "",
							price: "",
							stock: "",
							image: "",
						});
					}}
					className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors shadow-md"
				>
					<Plus className="w-5 h-5" />
					Add New Product
				</button>
			</div>

			{/* Statistics Cards */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
				<div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-blue-100 text-sm">Total Products</p>
							<p className="text-3xl font-bold mt-2">{totalProducts}</p>
						</div>
						<Package className="w-12 h-12 text-blue-200" />
					</div>
				</div>

				<div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-green-100 text-sm">Total Revenue</p>
							<p className="text-3xl font-bold mt-2">৳{totalRevenue}</p>
						</div>
						<DollarSign className="w-12 h-12 text-green-200" />
					</div>
				</div>

				<div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-purple-100 text-sm">Total Stock</p>
							<p className="text-3xl font-bold mt-2">{totalStock}</p>
						</div>
						<TrendingUp className="w-12 h-12 text-purple-200" />
					</div>
				</div>

				<div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-6 rounded-xl shadow-lg">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-red-100 text-sm">Low Stock Alert</p>
							<p className="text-3xl font-bold mt-2">{lowStockProducts}</p>
						</div>
						<AlertCircle className="w-12 h-12 text-red-200" />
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
							placeholder="Search products..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
						/>
					</div>
					<select
						value={selectedCategory}
						onChange={(e) => setSelectedCategory(e.target.value)}
						className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
					>
						{categories.map((cat) => (
							<option key={cat} value={cat}>
								{cat}
							</option>
						))}
					</select>
				</div>
			</div>

			{/* Products Table */}
			<div className="bg-white rounded-xl shadow-md overflow-hidden">
				<div className="overflow-x-auto">
					<table className="w-full">
						<thead className="bg-gray-50 border-b border-gray-200">
							<tr>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Product
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Category
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Price
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Stock
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Sold
								</th>
								<th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-gray-200">
							{filteredProducts.map((product) => (
								<tr
									key={product.id}
									className="hover:bg-gray-50 transition-colors"
								>
									<td className="px-6 py-4">
										<div className="flex items-center gap-3">
											<span className="text-3xl">{product.image}</span>
											<span className="font-medium text-gray-800">
												{product.name}
											</span>
										</div>
									</td>
									<td className="px-6 py-4">
										<span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
											{product.category}
										</span>
									</td>
									<td className="px-6 py-4 text-gray-700 font-semibold">
										৳{product.price}
									</td>
									<td className="px-6 py-4">
										<span
											className={`px-3 py-1 rounded-full text-sm font-medium ${
												product.stock < 20
													? "bg-red-100 text-red-700"
													: "bg-green-100 text-green-700"
											}`}
										>
											{product.stock}
										</span>
									</td>
									<td className="px-6 py-4 text-gray-700">{product.sold}</td>
									<td className="px-6 py-4">
										<div className="flex items-center gap-2">
											<button
												onClick={() => handleEditClick(product)}
												className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
												title="Edit"
											>
												<Edit2 className="w-4 h-4" />
											</button>
											<button
												onClick={() => handleDeleteProduct(product.id)}
												className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
												title="Delete"
											>
												<Trash2 className="w-4 h-4" />
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			{/* Add/Edit Modal */}
			{(showAddModal || editingProduct) && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
						<h2 className="text-2xl font-bold text-gray-800 mb-6">
							{editingProduct ? "Edit Product" : "Add New Product"}
						</h2>
						<div className="space-y-4">
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Product Name
								</label>
								<input
									type="text"
									value={formData.name}
									onChange={(e) =>
										setFormData({ ...formData, name: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
									placeholder="Enter product name"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Category
								</label>
								<select
									value={formData.category}
									onChange={(e) =>
										setFormData({ ...formData, category: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
								>
									<option value="">Select category</option>
									<option value="Fertilizers">Fertilizers</option>
									<option value="Tools">Tools</option>
									<option value="Seeds">Seeds</option>
									<option value="Equipment">Equipment</option>
								</select>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Price (৳)
								</label>
								<input
									type="number"
									value={formData.price}
									onChange={(e) =>
										setFormData({ ...formData, price: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
									placeholder="Enter price"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Stock Quantity
								</label>
								<input
									type="number"
									value={formData.stock}
									onChange={(e) =>
										setFormData({ ...formData, stock: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
									placeholder="Enter stock quantity"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Emoji Icon
								</label>
								<input
									type="text"
									value={formData.image}
									onChange={(e) =>
										setFormData({ ...formData, image: e.target.value })
									}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
									placeholder="Enter emoji (e.g., 🌱)"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									Description
								</label>
								<textarea
									value={formData.description}
									onChange={(e) =>
										setFormData({ ...formData, description: e.target.value })
									}
									rows="3"
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
									placeholder="Enter product description"
								/>
							</div>
						</div>
						<div className="flex gap-3 mt-6">
							<button
								onClick={() => {
									setShowAddModal(false);
									setEditingProduct(null);
									setFormData({
										name: "",
										category: "",
										price: "",
										stock: "",
										image: "",
										description: "",
									});
								}}
								className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
							>
								Cancel
							</button>
							<button
								onClick={
									editingProduct ? handleUpdateProduct : handleAddProduct
								}
								className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
							>
								{editingProduct ? "Update" : "Add Product"}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default AdminAccessories;
