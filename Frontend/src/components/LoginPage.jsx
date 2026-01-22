// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
// 	FiUser,
// 	FiMail,
// 	FiLock,
// 	FiShield,
// 	FiBriefcase,
// 	FiAperture,
// 	FiEye,
// 	FiEyeOff,
// } from "react-icons/fi";
// import { registerUser, loginUser } from "../utils/authApi";
// import { useAuth } from "../context/AuthContext"; // Import useAuth

// const LoginPage = () => {
// 	const [isFlipped, setIsFlipped] = useState(false);
// 	const [activeTab, setActiveTab] = useState("farmer");

// 	const [loginEmail, setLoginEmail] = useState("");
// 	const [loginPassword, setLoginPassword] = useState("");
// 	const [registerFullName, setRegisterFullName] = useState("");
// 	const [registerEmail, setRegisterEmail] = useState("");
// 	const [registerPassword, setRegisterPassword] = useState("");
// 	const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");

// 	const [showLoginPassword, setShowLoginPassword] = useState(false);
// 	const [showRegisterPassword, setShowRegisterPassword] = useState(false);
// 	const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] =
// 		useState(false);

// 	const navigate = useNavigate();
// 	const { login } = useAuth(); // Use the login function from AuthContext

// 	const tabConfig = {
// 		farmer: {
// 			icon: <FiAperture className="mr-2" />,
// 			title: "Farmer Login",
// 			color: "green",
// 		},
// 		expert: {
// 			icon: <FiBriefcase className="mr-2" />,
// 			title: "Expert Login",
// 			color: "blue",
// 		},
// 		admin: {
// 			icon: <FiShield className="mr-2" />,
// 			title: "Admin Login",
// 			color: "gray",
// 		},
// 	};

// 	const currentTab = tabConfig[activeTab];

// 	const handleLoginSubmit = async (e) => {
// 		e.preventDefault();
// 		const response = await loginUser(loginEmail, loginPassword);

// 		if (response.success) {
// 			login(response.data.token, {
// 				email: response.data.email,
// 				fullName: response.data.fullName,
// 				role: response.data.role,
// 			});
// 			alert(response.data.message);
// 			// Redirect based on role
// 			if (response.data.role === "ADMIN") {
// 				navigate("/admin/dashboard");
// 			} else if (response.data.role === "FARMER") {
// 				navigate("/farmer/dashboard");
// 			} else if (response.data.role === "EXPERT") {
// 				navigate("/expert/dashboard");
// 			} else {
// 				navigate("/"); // Default redirect
// 			}
// 		} else {
// 			alert(response.error);
// 		}
// 	};

// 	const handleRegisterSubmit = async (e) => {
// 		e.preventDefault();
// 		if (registerPassword !== registerConfirmPassword) {
// 			alert("Passwords do not match!");
// 			return;
// 		}

// 		const response = await registerUser(
// 			registerFullName,
// 			registerEmail,
// 			registerPassword,
// 			activeTab.toUpperCase()
// 		);

// 		if (response.success) {
// 			login(response.data.token, {
// 				email: response.data.email,
// 				fullName: response.data.fullName,
// 				role: response.data.role,
// 			});
// 			alert(response.data.message);
// 			setIsFlipped(false); // Flip back to login after successful registration
// 		} else {
// 			alert(response.error);
// 		}
// 	};

// 	return (
// 		<div className="pt-24 pb-16 bg-gray-100 min-h-screen flex items-center justify-center">
// 			<div className="container mx-auto px-6" style={{ perspective: "1000px" }}>
// 				<div
// 					className={`relative w-full max-w-lg mx-auto transition-transform duration-700`}
// 					style={{
// 						transformStyle: "preserve-3d",
// 						transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
// 						height: "600px",
// 					}}
// 				>
// 					{/* Front Side: Login Form */}
// 					<div className="absolute w-full h-full p-8 bg-white rounded-2xl shadow-2xl backface-hidden">
// 						<div className="flex justify-center border-b mb-8">
// 							{Object.keys(tabConfig).map((tab) => (
// 								<button
// 									key={tab}
// 									onClick={() => setActiveTab(tab)}
// 									className={`flex items-center capitalize text-lg font-semibold py-4 px-6 transition-colors duration-300 ${
// 										activeTab === tab
// 											? `border-b-2 border-${tabConfig[tab].color}-500 text-${tabConfig[tab].color}-600`
// 											: "text-gray-500 hover:text-gray-700"
// 									}`}
// 								>
// 									{tabConfig[tab].icon} {tab}
// 								</button>
// 							))}
// 						</div>

