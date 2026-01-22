import React, { useState, useEffect } from "react";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Testimonials = () => {
	const [testimonials, setTestimonials] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		const fetchTestimonials = async () => {
			try {
				const response = await fetch("http://localhost:8080/api/testimonials");
				if (!response.ok) {
					throw new Error("Network response was not ok");
				}
				const data = await response.json();
				setTestimonials(data);
			} catch (error) {
				console.error("Failed to fetch testimonials:", error);
			}
		};

		fetchTestimonials();
	}, []);

    const prevTestimonial = () => {
        if (testimonials.length === 0) return;
        const isFirst = currentIndex === 0;
        const newIndex = isFirst ? testimonials.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextTestimonial = () => {
        if (testimonials.length === 0) return;
        const isLast = currentIndex === testimonials.length - 1;
        const newIndex = isLast ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

	return (
		<div className="py-20 px-4 bg-gray-50">
			<div className="max-w-4xl mx-auto">
				<h2 className="text-4xl font-bold text-center mb-12 text-green-800">
					What Our Users Say
				</h2>
                <div className="relative flex items-center justify-center">
                    <button onClick={prevTestimonial} className="absolute -left-4 md:-left-12 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors z-10">
                        <FaChevronLeft size={24} className="text-green-700" />
                    </button>

                    <div className="w-full h-[350px] overflow-hidden">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className={`absolute w-full h-full transition-opacity duration-500 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                            >
                                <div
                                    className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center text-center h-full"
                                >
                                    <FaQuoteLeft
                                        size={30}
                                        className="text-green-600 mb-6"
                                    />
                                    <p className="text-gray-600 text-lg mb-6 flex-grow">
                                        {testimonial.quote}
                                    </p>
                                    <div className="flex items-center flex-col">
                                        <img
                                            src={testimonial.avatarUrl}
                                            alt={testimonial.author}
                                            className="w-16 h-16 rounded-full mb-4 border-2 border-green-200"
                                        />
                                        <div>
                                            <p className="font-bold text-green-800 text-xl">
                                                {testimonial.author}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                {testimonial.company}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button onClick={nextTestimonial} className="absolute -right-4 md:-right-12 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors z-10">
                        <FaChevronRight size={24} className="text-green-700" />
                    </button>
                </div>
			</div>
		</div>
	);
};

export default Testimonials;
