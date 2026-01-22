import React from "react";
import { 
	FiCloud, 
	FiActivity, 
	FiAlertTriangle,
	FiShoppingCart,
	FiMessageSquare,
	FiTrendingUp
} from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext";

const Features = () => {
	const { t } = useLanguage();
	// Farmer-friendly practical features
	const features = [
		{
			icon: <FiCloud size={40} className="text-green-600" />,
			title: t("আবহাওয়ার পূর্বাভাস এবং রিয়েল-টাইম আপডেট", "Weather Forecast & Real-Time Updates"),
			text: t("আপনার অবস্থানের জন্য সঠিক ৭ দিনের আবহাওয়ার পূর্বাভাস পান। বৃষ্টিপাত, তাপমাত্রা এবং আর্দ্রতা পর্যবেক্ষণ করুন এবং কৃষি কার্যক্রম পরিকল্পনা করুন।", "Get accurate 7-day weather predictions for your location. Monitor rainfall, temperature, and humidity to plan farming activities and protect your crops effectively.")
		},
		{
			icon: <FiActivity size={40} className="text-green-600" />,
			title: t("মাটির বিশ্লেষণ এবং পরীক্ষা", "Soil Analysis & Testing"),
			text: t("বিস্তারিত বিশ্লেষণের মাধ্যমে আপনার মাটির স্বাস্থ্য বুঝুন। পিএইচ স্তর, নাইট্রোজেন, ফসফরাস এবং পটাশিয়ামের পরিমাপ পান।", "Understand your soil health with detailed analysis. Get pH levels, nitrogen, phosphorus, and potassium measurements with fertilizer recommendations for optimal crop growth.")
		},
		{
			icon: <FiAlertTriangle size={40} className="text-green-600" />,
			title: t("ফসলের রোগ সনাক্তকরণ", "Crop Disease Detection"),
			text: t("তাৎক্ষণিক রোগ শনাক্তকরণের জন্য ফসলের ছবি আপলোড করুন। কৃত্রিম বুদ্ধিমত্তা প্রযুক্তি কীটপতঙ্গ এবং রোগ সনাক্ত করে।", "Upload crop images for instant disease identification. AI-powered technology detects pests and diseases, providing treatment recommendations to save your harvest.")
		},
		{
			icon: <FiShoppingCart size={40} className="text-green-600" />,
			title: t("প্রকৃত কৃষি আনুষাঙ্গিক", "Authentic Agricultural Accessories"),
			text: t("বিশ্বস্ত সরবরাহকারীদের কাছ থেকে সরাসরি খাঁটি বীজ, সার এবং সরঞ্জাম কিনুন।", "Purchase genuine seeds, fertilizers, pesticides, and farming equipment directly from trusted suppliers at fair prices. Avoid counterfeit products and ensure quality.")
		},
		{
			icon: <FiMessageSquare size={40} className="text-green-600" />,
			title: t("বিশেষজ্ঞ পরামর্শ এবং চ্যাট", "Expert Consultation & Chat"),
			text: t("রিয়েল-টাইম চ্যাটের মাধ্যমে কৃষি বিশেষজ্ঞদের সাথে সরাসরি সংযোগ করুন।", "Connect directly with agricultural experts and experienced farmers through real-time chat. Get instant advice, solutions, and support for all your farming challenges.")
		},
		{
			icon: <FiTrendingUp size={40} className="text-green-600" />,
			title: t("বাজার মূল্য এবং কৃষি সংবাদ", "Market Prices & Agricultural News"),
			text: t("প্রতিদিনের ফসলের বাজার হার এবং সর্বশেষ কৃষি সংবাদ দিয়ে আপডেট থাকুন।", "Stay updated with daily crop market rates, government schemes, and latest agricultural news. Make informed decisions on when to sell for maximum profit.")
		}
	];

	return (
		<div id="features" className="py-20 px-4 bg-gray-50">
			<div className="max-w-6xl mx-auto">
				<h2 className="text-4xl font-bold text-center mb-12 text-green-800">
					{t("আমাদের প্ল্যাটফর্মের মূল বৈশিষ্ট্য", "Key Features of Our Platform")}
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{features.map((feature, index) => (
						<div
							key={index}
							className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
						>
							<div className="mb-4">{feature.icon}</div>
							<h3 className="text-xl font-bold mb-2 text-green-800">
								{feature.title}
							</h3>
							<p className="text-gray-600">{feature.text}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default Features;