// 						<h2
// 							className={`text-4xl font-bold text-center text-${currentTab.color}-800 mb-8`}
// 						>
// 							{currentTab.title}
// 						</h2>
// 						<form className="space-y-6" onSubmit={handleLoginSubmit}>
// 							<div className="relative">
// 								<FiMail className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
// 								<input
// 									type="email"
// 									placeholder="Email"
// 									className={`w-full p-4 pl-12 border rounded-lg focus:ring-2 focus:ring-${currentTab.color}-500`}
// 									value={loginEmail}
// 									onChange={(e) => setLoginEmail(e.target.value)}
// 									required
// 								/>
// 							</div>
// 							<div className="relative">
// 								<FiLock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
// 								<input
// 									type={showLoginPassword ? "text" : "password"}
// 									placeholder="Password"
// 									className={`w-full p-4 pl-12 pr-12 border rounded-lg focus:ring-2 focus:ring-${currentTab.color}-500`}
// 									value={loginPassword}
// 									onChange={(e) => setLoginPassword(e.target.value)}
// 									required
// 								/>
// 								<button
// 									type="button"
// 									onClick={() => setShowLoginPassword(!showLoginPassword)}
// 									className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
// 								>
// 									{showLoginPassword ? <FiEyeOff /> : <FiEye />}
// 								</button>
// 							</div>
// 							<button
// 								type="submit"
// 								className={`w-full py-4 px-6 bg-${currentTab.color}-500 text-white font-bold rounded-lg hover:bg-${currentTab.color}-600 transition-colors`}
// 							>
// 								Login as{" "}
// 								{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
// 							</button>
// 						</form>
// 						<p className="text-center text-gray-500 mt-6">
// 							Don't have an account?{" "}
// 							<button
// 								onClick={() => setIsFlipped(true)}
// 								className={`font-semibold text-${currentTab.color}-600 hover:underline`}
// 							>
// 								Register here
// 							</button>
// 						</p>
// 					</div>

// 					{/* Back Side: Register Form */}
// 					<div
// 						className="absolute w-full h-full p-8 bg-white rounded-2xl shadow-2xl backface-hidden"
// 						style={{ transform: "rotateY(180deg)" }}
// 					>
// 						<h2
// 							className={`text-4xl font-bold text-center text-${currentTab.color}-800 mb-6`}
// 						>
// 							Register as{" "}
// 							{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
// 						</h2>
// 						<form className="space-y-4" onSubmit={handleRegisterSubmit}>
// 							<input type="hidden" name="role" value={activeTab} />
// 							<div className="relative">
// 								<FiUser className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
// 								<input
// 									type="text"
// 									placeholder="Full Name"
// 									className={`w-full p-4 pl-12 border rounded-lg focus:ring-2 focus:ring-${currentTab.color}-500`}
// 									value={registerFullName}
// 									onChange={(e) => setRegisterFullName(e.target.value)}
// 									required
// 								/>
// 							</div>
// 							<div className="relative">
// 								<FiMail className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
// 								<input
// 									type="email"
// 									placeholder="Email"
// 									className={`w-full p-4 pl-12 border rounded-lg focus:ring-2 focus:ring-${currentTab.color}-500`}
// 									value={registerEmail}
// 									onChange={(e) => setRegisterEmail(e.target.value)}
// 									required
// 								/>
// 							</div>
// 							<div className="relative">
// 								<FiLock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
// 								<input
// 									type={showRegisterPassword ? "text" : "password"}
// 									placeholder="Password"
// 									className={`w-full p-4 pl-12 pr-12 border rounded-lg focus:ring-2 focus:ring-${currentTab.color}-500`}
// 									value={registerPassword}
// 									onChange={(e) => setRegisterPassword(e.target.value)}
// 									required
// 								/>
// 								<button
// 									type="button"
// 									onClick={() => setShowRegisterPassword(!showRegisterPassword)}
// 									className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
// 								>
// 									{showRegisterPassword ? <FiEyeOff /> : <FiEye />}
// 								</button>
// 							</div>
// 							<div className="relative">
// 								<FiLock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
// 								<input
// 									type={showRegisterConfirmPassword ? "text" : "password"}
// 									placeholder="Confirm Password"
// 									className={`w-full p-4 pl-12 pr-12 border rounded-lg focus:ring-2 focus:ring-${currentTab.color}-500`}
// 									value={registerConfirmPassword}
// 									onChange={(e) => setRegisterConfirmPassword(e.target.value)}
// 									required
// 								/>
// 								<button
// 									type="button"
// 									onClick={() => setShowRegisterConfirmPassword(!showRegisterConfirmPassword)}
// 									className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
// 								>
// 									{showRegisterConfirmPassword ? <FiEyeOff /> : <FiEye />}
// 								</button>
// 							</div>
// 							<button
// 								type="submit"
// 								className={`w-full py-4 px-6 bg-${currentTab.color}-500 text-white font-bold rounded-lg hover:bg-${currentTab.color}-600 transition-colors`}
// 							>
// 								Create Account
// 							</button>
// 							<button
// 								type="button"
// 								onClick={() => setIsFlipped(false)}
// 								className="w-full py-4 px-6 bg-gray-400 text-white font-bold rounded-lg hover:bg-gray-500 transition-colors mt-2"
// 							>
// 								Back
// 							</button>
// 						</form>
// 						<p className="text-center text-gray-500 mt-4">
// 							Already have an account?{" "}
// 							<button
// 								onClick={() => setIsFlipped(false)}
// 								className={`font-semibold text-${currentTab.color}-600 hover:underline`}
// 							>
// 								Login here
// 							</button>
// 						</p>
// 					</div>
// 				</div>
// 			</div>
// 			<style jsx>{`
// 				.backface-hidden {
// 					-webkit-backface-visibility: hidden;
// 					backface-visibility: hidden;
// 				}
// 			`}</style>
// 		</div>
// 	);
// };

