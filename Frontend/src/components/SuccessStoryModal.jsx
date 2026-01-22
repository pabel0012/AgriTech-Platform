import React, { useState, useEffect } from 'react';
import { FiX, FiCheckCircle, FiTrendingUp, FiDroplet, FiLoader } from 'react-icons/fi';

const SuccessStoryModal = ({ story, onClose }) => {
	const [details, setDetails] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchStoryDetails = async () => {
			try {
				setLoading(true);
				// Fetch from backend API
				const response = await fetch(`http://localhost:8080/api/success-stories/${story.id}`);
				
				if (!response.ok) {
					throw new Error('Failed to fetch story details');
				}
				
				const data = await response.json();
				
				// Parse JSON strings
				const parsedData = {
					...data,
					mainChallenges: typeof data.mainChallenges === 'string' ? JSON.parse(data.mainChallenges) : data.mainChallenges,
					solutions: typeof data.solutions === 'string' ? JSON.parse(data.solutions) : data.solutions,
					results: typeof data.results === 'string' ? JSON.parse(data.results) : data.results,
					toolsUsed: typeof data.toolsUsed === 'string' ? JSON.parse(data.toolsUsed) : data.toolsUsed,
				};
				
				setDetails(parsedData);
				setError(null);
			} catch (err) {
				console.error('Error fetching story details:', err);
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		if (story?.id) {
			fetchStoryDetails();
		}
	}, [story]);

	if (!story) return null;

	// Loading state
	if (loading) {
		return (
			<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
				<div className="bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center gap-4">
					<FiLoader size={48} className="text-green-600 animate-spin" />
					<p className="text-gray-700 font-semibold">Loading story details...</p>
				</div>
			</div>
		);
	}

	// Error state
	if (error || !details) {
		return (
			<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
				<div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
					<div className="text-center">
						<p className="text-red-600 font-bold mb-4">Unable to load story details</p>
						<p className="text-gray-600 mb-6">{error || 'No data available'}</p>
						<button
							onClick={onClose}
							className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold"
						>
							Close
						</button>
					</div>
				</div>
			</div>
		);
	}

	const colorClasses = {
		green: { bg: 'bg-green-50', header: 'bg-gradient-to-r from-green-500 to-green-600', badge: 'bg-green-100 text-green-700' },
		orange: { bg: 'bg-orange-50', header: 'bg-gradient-to-r from-orange-500 to-orange-600', badge: 'bg-orange-100 text-orange-700' },
		pink: { bg: 'bg-pink-50', header: 'bg-gradient-to-r from-pink-500 to-pink-600', badge: 'bg-pink-100 text-pink-700' }
	};

	const colors = colorClasses[details.color] || colorClasses.green;

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
			<div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
				{/* Header */}
				<div className={`${colors.header} text-white p-6 flex justify-between items-start`}>
					<div>
						<h2 className="text-3xl font-bold mb-2">{details.title}</h2>
						<p className="text-lg opacity-90">{details.farmer} • {details.location}</p>
					</div>
					<button
						onClick={onClose}
						className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition"
					>
						<FiX size={28} />
					</button>
				</div>

				{/* Content */}
				<div className={`${colors.bg} p-8`}>

					{/* Basic Info */}
					<div className="grid grid-cols-4 gap-4 mb-8">
						<div className="bg-white rounded-lg p-4 text-center shadow-sm">
							<p className="text-gray-600 text-sm">Age</p>
							<p className="text-2xl font-bold text-gray-800">{details.age}</p>
						</div>
						<div className="bg-white rounded-lg p-4 text-center shadow-sm">
							<p className="text-gray-600 text-sm">Farm Size</p>
							<p className="text-2xl font-bold text-gray-800">{details.farmSize}</p>
						</div>
						<div className="bg-white rounded-lg p-4 text-center shadow-sm">
							<p className="text-gray-600 text-sm">Experience</p>
							<p className="text-2xl font-bold text-gray-800">{details.experience}</p>
						</div>
						<div className="bg-white rounded-lg p-4 text-center shadow-sm">
							<p className="text-gray-600 text-sm">ROI</p>
							<p className="text-2xl font-bold text-gray-800">{details.roi}</p>
						</div>
					</div>

					{/* Testimonial */}
					{details.testimonial && (
						<div className="bg-white rounded-xl p-6 mb-8 border-l-4 border-yellow-400 shadow-md">
							<p className="text-gray-700 italic text-lg">"{details.testimonial}"</p>
							<p className="text-gray-600 mt-4 text-sm">- {details.farmer}</p>
						</div>
					)}

					{/* Before & After Comparison */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
						{/* Yield */}
						<div className="bg-white rounded-lg p-6 shadow-md">
							<div className="flex items-center gap-2 mb-4">
								<FiTrendingUp className="text-green-600" size={24} />
								<h3 className="font-bold text-lg text-gray-800">Yield Increase</h3>
							</div>
							<div className="space-y-3">
								<div>
									<p className="text-gray-600 text-sm">Before</p>
									<p className="text-2xl font-bold text-red-500">{details.beforeYield}</p>
								</div>
								<div>
									<p className="text-gray-600 text-sm">After</p>
									<p className="text-2xl font-bold text-green-600">{details.afterYield}</p>
								</div>
								<div className="bg-green-100 rounded p-2 text-center">
									<p className="text-green-700 font-bold">{details.yieldIncrease} Increase</p>
								</div>
							</div>
						</div>

						{/* Water Savings */}
						<div className="bg-white rounded-lg p-6 shadow-md">
							<div className="flex items-center gap-2 mb-4">
								<FiDroplet className="text-blue-600" size={24} />
								<h3 className="font-bold text-lg text-gray-800">Water Savings</h3>
							</div>
							<div className="space-y-3">
								<div>
									<p className="text-gray-600 text-sm">Before</p>
									<p className="text-2xl font-bold text-red-500">{details.waterBefore}</p>
								</div>
								<div>
									<p className="text-gray-600 text-sm">After</p>
									<p className="text-2xl font-bold text-blue-600">{details.waterAfter}</p>
								</div>
								<div className="bg-blue-100 rounded p-2 text-center">
									<p className="text-blue-700 font-bold">{details.waterSaved} Saved</p>
								</div>
							</div>
						</div>
					</div>

					{/* Challenges & Solutions */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
						{/* Challenges */}
						{details.mainChallenges && (
							<div className="bg-white rounded-lg p-6 shadow-md">
								<h3 className="font-bold text-lg text-gray-800 mb-4">Main Challenges</h3>
								<ul className="space-y-2">
									{details.mainChallenges.map((challenge, idx) => (
										<li key={idx} className="text-gray-700 flex items-start gap-2">
											<span className="text-red-500 font-bold mt-1">×</span>
											<span>{challenge}</span>
										</li>
									))}
								</ul>
							</div>
						)}

						{/* Solutions */}
						{details.solutions && (
							<div className="bg-white rounded-lg p-6 shadow-md">
								<h3 className="font-bold text-lg text-gray-800 mb-4">Solutions Implemented</h3>
								<ul className="space-y-2">
									{details.solutions.map((solution, idx) => (
										<li key={idx} className="text-gray-700 flex items-start gap-2">
											<FiCheckCircle className="text-green-600 mt-1 flex-shrink-0" size={20} />
											<span>{solution}</span>
										</li>
									))}
								</ul>
							</div>
						)}
					</div>

					{/* Results */}
					{details.results && (
						<div className="bg-white rounded-lg p-6 shadow-md mb-8">
							<h3 className="font-bold text-lg text-gray-800 mb-4">Key Results</h3>
							<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
								{details.results.map((result, idx) => (
									<div key={idx} className={`${colors.badge} rounded-lg p-4 text-center font-semibold`}>
										{result}
									</div>
								))}
							</div>
						</div>
					)}

					{/* Tools Used */}
					{details.toolsUsed && (
						<div className="bg-white rounded-lg p-6 shadow-md mb-8">
							<h3 className="font-bold text-lg text-gray-800 mb-4">Tools & Features Used</h3>
							<div className="flex flex-wrap gap-3">
								{details.toolsUsed.map((tool, idx) => (
									<span key={idx} className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-full font-semibold text-sm">
										{tool}
									</span>
								))}
							</div>
						</div>
					)}

					{/* Investment & ROI */}
					<div className="grid grid-cols-2 gap-6 bg-white rounded-lg p-6 shadow-md">
						<div>
							<p className="text-gray-600 text-sm">Initial Investment</p>
							<p className="text-3xl font-bold text-gray-800">₹{details.investment}</p>
						</div>
						<div>
							<p className="text-gray-600 text-sm">Return on Investment</p>
							<p className="text-3xl font-bold text-green-600">{details.roi}</p>
						</div>
					</div>

				</div>

				{/* Footer */}
				<div className="bg-gray-100 px-8 py-4 flex justify-end gap-4">
					<button
						onClick={onClose}
						className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-semibold"
					>
						Close
					</button>
				</div>
			</div>
		</div>
	);
};

export default SuccessStoryModal;
