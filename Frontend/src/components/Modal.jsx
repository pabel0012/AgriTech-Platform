import React from "react";
import { FaTimes } from "react-icons/fa";

const Modal = ({ isOpen, onClose, children }) => {
	if (!isOpen) return null;

	return (
		<div
			className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300"
			onClick={onClose}
		>
			<div
				className="relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8"
				onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
			>
				<button
					onClick={onClose}
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
				>
					<FaTimes size={25} />
				</button>
				{children}
			</div>
		</div>
	);
};

export default Modal;
