import React, { useState, useEffect } from "react";
import {
	ShoppingCart,
	Search,
	Plus,
	Minus,
	X,
	Check,
	Package,
	AlertCircle,
	Truck,
	Wrench,
	BarChart3,
	Home,
	Wind,
	Pin,
	Zap,
	Settings,
	Scissors,
	Beaker,
	RotateCw,
	RefreshCw,
	Smartphone,
	Clock,
	Sun,
	Wifi,
	Droplet,
	Camera,
	Radio,
	Bug,
	Leaf,
	Shovel,
	Sprout,
	TreeDeciduous,
	Flower2,
	Apple,
	Wheat,
	Tractor,
	ThermometerSun,
	CloudRain,
	Pipette,
	Hammer,
	Axe,
	Drill,
	CircleDot,
	Target,
	Gem,
	Boxes,
	FlaskConical,
	Gauge,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
	getAvailableProducts,
	getProductsByCategory,
	searchProducts,
	createOrder,
} from "../utils/shopApi";

// Icon mapping for products - comprehensive mapping
const iconMap = {
	// New product icons
	wrench: Wrench,
	chart: BarChart3,
	house: Home,
	wind: Wind,
	pin: Pin,
	zap: Zap,
	settings: Settings,
	scissors: Scissors,
	beaker: Beaker,
	cut: Scissors,
	"rotate-cw": RotateCw,
	"refresh-cw": RefreshCw,
	smartphone: Smartphone,
	clock: Clock,
	sun: Sun,
	wifi: Wifi,
	droplet: Droplet,
	camera: Camera,
	copter: Radio,
	bug: Bug,
	// Additional icons for old products
	leaf: Leaf,
	shovel: Shovel,
	sprout: Sprout,
	tree: TreeDeciduous,
	flower: Flower2,
	apple: Apple,
	wheat: Wheat,
	tractor: Tractor,
	thermometer: ThermometerSun,
	rain: CloudRain,
	pipette: Pipette,
	hammer: Hammer,
	axe: Axe,
	drill: Drill,
	target: Target,
	gem: Gem,
	boxes: Boxes,
	flask: FlaskConical,
	gauge: Gauge,
	package: Package,
	// Category-based fallbacks
	fertilizers: Sprout,
	tools: Wrench,
	seeds: Wheat,
	equipment: Settings,
	accessories: Boxes,
};

// Get icon based on product image field or category
const getIconComponent = (iconName, category) => {
	// First try exact icon name match
	if (iconName && iconMap[iconName.toLowerCase()]) {
		const IconComponent = iconMap[iconName.toLowerCase()];
		return <IconComponent className="w-24 h-24 text-green-600" />;
	}
	
	// If icon is an emoji (starts with emoji), show the emoji
	if (iconName && /[\u{1F300}-\u{1F9FF}]/u.test(iconName)) {
		return <span className="text-7xl">{iconName}</span>;
	}
	
	// Try category-based fallback
	if (category && iconMap[category.toLowerCase()]) {
		const IconComponent = iconMap[category.toLowerCase()];
		return <IconComponent className="w-24 h-24 text-green-600" />;
	}
	
	// Default fallback
	return <Package className="w-24 h-24 text-green-600" />;
};

