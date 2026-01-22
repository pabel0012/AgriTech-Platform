import React, { useState, useEffect } from "react";
import Modal from "./Modal";

const News = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedArticle, setSelectedArticle] = useState(null);
	const [articles, setArticles] = useState([]);

	useEffect(() => {
		const fetchNews = async () => {
			try {
				const response = await fetch("http://localhost:8080/api/news");
				if (!response.ok) {
					throw new Error("Network response was not ok");
				}
				const data = await response.json();
				setArticles(data);
			} catch (error) {
				console.error("Failed to fetch news:", error);
				// Optionally, set some fallback data
			}
		};

		fetchNews();
	}, []);

	const handleOpenModal = (article) => {
		setSelectedArticle(article);
		setIsModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		setSelectedArticle(null);
	};

	return (
		<div className="py-20 px-4 bg-white">
			<div className="max-w-6xl mx-auto">
				<h2 className="text-4xl font-bold text-center mb-12 text-green-800">
					Latest in AgriTech
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{articles.map((article) => (
						<div
							key={article.id}
							className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
							onClick={() => handleOpenModal(article)}
						>
							<img
								src={article.imageUrl}
								alt={article.title}
								className="w-full h-48 object-cover"
							/>
							<div className="p-6">
								<h3 className="text-xl font-bold mb-2 text-green-800">
									{article.title}
								</h3>
								<p className="text-gray-600">{article.summary}</p>
							</div>
						</div>
					))}
				</div>
			</div>

			<Modal isOpen={isModalOpen} onClose={handleCloseModal}>
				{selectedArticle && (
					<div>
						<img
							src={selectedArticle.imageUrl}
							alt={selectedArticle.title}
							className="w-full h-64 object-cover rounded-t-lg"
						/>
						<div className="p-6">
							<h2 className="text-3xl font-bold mb-4 text-green-800">
								{selectedArticle.title}
							</h2>
                            <p className="text-sm text-gray-500 mb-4">{selectedArticle.date}</p>
							<p className="text-gray-700 whitespace-pre-wrap">
								{selectedArticle.fullStory}
							</p>
						</div>
					</div>
				)}
			</Modal>
		</div>
	);
};

export default News;