// export default LoginPage;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
	FiUser,
	FiMail,
	FiLock,
	FiShield,
	FiBriefcase,
	FiAperture,
	FiEye,
	FiEyeOff,
} from "react-icons/fi";
import { registerUser, loginUser } from "../utils/authApi";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
	const [isFlipped, setIsFlipped] = useState(false);
	const [activeTab, setActiveTab] = useState("farmer");

	const [loginEmail, setLoginEmail] = useState("");
	const [loginPassword, setLoginPassword] = useState("");
	const [registerFullName, setRegisterFullName] = useState("");
	const [registerEmail, setRegisterEmail] = useState("");
	const [registerPassword, setRegisterPassword] = useState("");
	const [registerConfirmPassword, setRegisterConfirmPassword] = useState("");

	const [showLoginPassword, setShowLoginPassword] = useState(false);
	const [showRegisterPassword, setShowRegisterPassword] = useState(false);
	const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] =
		useState(false);

	const navigate = useNavigate();
	const { login } = useAuth();

	const tabConfig = {
		farmer: {
			icon: <FiAperture className="mr-2" />,
			title: "Farmer Login",
			color: "green",
		},
		expert: {
			icon: <FiBriefcase className="mr-2" />,
			title: "Expert Login",
			color: "blue",
		},
		admin: {
			icon: <FiShield className="mr-2" />,
			title: "Admin Login",
			color: "gray",
		},
	};

	const currentTab = tabConfig[activeTab];

	const handleLoginSubmit = async (e) => {
		e.preventDefault();

		console.log("=== Login Attempt ===");
		console.log("Email:", loginEmail);
		console.log("Password length:", loginPassword.length);
		console.log("Active Tab:", activeTab);

		// Demo Admin Login
		if (activeTab === "admin" && loginEmail === "admin@agritech.com" && loginPassword === "admin123") {
			login("demo-admin-token-12345", {
				id: 999,
				email: "admin@agritech.com",
				fullName: "Admin User",
				role: "ADMIN",
			});
			alert("✅ Demo Admin Login Successful!");
			navigate("/admin/dashboard");
			return;
		}

		try {
			const response = await loginUser(loginEmail, loginPassword);

			console.log("Login Response:", response);

			if (response.success) {
				login(response.data.token, {
					id: response.data.userId || response.data.id || 1,
					email: response.data.email,
					fullName: response.data.fullName,
					role: response.data.role,
				});
				alert(response.data.message);

				// Redirect based on role
				if (response.data.role === "ADMIN") {
					navigate("/admin/dashboard");
				} else {
					// Redirect FARMER and EXPERT to home
					navigate("/");
				}
			} else {
				alert(response.error);
			}
		} catch (error) {
			console.error("Login error:", error);
			alert(error.message || "Login failed. Please try again.");
		}
	};

	const handleRegisterSubmit = async (e) => {
		e.preventDefault();

		if (registerPassword !== registerConfirmPassword) {
			alert("Passwords do not match!");
			return;
		}

		if (registerPassword.length < 6) {
			alert("Password must be at least 6 characters long!");
			return;
		}

		try {
			console.log("Registering with data:", {
				fullName: registerFullName,
				email: registerEmail,
				role: activeTab.toUpperCase(),
			});

			const response = await registerUser(
				registerFullName,
				registerEmail,
				registerPassword,
				activeTab.toUpperCase()
			);

			if (response.success) {
			// Don't auto-login, just show success message and flip to login page
			alert("Registration successful! Please login with your credentials.");
			
			// Clear registration form
			setRegisterFullName("");
			setRegisterEmail("");
			setRegisterPassword("");
			setRegisterConfirmPassword("");
			
			// Flip back to login page
			setIsFlipped(false);
			} else {
				alert(response.error);
			}
		} catch (error) {
			console.error("Registration error:", error);
			alert(error.message || "Registration failed. Please try again.");
		}
	};

	// Get color classes based on active tab
	const getColorClass = (type) => {
		const colors = {
			farmer: {
				border: "border-green-500",
				text: "text-green-600",
				textDark: "text-green-800",
				bg: "bg-green-500",
				bgHover: "hover:bg-green-600",
				ring: "focus:ring-green-500",
			},
			expert: {
				border: "border-blue-500",
				text: "text-blue-600",
				textDark: "text-blue-800",
				bg: "bg-blue-500",
				bgHover: "hover:bg-blue-600",
				ring: "focus:ring-blue-500",
			},
			admin: {
				border: "border-gray-500",
				text: "text-gray-600",
				textDark: "text-gray-800",
				bg: "bg-gray-500",
				bgHover: "hover:bg-gray-600",
				ring: "focus:ring-gray-500",
			},
		};
		return colors[activeTab][type];
	};

	return (
		<div className="pt-24 pb-16 bg-gray-100 min-h-screen flex items-center justify-center">
			<div className="container mx-auto px-6" style={{ perspective: "1000px" }}>
				<div
					className="relative w-full max-w-lg mx-auto transition-transform duration-700"
					style={{
						transformStyle: "preserve-3d",
						transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
						height: "600px",
					}}
				>
					{/* Front Side: Login Form */}
					<div
						className="absolute w-full h-full p-8 bg-white rounded-2xl shadow-2xl"
						style={{
							backfaceVisibility: "hidden",
							WebkitBackfaceVisibility: "hidden",
						}}
					>
						<div className="flex justify-center border-b mb-8">
							{Object.keys(tabConfig).map((tab) => (
								<button
									key={tab}
									onClick={() => setActiveTab(tab)}
									className={`flex items-center capitalize text-lg font-semibold py-4 px-6 transition-colors duration-300 ${
										activeTab === tab
											? `border-b-2 ${
													tabConfig[tab].color === "green"
														? "border-green-500 text-green-600"
														: tabConfig[tab].color === "blue"
														? "border-blue-500 text-blue-600"
														: "border-gray-500 text-gray-600"
											  }`
											: "text-gray-500 hover:text-gray-700"
									}`}
								>
									{tabConfig[tab].icon} {tab}
								</button>
							))}
						</div>

						<h2
							className={`text-4xl font-bold text-center ${getColorClass(
								"textDark"
							)} mb-8`}
						>
							{currentTab.title}
						</h2>

						<form className="space-y-6" onSubmit={handleLoginSubmit}>
							<div className="relative">
								<FiMail className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
								<input
									type="email"
									placeholder="Email"
									className={`w-full p-4 pl-12 border rounded-lg focus:ring-2 ${getColorClass(
										"ring"
									)} focus:outline-none`}
									value={loginEmail}
									onChange={(e) => setLoginEmail(e.target.value)}
									required
								/>
							</div>
							<div className="relative">
								<FiLock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
								<input
									type={showLoginPassword ? "text" : "password"}
									placeholder="Password"
									className={`w-full p-4 pl-12 pr-12 border rounded-lg focus:ring-2 ${getColorClass(
										"ring"
									)} focus:outline-none`}
									value={loginPassword}
									onChange={(e) => setLoginPassword(e.target.value)}
									required
								/>
								<button
									type="button"
									onClick={() => setShowLoginPassword(!showLoginPassword)}
									className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showLoginPassword ? <FiEyeOff /> : <FiEye />}
								</button>
							</div>
							<button
								type="submit"
								className={`w-full py-4 px-6 ${getColorClass(
									"bg"
								)} text-white font-bold rounded-lg ${getColorClass(
									"bgHover"
								)} transition-colors`}
							>
								Login as{" "}
								{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
							</button>
						</form>

						<p className="text-center text-gray-500 mt-6">
							Don't have an account?{" "}
							<button
								onClick={() => setIsFlipped(true)}
								className={`font-semibold ${getColorClass(
									"text"
								)} hover:underline`}
							>
								Register here
							</button>
						</p>
					</div>

					{/* Back Side: Register Form */}
					<div
						className="absolute w-full h-full p-8 bg-white rounded-2xl shadow-2xl"
						style={{
							transform: "rotateY(180deg)",
							backfaceVisibility: "hidden",
							WebkitBackfaceVisibility: "hidden",
						}}
					>
						<h2
							className={`text-4xl font-bold text-center ${getColorClass(
								"textDark"
							)} mb-6`}
						>
							Register as{" "}
							{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
						</h2>

						<form className="space-y-4" onSubmit={handleRegisterSubmit}>
							<div className="relative">
								<FiUser className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
								<input
									type="text"
									placeholder="Full Name"
									className={`w-full p-4 pl-12 border rounded-lg focus:ring-2 ${getColorClass(
										"ring"
									)} focus:outline-none`}
									value={registerFullName}
									onChange={(e) => setRegisterFullName(e.target.value)}
									required
								/>
							</div>
							<div className="relative">
								<FiMail className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
								<input
									type="email"
									placeholder="Email"
									className={`w-full p-4 pl-12 border rounded-lg focus:ring-2 ${getColorClass(
										"ring"
									)} focus:outline-none`}
									value={registerEmail}
									onChange={(e) => setRegisterEmail(e.target.value)}
									required
								/>
							</div>
							<div className="relative">
								<FiLock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
								<input
									type={showRegisterPassword ? "text" : "password"}
									placeholder="Password"
									className={`w-full p-4 pl-12 pr-12 border rounded-lg focus:ring-2 ${getColorClass(
										"ring"
									)} focus:outline-none`}
									value={registerPassword}
									onChange={(e) => setRegisterPassword(e.target.value)}
									required
									minLength="6"
								/>
								<button
									type="button"
									onClick={() => setShowRegisterPassword(!showRegisterPassword)}
									className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showRegisterPassword ? <FiEyeOff /> : <FiEye />}
								</button>
							</div>
							<div className="relative">
								<FiLock className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400" />
								<input
									type={showRegisterConfirmPassword ? "text" : "password"}
									placeholder="Confirm Password"
									className={`w-full p-4 pl-12 pr-12 border rounded-lg focus:ring-2 ${getColorClass(
										"ring"
									)} focus:outline-none`}
									value={registerConfirmPassword}
									onChange={(e) => setRegisterConfirmPassword(e.target.value)}
									required
									minLength="6"
								/>
								<button
									type="button"
									onClick={() =>
										setShowRegisterConfirmPassword(!showRegisterConfirmPassword)
									}
									className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
								>
									{showRegisterConfirmPassword ? <FiEyeOff /> : <FiEye />}
								</button>
							</div>
							<button
								type="submit"
								className={`w-full py-4 px-6 ${getColorClass(
									"bg"
								)} text-white font-bold rounded-lg ${getColorClass(
									"bgHover"
								)} transition-colors`}
							>
								Create Account
							</button>
							<button
								type="button"
								onClick={() => setIsFlipped(false)}
								className="w-full py-4 px-6 bg-gray-400 text-white font-bold rounded-lg hover:bg-gray-500 transition-colors mt-2"
							>
								Back
							</button>
						</form>

						<p className="text-center text-gray-500 mt-4">
							Already have an account?{" "}
							<button
								onClick={() => setIsFlipped(false)}
								className={`font-semibold ${getColorClass(
									"text"
								)} hover:underline`}
							>
								Login here
							</button>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;