const ServicesPage = () => {
	const { user } = useAuth();
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [cart, setCart] = useState([]);
	const [showCart, setShowCart] = useState(false);
	const [showCheckout, setShowCheckout] = useState(false);
	const [orderSuccess, setOrderSuccess] = useState(false);

	const [checkoutForm, setCheckoutForm] = useState({
		address: "",
		phone: "",
		division: "",
		district: "",
		notes: "",
	});

	const categories = ["All", "Fertilizers", "Tools", "Seeds", "Equipment"];

	useEffect(() => {
		fetchProducts();
	}, []);

	const fetchProducts = async () => {
		setLoading(true);
		const response = await getAvailableProducts();
		if (response.success) {
			setProducts(response.data);
		}
		setLoading(false);
	};

	const handleSearch = async (term) => {
		setSearchTerm(term);
		if (term.trim()) {
			const response = await searchProducts(term);
			if (response.success) {
				setProducts(response.data);
			}
		} else {
			fetchProducts();
		}
	};

	const handleCategoryChange = async (category) => {
		setSelectedCategory(category);
		if (category === "All") {
			fetchProducts();
		} else {
			const response = await getProductsByCategory(category);
			if (response.success) {
				setProducts(response.data);
			}
		}
	};

	const addToCart = (product) => {
		const existingItem = cart.find((item) => item.id === product.id);
		if (existingItem) {
			if (existingItem.quantity < product.stock) {
				setCart(
					cart.map((item) =>
						item.id === product.id
							? { ...item, quantity: item.quantity + 1 }
							: item
					)
				);
			}
		} else {
			setCart([...cart, { ...product, quantity: 1 }]);
		}
	};

	const updateQuantity = (productId, newQuantity) => {
		const product = products.find((p) => p.id === productId);
		if (newQuantity > 0 && newQuantity <= product.stock) {
			setCart(
				cart.map((item) =>
					item.id === productId ? { ...item, quantity: newQuantity } : item
				)
			);
		}
	};

	const removeFromCart = (productId) => {
		setCart(cart.filter((item) => item.id !== productId));
	};

	const getTotalPrice = () => {
		return cart.reduce((total, item) => total + item.price * item.quantity, 0);
	};

	const getTotalItems = () => {
		return cart.reduce((total, item) => total + item.quantity, 0);
	};

	const handleCheckout = () => {
		if (cart.length === 0) return;
		if (!user) {
			alert("Please login to place an order");
			return;
		}
		setShowCheckout(true);
		setShowCart(false);
	};

	const handlePlaceOrder = async () => {
		if (!checkoutForm.address || !checkoutForm.phone) {
			alert("Please fill in all required fields");
			return;
		}

		try {
			for (const item of cart) {
				const orderData = {
					userId: user.id || 1,
					customerName: user.fullName || user.name || "Customer",
					customerEmail: user.email,
					customerPhone: checkoutForm.phone,
					productId: item.id,
					productName: item.name,
					quantity: item.quantity,
					totalPrice: item.price * item.quantity,
					address: checkoutForm.address,
					division: checkoutForm.division,
					district: checkoutForm.district,
					notes: checkoutForm.notes,
				};

				const response = await createOrder(orderData);
				if (!response.success) {
					throw new Error(response.error);
				}
			}

			setOrderSuccess(true);
			setCart([]);
			setCheckoutForm({
				address: "",
				phone: "",
				division: "",
				district: "",
				notes: "",
			});

			setTimeout(() => {
				setShowCheckout(false);
				setOrderSuccess(false);
				fetchProducts();
			}, 3000);
		} catch (error) {
			alert("Failed to place order: " + error.message);
		}
	};

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50">
				<div className="text-center">
					<Package className="w-16 h-16 text-green-600 mx-auto mb-4 animate-bounce" />
					<p className="text-gray-600">Loading products...</p>
				</div>
			</div>
		);
	}

	return (
		<div className="pt-24 pb-16 bg-gray-50">
			<div className="container mx-auto px-6">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-5xl font-extrabold text-green-800 mb-4">
						Agriculture Products & Services
					</h1>
					<p className="text-lg text-gray-600 max-w-3xl mx-auto">
						High-quality farming tools, accessories, and technology to empower
						your agricultural journey. Browse our complete collection and order
						online!
					</p>
				</div>

				{/* Search and Filter */}
				<div className="bg-white p-6 rounded-xl shadow-md mb-8">
					<div className="flex flex-col md:flex-row gap-4">
						<div className="flex-1 relative">
							<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
							<input
								type="text"
								placeholder="Search products..."
								value={searchTerm}
								onChange={(e) => handleSearch(e.target.value)}
								className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
							/>
						</div>
						<select
							value={selectedCategory}
							onChange={(e) => handleCategoryChange(e.target.value)}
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

				{/* Products Grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
					{products.length > 0 ? (
						products.map((product) => (
							<div
								key={product.id}
								className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
							>
								<div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
								{getIconComponent(product.image, product.category)}
							</div>
							<div className="p-6">
									<h3 className="text-xl font-bold text-green-800 mb-2 truncate">
										{product.name}
									</h3>
									<p className="text-sm text-gray-600 mb-3 line-clamp-2">
										{product.description || product.category}
									</p>
									<div className="flex items-center justify-between mb-4">
										<span className="text-2xl font-black text-gray-800">
											৳{product.price}
										</span>
										<span
											className={`text-sm px-3 py-1 rounded-full font-medium ${
												product.stock > 10
													? "bg-green-100 text-green-700"
													: "bg-red-100 text-red-700"
											}`}
										>
											Stock: {product.stock}
										</span>
									</div>
									<button
										onClick={() => addToCart(product)}
										disabled={product.stock === 0}
										className={`w-full py-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 ${
											product.stock === 0
												? "bg-gray-300 text-gray-500 cursor-not-allowed"
												: "bg-green-600 text-white hover:bg-green-700"
										}`}
									>
										<ShoppingCart className="w-5 h-5" />
										{product.stock === 0 ? "Out of Stock" : "Add to Cart"}
									</button>
								</div>
							</div>
						))
					) : (
						<div className="col-span-full text-center py-12">
							<AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
							<p className="text-gray-600 text-lg">No products found</p>
						</div>
					)}
				</div>
			</div>

			{/* Floating Cart Button */}
			{cart.length > 0 && !showCheckout && (
				<button
					onClick={() => setShowCart(true)}
					className="fixed top-24 right-8 bg-green-600 text-white p-4 rounded-full shadow-2xl hover:bg-green-700 transition-all z-40"
				>
					<ShoppingCart className="w-6 h-6" />
					<span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
						{getTotalItems()}
					</span>
				</button>
			)}

			{/* Cart Modal */}
			{showCart && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
						<div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
							<h2 className="text-2xl font-bold text-gray-800">
								Shopping Cart ({getTotalItems()} items)
							</h2>
							<button
								onClick={() => setShowCart(false)}
								className="text-gray-400 hover:text-gray-600"
							>
								<X className="w-6 h-6" />
							</button>
						</div>

						<div className="p-6 space-y-4">
							{cart.map((item) => (
								<div
									key={item.id}
									className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
								>
									<span className="text-4xl">{item.image || "📦"}</span>
									<div className="flex-1">
										<h3 className="font-semibold text-gray-800">{item.name}</h3>
										<p className="text-green-600 font-bold">৳{item.price}</p>
									</div>
									<div className="flex items-center gap-2">
										<button
											onClick={() => updateQuantity(item.id, item.quantity - 1)}
											className="p-1 bg-gray-200 rounded hover:bg-gray-300"
										>
											<Minus className="w-4 h-4" />
										</button>
										<span className="w-8 text-center font-semibold">
											{item.quantity}
										</span>
										<button
											onClick={() => updateQuantity(item.id, item.quantity + 1)}
											className="p-1 bg-gray-200 rounded hover:bg-gray-300"
										>
											<Plus className="w-4 h-4" />
										</button>
									</div>
									<p className="font-bold text-gray-800 w-24 text-right">
										৳{item.price * item.quantity}
									</p>
									<button
										onClick={() => removeFromCart(item.id)}
										className="text-red-500 hover:text-red-700"
									>
										<X className="w-5 h-5" />
									</button>
								</div>
							))}
						</div>

						<div className="sticky bottom-0 bg-white border-t p-6">
							<div className="flex justify-between items-center mb-4">
								<span className="text-xl font-semibold text-gray-800">
									Total:
								</span>
								<span className="text-3xl font-bold text-green-600">
									৳{getTotalPrice()}
								</span>
							</div>
							<button
								onClick={handleCheckout}
								className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
							>
								<Truck className="w-5 h-5" />
								Proceed to Checkout
							</button>
						</div>
					</div>
				</div>
			)}

			{/* Checkout Modal */}
			{showCheckout && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
						{orderSuccess ? (
							<div className="p-12 text-center">
								<div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
									<Check className="w-12 h-12 text-green-600" />
								</div>
								<h2 className="text-3xl font-bold text-gray-800 mb-4">
									Order Placed Successfully!
								</h2>
								<p className="text-gray-600 mb-2">
									Thank you for your order. We'll process it soon.
								</p>
								<p className="text-sm text-gray-500">
									Admin will contact you for delivery confirmation.
								</p>
							</div>
						) : (
							<>
								<div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
									<h2 className="text-2xl font-bold text-gray-800">Checkout</h2>
									<button
										onClick={() => setShowCheckout(false)}
										className="text-gray-400 hover:text-gray-600"
									>
										<X className="w-6 h-6" />
									</button>
								</div>

								<div className="p-6 space-y-6">
									<div className="bg-gray-50 p-4 rounded-lg">
										<h3 className="font-semibold text-gray-800 mb-3">
											Order Summary
										</h3>
										{cart.map((item) => (
											<div
												key={item.id}
												className="flex justify-between text-sm mb-2"
											>
												<span className="text-gray-600">
													{item.name} x {item.quantity}
												</span>
												<span className="font-semibold">
													৳{item.price * item.quantity}
												</span>
											</div>
										))}
										<div className="border-t mt-3 pt-3 flex justify-between">
											<span className="font-bold text-gray-800">Total:</span>
											<span className="text-2xl font-bold text-green-600">
												৳{getTotalPrice()}
											</span>
										</div>
									</div>

									<div className="space-y-4">
										<h3 className="font-semibold text-gray-800">
											Delivery Information
										</h3>
										<input
											type="text"
											placeholder="Phone Number *"
											value={checkoutForm.phone}
											onChange={(e) =>
												setCheckoutForm({
													...checkoutForm,
													phone: e.target.value,
												})
											}
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
										/>
										<textarea
											placeholder="Delivery Address *"
											value={checkoutForm.address}
											onChange={(e) =>
												setCheckoutForm({
													...checkoutForm,
													address: e.target.value,
												})
											}
											rows="3"
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
										/>
										<div className="grid grid-cols-2 gap-4">
											<input
												type="text"
												placeholder="Division"
												value={checkoutForm.division}
												onChange={(e) =>
													setCheckoutForm({
														...checkoutForm,
														division: e.target.value,
													})
												}
												className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
											/>
											<input
												type="text"
												placeholder="District"
												value={checkoutForm.district}
												onChange={(e) =>
													setCheckoutForm({
														...checkoutForm,
														district: e.target.value,
													})
												}
												className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
											/>
										</div>
										<textarea
											placeholder="Additional Notes (Optional)"
											value={checkoutForm.notes}
											onChange={(e) =>
												setCheckoutForm({
													...checkoutForm,
													notes: e.target.value,
												})
											}
											rows="2"
											className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
										/>
									</div>
								</div>

								<div className="sticky bottom-0 bg-white border-t p-6">
									<button
										onClick={handlePlaceOrder}
										className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
									>
										<Check className="w-6 h-6" />
										Place Order - ৳{getTotalPrice()}
									</button>
								</div>
							</>
						)}
					</div>
				</div>
			)}
		</div>
	);
};

export default ServicesPage;
