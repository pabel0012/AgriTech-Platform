import React, { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Import useAuth
import { User as UserIcon, Globe, X, Camera, Phone, Lock, Save } from "lucide-react"; // Importing icons
import NotificationBell from "./NotificationBell"; // Import notification bell
import { useLanguage } from "../context/LanguageContext"; // Import language context

const Navbar = () => {
	const [nav, setNav] = useState(false);
	const [showDropdown, setShowDropdown] = useState(false); // State for avatar dropdown
	const [showProfileModal, setShowProfileModal] = useState(false); // State for profile view modal
	const [showEditModal, setShowEditModal] = useState(false); // State for edit profile modal
	const [editForm, setEditForm] = useState({
		fullName: '',
		phone: '',
		currentPassword: '',
		newPassword: '',
		confirmPassword: '',
		profilePicture: ''
	});
	const [previewImage, setPreviewImage] = useState(null);
	const [updateSuccess, setUpdateSuccess] = useState(false);
	const [updateError, setUpdateError] = useState('');
	const dropdownRef = useRef(null); // Ref for dropdown
	const handleClick = () => setNav(!nav);

	const { isAuthenticated, user, logout } = useAuth(); // Use auth context
	const { language, toggleLanguage, t } = useLanguage(); // Use language context

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setShowDropdown(false);
			}
		};

		if (showDropdown) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [showDropdown]);

	const links = [
		{ id: 1, name: "Home", to: "/" },
		{ id: 2, name: "Features", to: "/features" },
		{ id: 3, name: "About", to: "/about" },
		{ id: 4, name: "Services", to: "/services" },
		{ id: 5, name: "Testimonial", to: "/testimonials" },
	];

	// Add admin panel link if user is admin (removed AI ChatBot from navbar - now in floating widget)
	if (isAuthenticated && user && user.role === "ADMIN") {
		links.push({ id: 7, name: "Admin Panel", to: "/admin/dashboard" });
		links.push({ id: 8, name: "Job Applications", to: "/admin/job-applications" });
	}

	// Add dashboard link for experts
	if (isAuthenticated && user && user.role === "EXPERT") {
		links.push({ id: 9, name: "Dashboard", to: "/expert/dashboard" });
	}

	const handleLogout = () => {
		logout();
		setShowDropdown(false);
		setNav(false); // Close mobile menu if open
	};

	const openProfileModal = () => {
		setShowProfileModal(true);
		setShowDropdown(false);
	};

	const openEditModal = () => {
		setEditForm({
			fullName: user.fullName || '',
			phone: user.phone || '',
			currentPassword: '',
			newPassword: '',
			confirmPassword: '',
			profilePicture: user.avatar || ''
		});
		setPreviewImage(user.avatar || null);
		setShowEditModal(true);
		setShowProfileModal(false);
		setShowDropdown(false);
		setUpdateSuccess(false);
		setUpdateError('');
	};

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			if (file.size > 5 * 1024 * 1024) { // 5MB limit
				setUpdateError('Image size should be less than 5MB');
				return;
			}
			const reader = new FileReader();
			reader.onloadend = () => {
				setPreviewImage(reader.result);
				setEditForm(prev => ({ ...prev, profilePicture: reader.result }));
			};
			reader.readAsDataURL(file);
		}
	};

	const handleUpdateProfile = async (e) => {
		e.preventDefault();
		setUpdateError('');
		setUpdateSuccess(false);

		// Validation
		if (editForm.newPassword && editForm.newPassword !== editForm.confirmPassword) {
			setUpdateError('New passwords do not match');
			return;
		}

		if (editForm.newPassword && editForm.newPassword.length < 6) {
			setUpdateError('Password must be at least 6 characters');
			return;
		}

		if (editForm.phone && !/^\d{10,15}$/.test(editForm.phone.replace(/[\s-]/g, ''))) {
			setUpdateError('Please enter a valid phone number (10-15 digits)');
			return;
		}

		try {
			const updateData = {
				fullName: editForm.fullName,
				phone: editForm.phone,
				avatar: editForm.profilePicture
			};

			if (editForm.newPassword && editForm.currentPassword) {
				updateData.currentPassword = editForm.currentPassword;
				updateData.newPassword = editForm.newPassword;
			}

			const response = await fetch(`http://localhost:8080/api/auth/update-profile/${user.id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(updateData),
			});

			if (!response.ok) {
				const error = await response.text();
				throw new Error(error || 'Failed to update profile');
			}

			const updatedUser = await response.json();
			
			// Update user in auth context
			const currentUser = JSON.parse(localStorage.getItem('user'));
			const newUser = { 
				...currentUser, 
				fullName: updatedUser.fullName || currentUser.fullName,
				phone: updatedUser.phone || currentUser.phone,
				avatar: updatedUser.avatar || currentUser.avatar,
				// Preserve original email and role - these should never change
				email: currentUser.email,
				role: currentUser.role
			};
			localStorage.setItem('user', JSON.stringify(newUser));
			window.dispatchEvent(new Event('storage')); // Trigger auth context update

			setUpdateSuccess(true);
			setTimeout(() => {
				setShowEditModal(false);
				window.location.reload(); // Reload to reflect changes
			}, 1500);
		} catch (error) {
			console.error('Update error:', error);
			setUpdateError(error.message || 'Failed to update profile');
		}
	};

	return (
		<div className="fixed w-full h-[80px] flex justify-between items-center px-4 bg-white shadow-md z-50">
			<div>
				<h1 className="text-3xl font-bold text-green-800">AgriTech.</h1>
			</div>

			{/* menu */}
			<ul className="hidden md:flex items-center gap-x-8 text-gray-600 font-semibold">
				{links.map(({ id, name, to }) => (
					<li
						key={id}
						className="cursor-pointer hover:text-green-600 transition-colors duration-300"
					>
						{name === "Home" ? (
							<a href={to}>{name}</a>
						) : (
							<Link to={to}>{name}</Link>
						)}
					</li>
				))}
			</ul>

			<div className="hidden md:flex items-center gap-4 relative">
				{!isAuthenticated ? (
					<Link to="/login">
						<button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300">
							Login Now
						</button>
					</Link>
				) : (
					<>
						{/* Language Switcher Button */}
						<button 
							onClick={toggleLanguage}
							className="flex items-center space-x-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 rounded-lg transition-colors duration-300 text-white"
							title="Switch Language"
						>
							<Globe className="h-4 w-4" />
							<span className="font-semibold text-sm">{language === 'bn' ? 'BN' : 'EN'}</span>
						</button>
						
						{/* Notification Bell - Only for Farmers */}
						<NotificationBell />
						
						<div ref={dropdownRef} className="relative">
							<button
								onClick={() => setShowDropdown(!showDropdown)}
								className="flex items-center justify-center w-10 h-10 rounded-full bg-green-600 text-white font-bold text-lg hover:bg-green-700 transition-colors duration-300 focus:outline-none"
							>
								{user && user.fullName ? (
									user.fullName.charAt(0).toUpperCase()
								) : (
									<UserIcon size={20} />
								)}
							</button>
							{showDropdown && (
								<div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
									<div className="block px-4 py-2 text-sm text-gray-700 border-b">
										Logged in as{" "}
										<span className="font-semibold">{user.fullName}</span>
									</div>
									<button
										onClick={openProfileModal}
										className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
									>
										Profile
									</button>
									<button
										onClick={handleLogout}
										className="block w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-gray-100"
									>
										Logout
									</button>
								</div>
							)}
						</div>
					</>
				)}
			</div>

			{/* Hamburger and Mobile Language Button */}
			<div className="md:hidden flex items-center gap-2 z-10">
				<button 
					onClick={toggleLanguage}
					className="flex items-center space-x-1 px-2 py-1 bg-white/20 hover:bg-white/30 rounded-lg transition-colors duration-300"
					title={language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
				>
					<Globe className="h-4 w-4 text-gray-700" />
					<span className="font-semibold text-xs text-gray-700">{language === 'bn' ? 'BN' : 'EN'}</span>
				</button>
				<div onClick={handleClick} className="text-gray-700">
					{!nav ? <FaBars size={25} /> : <FaTimes size={25} />}
				</div>
			</div>

			{/* Mobile menu */}
			<ul
				className={
					!nav
						? "hidden"
						: "absolute top-0 left-0 w-full h-screen bg-green-600 flex flex-col justify-center items-center text-white"
				}
			>
				{links.map(({ id, name, to }) => (
					<li key={id} className="py-6 text-4xl">
						{name === "Home" ? (
							<a onClick={handleClick} href={to}>
								{name}
							</a>
						) : (
							<Link onClick={handleClick} to={to}>
								{name}
							</Link>
				)}
			</li>
		))}
		{isAuthenticated ? (
			<>
				<li className="py-6 text-4xl">
					<button onClick={() => { openProfileModal(); handleClick(); }} className="text-white">
						Profile
					</button>
				</li>
				<li className="py-6 text-4xl">
					<button onClick={handleLogout} className="text-red-300">
						Logout
					</button>
				</li>
			</>
		) : (
			<li className="py-6 text-4xl">
				<Link onClick={handleClick} to="/login">
					Login Now
				</Link>
			</li>
		)}
	</ul>

	{/* Profile View Modal */}
	{showProfileModal && (
			<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
				<div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full relative">
						{/* Edit Profile Button - Top Right */}
						<button
							onClick={openEditModal}
							className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2 text-sm font-semibold z-10"
						>
							<Camera size={16} />
							Edit Profile
						</button>

						{/* Close Button */}
						<button
							onClick={() => setShowProfileModal(false)}
							className="absolute top-4 left-4 text-gray-500 hover:text-gray-700 transition"
						>
							<X size={24} />
						</button>

						{/* Profile Content */}
						<div className="p-8 pt-16">
							{/* Avatar Section */}
							<div className="flex flex-col items-center mb-6">
								<img
									src={user.avatar || `https://ui-avatars.com/api/?name=${user.fullName}&size=150`}
									alt={user.fullName}
									className="w-32 h-32 rounded-full border-4 border-green-500 object-cover mb-4"
								/>
								<h2 className="text-2xl font-bold text-gray-800">{user.fullName}</h2>
							<p className="text-gray-600 mt-1">
								{user.role === 'ADMIN' ? 'Admin' : user.role === 'EXPERT' ? 'Expert' : 'Farmer'}
							</p>
						</div>

							{/* Information Cards */}
							<div className="space-y-4">
								{/* Email */}
								<div className="bg-gray-50 rounded-lg p-4 border-l-4 border-green-500">
									<p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Email Address</p>
									<p className="text-gray-800 font-semibold">{user.email}</p>
								</div>

								{/* Phone Number */}
								<div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500">
									<p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Phone Number</p>
									<p className="text-gray-800 font-semibold">
										{user.phone || (
											<span className="text-gray-400 italic">Not provided</span>
										)}
									</p>
								</div>

{/* User Role */}
							<div className="bg-gray-50 rounded-lg p-4 border-l-4 border-purple-500">
								<p className="text-xs text-gray-500 uppercase tracking-wide mb-1">User Role</p>
								<p className="text-gray-800 font-semibold">
									{user.role === 'ADMIN' ? 'Admin' : user.role === 'EXPERT' ? 'Expert' : 'Farmer'}
								</p>
								</div>
							</div>

							{/* Action Button */}
							<div className="mt-6">
								<button
									onClick={() => setShowProfileModal(false)}
									className="w-full bg-gray-200 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-300 transition"
								>
									Close
								</button>
							</div>
						</div>
					</div>
			</div>
		)}


			{/* Edit Profile Modal */}
			{showEditModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
					<div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
						{/* Modal Header */}
						<div className="sticky top-0 bg-gradient-to-r from-green-600 to-green-700 text-white p-6 rounded-t-2xl flex justify-between items-center">
							<h2 className="text-2xl font-bold">Edit Profile</h2>
							<button
								onClick={() => setShowEditModal(false)}
								className="text-white hover:bg-white/20 rounded-full p-2 transition"
							>
								<X size={24} />
							</button>
						</div>

						{/* Success/Error Messages */}
						{updateSuccess && (
							<div className="mx-6 mt-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
								✅ Profile updated successfully! Refreshing...
							</div>
						)}
						{updateError && (
							<div className="mx-6 mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
								❌ {updateError}
							</div>
						)}

						{/* Modal Body */}
						<form onSubmit={handleUpdateProfile} className="p-6 space-y-6">
							{/* Profile Picture Section */}
							<div className="flex flex-col items-center space-y-4 pb-6 border-b">
								<div className="relative">
									<img
										src={previewImage || `https://ui-avatars.com/api/?name=${user.fullName}&size=150`}
										alt="Profile"
										className="w-32 h-32 rounded-full border-4 border-green-500 object-cover"
									/>
									<label
										htmlFor="profile-upload"
										className="absolute bottom-0 right-0 bg-green-600 text-white rounded-full p-2 cursor-pointer hover:bg-green-700 transition shadow-lg"
										title="Change profile picture"
									>
										<Camera size={20} />
										<input
											id="profile-upload"
											type="file"
											accept="image/*"
											onChange={handleImageChange}
											className="hidden"
										/>
									</label>
								</div>
								<p className="text-sm text-gray-500">Click camera icon to change picture (Max 5MB)</p>
							</div>

							{/* Full Name */}
							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									Full Name
								</label>
								<input
									type="text"
									value={editForm.fullName}
									onChange={(e) => setEditForm(prev => ({ ...prev, fullName: e.target.value }))}
									className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
									placeholder="Enter your full name"
									required
								/>
							</div>

							{/* Phone Number */}
							<div>
								<label className="block text-sm font-semibold text-gray-700 mb-2">
									<Phone size={16} className="inline mr-2" />
									Phone Number
								</label>
								<input
									type="tel"
									value={editForm.phone}
									onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
									className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
									placeholder="e.g., 01712345678"
								/>
								<p className="text-xs text-gray-500 mt-1">Enter 10-15 digit phone number</p>
							</div>

							{/* Password Change Section */}
							<div className="border-t pt-6">
								<h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
									<Lock size={20} className="mr-2" />
									Change Password (Optional)
								</h3>
								
								<div className="space-y-4">
									<div>
										<label className="block text-sm font-semibold text-gray-700 mb-2">
											Current Password
										</label>
										<input
											type="password"
											value={editForm.currentPassword}
											onChange={(e) => setEditForm(prev => ({ ...prev, currentPassword: e.target.value }))}
											className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
											placeholder="Enter current password"
										/>
									</div>

									<div>
										<label className="block text-sm font-semibold text-gray-700 mb-2">
											New Password
										</label>
										<input
											type="password"
											value={editForm.newPassword}
											onChange={(e) => setEditForm(prev => ({ ...prev, newPassword: e.target.value }))}
											className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
											placeholder="Enter new password (min 6 characters)"
										/>
									</div>

									<div>
										<label className="block text-sm font-semibold text-gray-700 mb-2">
											Confirm New Password
										</label>
										<input
											type="password"
											value={editForm.confirmPassword}
											onChange={(e) => setEditForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
											className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
											placeholder="Re-enter new password"
										/>
									</div>
								</div>
								<p className="text-xs text-gray-500 mt-2">Leave blank to keep current password</p>
							</div>

							{/* Action Buttons */}
							<div className="flex gap-4 pt-4">
								<button
									type="submit"
									disabled={updateSuccess}
									className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
								>
									<Save size={20} />
									Save Changes
								</button>
								<button
									type="button"
									onClick={() => setShowEditModal(false)}
									className="flex-1 bg-gray-300 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-400 transition"
								>
									Cancel
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
};

export default Navbar;
