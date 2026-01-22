import React from "react";
import {
	FaFacebook,
	FaTwitter,
	FaInstagram,
	FaLinkedin,
} from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
	const { t } = useLanguage();
	return (
		<footer id="contact" className="bg-green-900 text-white">
			<div className="max-w-6xl mx-auto py-12 px-4">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
					{/* About */}
					<div className="md:col-span-1">
						<h1 className="text-3xl font-bold">AgriTech.</h1>
						<p className="mt-4 text-gray-400">
							{t("প্রযুক্তি এবং উদ্ভাবনের মাধ্যমে কৃষির ভবিষ্যৎ অগ্রগামী করা।", "Pioneering the future of agriculture through technology and innovation.")}
						</p>
					</div>

					{/* Quick Links */}
					<div>
						<h3 className="font-bold text-xl mb-4">{t("দ্রুত লিঙ্ক", "Quick Links")}</h3>
						<ul className="space-y-2">
							<li>
								<a href="#home" className="hover:text-lightgreen">
									{t("হোম", "Home")}
								</a>
							</li>
							<li>
								<a href="#features" className="hover:text-lightgreen">
									{t("বৈশিষ্ট্য", "Features")}
								</a>
							</li>
							<li>
								<a href="#about" className="hover:text-lightgreen">
									{t("সম্পর্কে", "About")}
								</a>
							</li>
						</ul>
					</div>

					{/* Legal */}
					<div>
						<h3 className="font-bold text-xl mb-4">{t("আইনি", "Legal")}</h3>
						<ul className="space-y-2">
							<li>
								<a href="#" className="hover:text-lightgreen">
									{t("গোপনীয়তা নীতি", "Privacy Policy")}
								</a>
							</li>
							<li>
								<a href="#" className="hover:text-lightgreen">
									{t("সেবার শর্তাবলী", "Terms of Service")}
								</a>
							</li>
						</ul>
					</div>

					{/* Contact */}
					<div>
						<h3 className="font-bold text-xl mb-4">{t("আমাদের সাথে যোগাযোগ করুন", "Contact Us")}</h3>
						<p className="text-gray-400">123 Tech Farm Rd, Silicon Valley, CA</p>
						<p className="text-gray-400">contact@agritech.com</p>
						<p className="text-gray-400">+1 (123) 456-7890</p>
					</div>
				</div>

				<div className="mt-8 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center">
					<div className="text-gray-500 text-center md:text-left">
						<p>&copy; 2025 AgriTech. {t("সর্বাধিকার সংরক্ষিত", "All rights reserved")}.</p>
					</div>
					<div className="flex space-x-4 mt-4 md:mt-0">
						<a href="#" className="hover:text-lightgreen">
							<FaFacebook size={24} />
						</a>
						<a href="#" className="hover:text-lightgreen">
							<FaTwitter size={24} />
						</a>
						<a href="#" className="hover:text-lightgreen">
							<FaInstagram size={24} />
						</a>
						<a href="#" className="hover:text-lightgreen">
							<FaLinkedin size={24} />
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
