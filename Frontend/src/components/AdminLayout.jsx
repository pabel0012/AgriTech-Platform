// import React from "react";
// import { NavLink, Outlet } from "react-router-dom";
// import { LayoutDashboard, Users, Package, ShoppingCart } from "lucide-react";

// const AdminLayout = () => {
// 	const navLinkClasses = ({ isActive }) =>
// 		`flex items-center px-4 py-3 text-lg font-medium rounded-lg transition-colors ${
// 			isActive
// 				? "bg-green-700 text-white shadow-md"
// 				: "text-gray-200 hover:bg-green-800 hover:text-white"
// 		}`;

// 	return (
// 		<div className="min-h-screen bg-gray-100 flex">
// 			{/* Sidebar */}
// 			<aside className="w-64 bg-green-900 text-white flex flex-col p-4 shadow-lg">
// 				<div className="text-center py-6">
// 					<h1 className="text-3xl font-bold">Admin Panel</h1>
// 				</div>
// 				<nav className="flex-grow space-y-4">
// 					<NavLink to="/admin/dashboard" className={navLinkClasses}>
// 						<LayoutDashboard className="mr-3" />
// 						Dashboard
// 					</NavLink>
// 					<NavLink to="/admin/users" className={navLinkClasses}>
// 						<Users className="mr-3" />
// 						User Management
// 					</NavLink>
// 					<NavLink to="/admin/products" className={navLinkClasses}>
// 						<Package className="mr-3" />
// 						Product Management
// 					</NavLink>
// 					<NavLink to="/admin/orders" className={navLinkClasses}>
// 						<ShoppingCart className="mr-3" />
// 						Order Management
// 					</NavLink>
// 				</nav>
// 			</aside>

// 			{/* Main Content */}
// 			<main className="flex-1 p-10">
// 				<Outlet />
// 			</main>
// 		</div>
// 	);
// };

// export default AdminLayout;

import React, { useState, useEffect, useRef } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
	LayoutDashboard,
	Users,
	MessageSquare,
	Activity,
	LogOut,
	User,
	Settings,
	ChevronDown,
	Package,
	ShoppingCart,
	BarChart3,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {
	const navigate = useNavigate();
	const { user: currentUser } = useAuth();
	const [showDropdown, setShowDropdown] = useState(false);
	const dropdownRef = useRef(null);

	console.log('👤 AdminLayout Loaded - Current User:', currentUser);

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setShowDropdown(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleLogout = () => {
		// Remove token and user data
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setShowDropdown(false);
		// Redirect to login
		navigate("/login");
	};

	const handleProfile = () => {
		setShowDropdown(false);
		navigate("/admin/profile");
	};

	const handleSettings = () => {
		setShowDropdown(false);
		navigate("/admin/settings");
	};

	const navLinkClasses = ({ isActive }) =>
		`flex items-center px-4 py-3 text-lg font-medium rounded-lg transition-colors ${
			isActive
				? "bg-green-700 text-white shadow-md"
				: "text-gray-200 hover:bg-green-800 hover:text-white"
		}`;

	return (
		<div className="min-h-screen bg-gray-100 flex">
			{/* Sidebar */}
			<aside className="w-64 bg-green-900 text-white flex flex-col p-4 shadow-lg">
				{/* Admin Avatar & Info */}
				<div className="relative mb-6" ref={dropdownRef}>
					<button
						onClick={() => setShowDropdown(!showDropdown)}
						className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-green-800 transition-colors"
					>
						<div className="w-12 h-12 rounded-full bg-green-700 flex items-center justify-center text-xl font-bold border-2 border-white">
							{currentUser?.name?.charAt(0).toUpperCase() || "A"}
						</div>
						<div className="flex-1 text-left">
							<p className="font-semibold text-sm">
								{currentUser?.name || "Admin"}
							</p>
							<p className="text-xs text-gray-300">
								{currentUser?.role || "ADMIN"}
							</p>
						</div>
						<ChevronDown
							className={`w-5 h-5 transition-transform ${
								showDropdown ? "rotate-180" : ""
							}`}
						/>
					</button>

					{/* Dropdown Menu */}
					{showDropdown && (
						<div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg overflow-hidden z-50">
							<button
								onClick={handleProfile}
								className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
							>
								<User className="w-4 h-4" />
								<span className="text-sm font-medium">Profile</span>
							</button>
							<button
								onClick={handleSettings}
								className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
							>
								<Settings className="w-4 h-4" />
								<span className="text-sm font-medium">Settings</span>
							</button>
							<div className="border-t border-gray-200"></div>
							<button
								onClick={handleLogout}
								className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
							>
								<LogOut className="w-4 h-4" />
								<span className="text-sm font-medium">Logout</span>
							</button>
						</div>
					)}
				</div>

				<div className="text-center py-4 border-b border-green-800 mb-4">
					<h1 className="text-2xl font-bold">Admin Panel</h1>
				</div>
				<nav className="flex-grow space-y-4">
					<NavLink to="/admin/dashboard" className={navLinkClasses}>
						<LayoutDashboard className="mr-3" />
						Dashboard
					</NavLink>
					<NavLink to="/admin/users" className={navLinkClasses}>
						<Users className="mr-3" />
						User Management
					</NavLink>
					<NavLink to="/admin/accessories" className={navLinkClasses}>
						<Package className="mr-3" />
						Accessories Shop
					</NavLink>
					<NavLink to="/admin/orders" className={navLinkClasses}>
						<ShoppingCart className="mr-3" />
						Orders
					</NavLink>
					<NavLink to="/admin/analytics" className={navLinkClasses}>
						<BarChart3 className="mr-3" />
						Analytics
					</NavLink>
				</nav>
			</aside>

			{/* Main Content */}
			<main className="flex-1 p-10 bg-gray-50">
				<Outlet />
			</main>
		</div>
	);
};

export default AdminLayout;
