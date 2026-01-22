import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const Hero = ({ fetchBackendMessage, backendMessage }) => {
	const { t } = useLanguage();
	const slides = [
		{ url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80" }, // Modern farming with technology
		{ url: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&q=80" }, // Crop field with irrigation
		{ url: "https://images.unsplash.com/photo-1595919884369-c01a85f54f1b?w=1920&q=80" }, // Farmer with crops
		{ url: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80" }, // Green agricultural field
		{ url: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=1920&q=80" }, // Smart farming with drone
	];

	const [currentIndex, setCurrentIndex] = useState(0);

	const goToPrevious = () => {
		const isFirstSlide = currentIndex === 0;
		const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
		setCurrentIndex(newIndex);
	};

	const goToNext = () => {
		const isLastSlide = currentIndex === slides.length - 1;
		const newIndex = isLastSlide ? 0 : currentIndex + 1;
		setCurrentIndex(newIndex);
	};

    const goToSlide = (slideIndex) => {
        setCurrentIndex(slideIndex);
    }

	useEffect(() => {
		const timer = setInterval(() => {
			goToNext();
		}, 2000);
		return () => clearInterval(timer);
	}, [currentIndex]);

	// Smooth scroll to features section
	const scrollToFeatures = () => {
		const featuresSection = document.getElementById('features');
		if (featuresSection) {
			featuresSection.scrollIntoView({ 
				behavior: 'smooth',
				block: 'start'
			});
		}
	};

	return (
		<div
			id="home"
			className="relative w-full h-screen flex items-center justify-center text-white"
		>
			{/* Background Slider */}
			<div className="absolute top-0 left-0 w-full h-full">
				{slides.map((slide, slideIndex) => (
					<div
						key={slideIndex}
						className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
							slideIndex === currentIndex ? "opacity-100" : "opacity-0"
						}`}
					>
						<img
							src={slide.url}
							alt={`Modern Agriculture ${slideIndex + 1}`}
							className="w-full h-full object-cover"
						/>
					</div>
				))}
			</div>

			{/* Overlay */}
			<div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>

            {/* Slider Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 z-20">
                <button onClick={goToPrevious} className="text-white/70 hover:text-white">
                    <FaChevronLeft size={40} />
                </button>
                <button onClick={goToNext} className="text-white/70 hover:text-white">
                    <FaChevronRight size={40} />
                </button>
            </div>

            {/* Dot Indicators */}
            <div className="absolute bottom-5 w-full flex justify-center gap-x-2 z-20">
                {slides.map((slide, slideIndex) => (
                    <div key={slideIndex} onClick={() => goToSlide(slideIndex)} className={`w-3 h-3 rounded-full cursor-pointer transition-all ${slideIndex === currentIndex ? 'bg-white' : 'bg-white/50'}`}></div>
                ))}
            </div>

			{/* Hero Content */}
			<div className="relative z-10 text-center px-4">
				<h1 className="text-5xl md:text-7xl font-bold leading-tight">
					{t("প্রযুক্তির সাথে কৃষিকে বিপ্লব ঘটাই", "Revolutionizing Agriculture with Technology")}
				</h1>
				<p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
					{t(
						"আমাদের প্ল্যাটফর্ম অত্যাধুনিক এআই, আইওটি এবং ডেটা বিশ্লেষণ একীভূত করে কৃষির ভবিষ্যৎ নিয়ে আসে। আপনার ফসলের উৎপাদন বৃদ্ধি করুন, সম্পদ অপ্টিমাইজ করুন এবং টেকসই উন্নয়ন করুন।",
						"Our platform integrates cutting-edge AI, IoT, and data analytics to bring you the future of farming. Boost your yield, optimize resources, and grow sustainably."
					)}
				</p>
				<button
					onClick={scrollToFeatures}
					className="mt-8 bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
				>
					{t("আমাদের সমাধান আবিষ্কার করুন", "Discover Our Solutions")}
				</button>
			</div>
		</div>
	);
};

export default Hero;
