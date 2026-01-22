import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, User, LogOut, Menu, Globe } from "lucide-react";
import ChatIcon from "../chat/ChatIcon";
import { useLanguage } from "../../context/LanguageContext";

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const navigate = useNavigate();
	const { language, toggleLanguage, t } = useLanguage();

	const user = {
		name: "Farmer Rahman",
		role: "Farmer",
		unreadNotifications: 3,
	};

	return (
		<nav className="bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-lg">
			<div className="container mx-auto px-4 py-3">
				<div className="flex items-center justify-between">
					{/* Logo */}
					<div
						className="flex items-center space-x-2 cursor-pointer"
						onClick={() => navigate("/")}
					>
						<div className="bg-white p-2 rounded-lg">
							<span className="text-green-600 font-bold text-xl">🌾</span>
						</div>
						<span className="text-xl font-bold hidden md:block">
							কৃষি সহায়িকা
						</span>
					</div>

					{/* Desktop Menu */}
					<div className="hidden md:flex items-center space-x-6">
						<Link to="/dashboard" className="hover:text-green-200 transition">
							ড্যাশবোর্ড
						</Link>
						<Link to="/crops" className="hover:text-green-200 transition">
							ফসল
						</Link>
						<Link to="/market" className="hover:text-green-200 transition">
							বাজার
						</Link>
						<Link to="/weather" className="hover:text-green-200 transition">
							আবহাওয়া
						</Link>
						<Link to="/expert" className="hover:text-green-200 transition">
							বিশেষজ্ঞ
						</Link>

						{/* Notification Bell */}
						<div className="relative">
							<Bell className="h-6 w-6 cursor-pointer hover:text-green-200" />
							{user.unreadNotifications > 0 && (
								<span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
									{user.unreadNotifications}
								</span>
							)}
						</div>

						{/* Chat Icon Component */}
						<ChatIcon />

						{/* Language Switcher */}
						<button
							onClick={toggleLanguage}
							className="flex items-center space-x-1 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg transition-all"
							title={language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
						>
							<Globe className="h-4 w-4" />
							<span className="font-semibold text-sm">
								{language === 'bn' ? 'BN' : 'EN'}
							</span>
						</button>

						{/* User Profile */}
						<div className="flex items-center space-x-2">
							<div className="h-8 w-8 bg-green-300 rounded-full flex items-center justify-center">
								<User className="h-5 w-5 text-green-800" />
							</div>
							<div className="hidden lg:block">
								<p className="text-sm font-semibold">{user.name}</p>
								<p className="text-xs text-green-200">{user.role}</p>
							</div>
						</div>

						{/* Logout */}
						<LogOut className="h-5 w-5 cursor-pointer hover:text-red-200" />
					</div>

					{/* Mobile Menu Button */}
					<div className="md:hidden flex items-center space-x-4">
						<button
							onClick={toggleLanguage}
							className="flex items-center space-x-1 px-2 py-1 bg-white/20 hover:bg-white/30 rounded transition-all"
						>
							<Globe className="h-4 w-4" />
							<span className="font-semibold text-xs">
								{language === 'bn' ? 'BN' : 'EN'}
							</span>
						</button>
						<ChatIcon />
						<Menu
							className="h-6 w-6 cursor-pointer"
							onClick={() => setIsMenuOpen(!isMenuOpen)}
						/>
					</div>
				</div>

				{/* Mobile Menu */}
				{isMenuOpen && (
					<div className="md:hidden mt-4 pb-2 space-y-3">
						<Link
							to="/dashboard"
							className="block py-2 hover:bg-green-700 px-2 rounded"
						>
							ড্যাশবোর্ড
						</Link>
						<Link
							to="/crops"
							className="block py-2 hover:bg-green-700 px-2 rounded"
						>
							ফসল
						</Link>
						<Link
							to="/market"
							className="block py-2 hover:bg-green-700 px-2 rounded"
						>
							বাজার
						</Link>
						<Link
							to="/expert"
							className="block py-2 hover:bg-green-700 px-2 rounded"
						>
							বিশেষজ্ঞ
						</Link>
						<div className="pt-2 border-t border-green-500">
							<div className="flex items-center space-x-3 py-2">
								<User className="h-5 w-5" />
								<span>{user.name}</span>
							</div>
						</div>
					</div>
				)}
			</div>
		</nav>
	);
};

export default Navbar;
