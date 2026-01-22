import React, { useEffect, useState, useCallback } from "react";
import {
	getAllUsers,
	createUser,
	updateUser,
	deleteUser,
} from "../utils/adminApi";
import { useAuth } from "../context/AuthContext";
import UserFormModal from "./UserFormModal";
import { Plus, Edit, Trash2, Shield } from "lucide-react";

const UserManagementPage = () => {
	const { user: currentUser } = useAuth();
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingUser, setEditingUser] = useState(null);
	const [feedback, setFeedback] = useState({ message: "", type: "" });

	const fetchUsers = useCallback(async () => {
		setLoading(true);
		const token = localStorage.getItem("token");
		if (!token) {
			setError("Authentication token not found.");
			setLoading(false);
			return;
		}
		const response = await getAllUsers(token);
		if (response.success) {
			setUsers(response.data);
		} else {
			setError(response.error);
		}
		setLoading(false);
	}, []);

	useEffect(() => {
		fetchUsers();
	}, [fetchUsers]);

	const handleOpenModal = (user = null) => {
		setEditingUser(user);
		setIsModalOpen(true);
		setFeedback({ message: "", type: "" });
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		setEditingUser(null);
	};

	const isCurrentUser = (userEmail) => {
		return currentUser && currentUser.email === userEmail;
	};

	const isLastAdmin = () => {
		const adminCount = users.filter((u) => u.role === "ADMIN").length;
		return adminCount <= 1;
	};

	const canDeleteUser = (user) => {
		// Cannot delete yourself
		if (isCurrentUser(user.email)) {
			return false;
		}
		// Cannot delete last admin
		if (user.role === "ADMIN" && isLastAdmin()) {
			return false;
		}
		return true;
	};

	const handleDelete = async (userId) => {
		const userToDelete = users.find((u) => u.id === userId);

		if (!canDeleteUser(userToDelete)) {
			if (isCurrentUser(userToDelete.email)) {
				setFeedback({
					message: "You cannot delete your own account!",
					type: "error",
				});
			} else {
				setFeedback({
					message: "Cannot delete the last admin in the system!",
					type: "error",
				});
			}
			return;
		}

		if (window.confirm("Are you sure you want to delete this user?")) {
			const token = localStorage.getItem("token");
			const response = await deleteUser(userId, token);
			if (response.success) {
				setFeedback({ message: "User deleted successfully!", type: "success" });
				fetchUsers();
			} else {
				setFeedback({ message: response.error, type: "error" });
			}
		}
	};

	const handleSubmit = async (formData) => {
		const token = localStorage.getItem("token");
		let response;
		if (editingUser) {
			response = await updateUser(editingUser.id, formData, token);
		} else {
			response = await createUser(formData, token);
		}

		if (response.success) {
			setFeedback({
				message: editingUser
					? "User updated successfully!"
					: "User created successfully!",
				type: "success",
			});
			handleCloseModal();
			fetchUsers();
		} else {
			setFeedback({ message: response.error, type: "error" });
		}
	};

	return (
		<div>
			<div className="flex justify-between items-center mb-6">
				<h1 className="text-3xl font-bold">User Management</h1>
				<button
					onClick={() => handleOpenModal()}
					className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center"
				>
					<Plus size={20} className="mr-2" />
					Create New User
				</button>
			</div>

			{feedback.message && (
				<div
					className={`p-4 mb-4 rounded-md ${
						feedback.type === "success"
							? "bg-green-100 text-green-800"
							: "bg-red-100 text-red-800"
					}`}
				>
					{feedback.message}
				</div>
			)}

			{loading && <p>Loading users...</p>}
			{error && !loading && <p className="text-red-500">Error: {error}</p>}

			{!loading && !error && (
				<div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
					<table className="min-w-full divide-y divide-gray-200">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									ID
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Full Name
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Email
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Role
								</th>
								<th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
									Actions
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{users.map((user) => (
								<tr
									key={user.id}
									className={isCurrentUser(user.email) ? "bg-blue-50" : ""}
								>
									<td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
										{user.id}
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
										{user.fullName}
										{isCurrentUser(user.email) && (
											<span className="ml-2 text-xs text-blue-600 font-semibold">
												(You)
											</span>
										)}
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
										{user.email}
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<span
											className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
												user.role === "ADMIN"
													? "bg-red-100 text-red-800"
													: user.role === "EXPERT"
													? "bg-purple-100 text-purple-800"
													: "bg-green-100 text-green-800"
											}`}
										>
											{user.role}
										</span>
										{user.role === "ADMIN" && isLastAdmin() && (
											<Shield
												size={16}
												className="inline ml-2 text-red-600"
												title="Last Admin - Protected"
											/>
										)}
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
										<button
											onClick={() => handleOpenModal(user)}
											className="text-indigo-600 hover:text-indigo-900"
											title="Edit"
										>
											<Edit size={20} />
										</button>
										<button
											onClick={() => handleDelete(user.id)}
											className={`ml-4 ${
												canDeleteUser(user)
													? "text-red-600 hover:text-red-900"
													: "text-gray-400 cursor-not-allowed"
											}`}
											title={
												!canDeleteUser(user)
													? isCurrentUser(user.email)
														? "Cannot delete your own account"
														: "Cannot delete last admin"
													: "Delete"
											}
											disabled={!canDeleteUser(user)}
										>
											<Trash2 size={20} />
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			<UserFormModal
				isOpen={isModalOpen}
				onClose={handleCloseModal}
				onSubmit={handleSubmit}
				user={editingUser}
			/>
		</div>
	);
};

export default UserManagementPage;
