import React, { useState, useEffect, useMemo } from "react";
import {
	FiChevronDown,
	FiChevronUp,
	FiSearch,
	FiX,
	FiAlertTriangle,
	FiShield,
	FiFilter,
} from "react-icons/fi";
import {
	ShoppingCart,
	Search,
	Plus,
	Minus,
	X,
	Check,
	Package,
	AlertCircle,
	Truck,
	Download,
	Bug,
	Leaf,
	Droplets,
	Thermometer,
	Wind,
	Sun,
	CloudRain,
	Sprout,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

// Comprehensive Pest & Disease Database
const pestDiseaseDatabase = [
	// PESTS
	{
		id: 1,
		name: "Aphids",
		nameBengali: "জাব পোকা",
		type: "pest",
		category: "Insect",
		affectedCrops: ["Tomato", "Potato", "Wheat", "Rice", "Vegetables"],
		symptoms: ["Curled leaves", "Sticky honeydew", "Yellowing leaves", "Stunted growth"],
		symptomsBengali: ["পাতা কুঁকড়ে যাওয়া", "আঠালো মধু", "পাতা হলুদ হওয়া", "বৃদ্ধি ব্যাহত"],
		severity: "Medium",
		seasonActive: "Spring, Summer",
		treatment: "Apply neem oil spray, introduce ladybugs as natural predators, use insecticidal soap",
		treatmentBengali: "নিম তেল স্প্রে করুন, প্রাকৃতিক শিকারী হিসেবে লেডিবাগ ছাড়ুন, কীটনাশক সাবান ব্যবহার করুন",
		prevention: "Regular inspection, remove weeds, use reflective mulches, companion planting with garlic",
		preventionBengali: "নিয়মিত পরিদর্শন, আগাছা অপসারণ, প্রতিফলিত মাল্চ ব্যবহার, রসুনের সাথে সহচর রোপণ",
		image: "🐛",
		color: "bg-green-100 border-green-400"
	},
	{
		id: 2,
		name: "Whiteflies",
		nameBengali: "সাদা মাছি",
		type: "pest",
		category: "Insect",
		affectedCrops: ["Tomato", "Cotton", "Brinjal", "Cucumber", "Beans"],
		symptoms: ["White insects under leaves", "Yellowing", "Sooty mold", "Leaf drop"],
		symptomsBengali: ["পাতার নিচে সাদা পোকা", "হলুদ হওয়া", "কালো ছত্রাক", "পাতা ঝরে যাওয়া"],
		severity: "High",
		seasonActive: "Summer, Monsoon",
		treatment: "Yellow sticky traps, neem oil, pyrethrin-based sprays, reflective mulches",
		treatmentBengali: "হলুদ আঠালো ফাঁদ, নিম তেল, পাইরেথ্রিন ভিত্তিক স্প্রে, প্রতিফলিত মাল্চ",
		prevention: "Remove infected plants, avoid over-fertilization, use row covers",
		preventionBengali: "সংক্রমিত গাছ সরান, অতিরিক্ত সার এড়িয়ে চলুন, সারি কভার ব্যবহার করুন",
		image: "🦟",
		color: "bg-yellow-100 border-yellow-400"
	},
	{
		id: 3,
		name: "Stem Borer",
		nameBengali: "মাজরা পোকা",
		type: "pest",
		category: "Insect",
		affectedCrops: ["Rice", "Sugarcane", "Corn", "Wheat"],
		symptoms: ["Dead heart", "White ear", "Tunneling in stem", "Wilting"],
		symptomsBengali: ["ডেড হার্ট", "সাদা শীষ", "কান্ডে সুড়ঙ্গ", "শুকিয়ে যাওয়া"],
		severity: "High",
		seasonActive: "Monsoon, Post-monsoon",
		treatment: "Pheromone traps, Trichogramma release, carbofuran granules, light traps",
		treatmentBengali: "ফেরোমন ফাঁদ, ট্রাইকোগ্রামা ছাড়া, কার্বোফুরান দানা, আলো ফাঁদ",
		prevention: "Crop rotation, destroy stubbles, early planting, resistant varieties",
		preventionBengali: "শস্য আবর্তন, খড় ধ্বংস, তাড়াতাড়ি রোপণ, প্রতিরোধী জাত",
		image: "🐛",
		color: "bg-red-100 border-red-400"
	},
	{
		id: 4,
		name: "Cutworms",
		nameBengali: "কাটুই পোকা",
		type: "pest",
		category: "Insect",
		affectedCrops: ["Tomato", "Cabbage", "Corn", "Beans", "Lettuce"],
		symptoms: ["Seedlings cut at base", "Wilted plants", "Missing plants", "Night feeding damage"],
		symptomsBengali: ["চারার গোড়া কাটা", "শুকিয়ে যাওয়া গাছ", "গাছ অদৃশ্য", "রাতে খাওয়ার ক্ষতি"],
		severity: "Medium",
		seasonActive: "Spring, Early Summer",
		treatment: "Bacillus thuringiensis (Bt), diatomaceous earth, handpicking at night",
		treatmentBengali: "ব্যাসিলাস থুরিনজিয়েনসিস (বিটি), ডায়াটোমেসিয়াস আর্থ, রাতে হাতে ধরা",
		prevention: "Collar barriers around seedlings, clean cultivation, remove debris",
		preventionBengali: "চারার চারপাশে কলার বাধা, পরিষ্কার চাষ, ধ্বংসাবশেষ অপসারণ",
		image: "🐛",
		color: "bg-gray-100 border-gray-400"
	},
	{
		id: 5,
		name: "Fruit Fly",
		nameBengali: "ফল মাছি",
		type: "pest",
		category: "Insect",
		affectedCrops: ["Mango", "Guava", "Cucumber", "Bitter Gourd", "Tomato"],
		symptoms: ["Fruit punctures", "Larval tunnels", "Premature fruit drop", "Rotting fruits"],
		symptomsBengali: ["ফলে ছিদ্র", "লার্ভার সুড়ঙ্গ", "অকালে ফল ঝরা", "পচা ফল"],
		severity: "High",
		seasonActive: "Summer, Monsoon",
		treatment: "Methyl eugenol traps, protein bait spray, bagging fruits, spinosad",
		treatmentBengali: "মিথাইল ইউজেনল ফাঁদ, প্রোটিন টোপ স্প্রে, ফল ব্যাগিং, স্পিনোস্যাড",
		prevention: "Field sanitation, early harvest, destroy fallen fruits, crop rotation",
		preventionBengali: "মাঠ পরিষ্কার, তাড়াতাড়ি ফসল তোলা, পড়া ফল ধ্বংস, শস্য আবর্তন",
		image: "🪰",
		color: "bg-orange-100 border-orange-400"
	},
	{
		id: 6,
		name: "Red Spider Mite",
		nameBengali: "লাল মাকড়সা মাইট",
		type: "pest",
		category: "Mite",
		affectedCrops: ["Brinjal", "Okra", "Cotton", "Tea", "Apple"],
		symptoms: ["Webbing on leaves", "Bronze/yellow leaves", "Tiny red dots", "Leaf drop"],
		symptomsBengali: ["পাতায় জাল", "ব্রোঞ্জ/হলুদ পাতা", "ক্ষুদ্র লাল বিন্দু", "পাতা ঝরা"],
		severity: "High",
		seasonActive: "Hot dry weather",
		treatment: "Miticides (abamectin), sulfur dust, neem oil, predatory mites",
		treatmentBengali: "মাইটিসাইড (অ্যাবামেক্টিন), সালফার ধুলো, নিম তেল, শিকারী মাইট",
		prevention: "Maintain humidity, avoid dusty conditions, regular water spray",
		preventionBengali: "আর্দ্রতা বজায় রাখুন, ধুলোময় অবস্থা এড়িয়ে চলুন, নিয়মিত জল স্প্রে",
		image: "🕷️",
		color: "bg-red-100 border-red-400"
	},
	{
		id: 7,
		name: "Grasshopper",
		nameBengali: "ঘাসফড়িং",
		type: "pest",
		category: "Insect",
		affectedCrops: ["Rice", "Wheat", "Corn", "Vegetables", "Pulses"],
		symptoms: ["Chewed leaves", "Defoliation", "Crop damage", "Irregular leaf edges"],
		symptomsBengali: ["চিবানো পাতা", "পাতা ঝরা", "ফসলের ক্ষতি", "অনিয়মিত পাতার প্রান্ত"],
		severity: "Medium",
		seasonActive: "Summer, Monsoon",
		treatment: "Carbaryl dust, malathion spray, neem-based pesticides, biological control",
		treatmentBengali: "কার্বারিল ধুলো, ম্যালাথিয়ন স্প্রে, নিম ভিত্তিক কীটনাশক, জৈবিক নিয়ন্ত্রণ",
		prevention: "Deep plowing, destroy egg masses, maintain natural predators",
		preventionBengali: "গভীর চাষ, ডিমের গুচ্ছ ধ্বংস, প্রাকৃতিক শিকারী বজায় রাখুন",
		image: "🦗",
		color: "bg-green-100 border-green-400"
	},
	{
		id: 8,
		name: "Snails & Slugs",
		nameBengali: "শামুক ও স্লাগ",
		type: "pest",
		category: "Mollusk",
		affectedCrops: ["Lettuce", "Cabbage", "Strawberry", "Beans", "Flowers"],
		symptoms: ["Slime trails", "Irregular holes in leaves", "Night feeding damage", "Seedling damage"],
		symptomsBengali: ["আঠালো চিহ্ন", "পাতায় অনিয়মিত ছিদ্র", "রাতে খাওয়ার ক্ষতি", "চারার ক্ষতি"],
		severity: "Low",
		seasonActive: "Rainy season, Cool weather",
		treatment: "Iron phosphate baits, beer traps, diatomaceous earth, handpicking",
		treatmentBengali: "আয়রন ফসফেট টোপ, বিয়ার ফাঁদ, ডায়াটোমেসিয়াস আর্থ, হাতে তোলা",
		prevention: "Remove debris, copper barriers, reduce mulch near plants",
		preventionBengali: "ধ্বংসাবশেষ অপসারণ, তামার বাধা, গাছের কাছে মাল্চ কমান",
		image: "🐌",
		color: "bg-blue-100 border-blue-400"
	},
	// DISEASES
	{
		id: 9,
		name: "Late Blight",
		nameBengali: "নাবী ধসা রোগ",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Potato", "Tomato"],
		symptoms: ["Water-soaked lesions", "White mold on leaves", "Brown spots", "Rapid plant death"],
		symptomsBengali: ["জল ভেজা ক্ষত", "পাতায় সাদা ছাতা", "বাদামী দাগ", "দ্রুত গাছ মরা"],
		severity: "High",
		seasonActive: "Cool, humid weather",
		treatment: "Metalaxyl + Mancozeb, copper fungicides, remove infected plants",
		treatmentBengali: "মেটালাক্সিল + ম্যানকোজেব, কপার ছত্রাকনাশক, সংক্রমিত গাছ সরান",
		prevention: "Resistant varieties, proper spacing, avoid overhead irrigation, crop rotation",
		preventionBengali: "প্রতিরোধী জাত, সঠিক দূরত্ব, উপরি সেচ এড়িয়ে চলুন, শস্য আবর্তন",
		image: "🍂",
		color: "bg-amber-100 border-amber-400"
	},
	{
		id: 10,
		name: "Early Blight",
		nameBengali: "আগাম ধসা রোগ",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Tomato", "Potato", "Eggplant"],
		symptoms: ["Target-like spots", "Lower leaf yellowing", "Concentric rings", "Defoliation"],
		symptomsBengali: ["লক্ষ্যের মতো দাগ", "নিচের পাতা হলুদ", "কেন্দ্রীভূত বলয়", "পাতা ঝরা"],
		severity: "Medium",
		seasonActive: "Warm, humid weather",
		treatment: "Mancozeb, chlorothalonil, azoxystrobin, remove lower infected leaves",
		treatmentBengali: "ম্যানকোজেব, ক্লোরোথালোনিল, অ্যাজোক্সিস্ট্রোবিন, নিচের সংক্রমিত পাতা সরান",
		prevention: "Mulching, proper spacing, stake plants, avoid wetting foliage",
		preventionBengali: "মাল্চিং, সঠিক দূরত্ব, গাছে খুঁটি দিন, পাতা ভেজানো এড়িয়ে চলুন",
		image: "🍃",
		color: "bg-yellow-100 border-yellow-400"
	},
	{
		id: 11,
		name: "Powdery Mildew",
		nameBengali: "পাউডারি মিলডিউ",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Cucumber", "Squash", "Grapes", "Wheat", "Roses"],
		symptoms: ["White powdery coating", "Distorted leaves", "Yellowing", "Stunted growth"],
		symptomsBengali: ["সাদা গুঁড়ো আবরণ", "বিকৃত পাতা", "হলুদ হওয়া", "বৃদ্ধি ব্যাহত"],
		severity: "Medium",
		seasonActive: "Warm, dry weather",
		treatment: "Sulfur spray, potassium bicarbonate, neem oil, milk spray (1:9)",
		treatmentBengali: "সালফার স্প্রে, পটাশিয়াম বাইকার্বোনেট, নিম তেল, দুধ স্প্রে (১:৯)",
		prevention: "Good air circulation, resistant varieties, avoid overcrowding",
		preventionBengali: "ভালো বায়ু চলাচল, প্রতিরোধী জাত, অতিরিক্ত ঘনত্ব এড়িয়ে চলুন",
		image: "⚪",
		color: "bg-gray-100 border-gray-400"
	},
	{
		id: 12,
		name: "Downy Mildew",
		nameBengali: "ডাউনি মিলডিউ",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Cucumber", "Grapes", "Onion", "Lettuce", "Spinach"],
		symptoms: ["Yellow patches on leaves", "Gray-purple fuzz underneath", "Leaf curling", "Plant death"],
		symptomsBengali: ["পাতায় হলুদ প্যাচ", "নিচে ধূসর-বেগুনি তুলতুলে", "পাতা কুঁকড়ানো", "গাছ মরা"],
		severity: "High",
		seasonActive: "Cool, moist conditions",
		treatment: "Metalaxyl, fosetyl-al, copper hydroxide, remove infected leaves",
		treatmentBengali: "মেটালাক্সিল, ফসেটিল-আল, কপার হাইড্রক্সাইড, সংক্রমিত পাতা সরান",
		prevention: "Morning irrigation, good drainage, crop rotation, resistant varieties",
		preventionBengali: "সকালে সেচ, ভালো নিষ্কাশন, শস্য আবর্তন, প্রতিরোধী জাত",
		image: "💧",
		color: "bg-purple-100 border-purple-400"
	},
	{
		id: 13,
		name: "Bacterial Wilt",
		nameBengali: "ব্যাকটেরিয়াল উইল্ট",
		type: "disease",
		category: "Bacterial",
		affectedCrops: ["Tomato", "Potato", "Brinjal", "Pepper", "Banana"],
		symptoms: ["Sudden wilting", "Yellowing", "Brown vascular tissue", "Bacterial ooze test positive"],
		symptomsBengali: ["হঠাৎ শুকিয়ে যাওয়া", "হলুদ হওয়া", "বাদামী ভাস্কুলার টিস্যু", "ব্যাকটেরিয়া ঝরা পরীক্ষা ইতিবাচক"],
		severity: "High",
		seasonActive: "Hot, wet weather",
		treatment: "No chemical cure - remove and destroy infected plants, solarization",
		treatmentBengali: "কোনো রাসায়নিক প্রতিকার নেই - সংক্রমিত গাছ সরান ও ধ্বংস করুন, সোলারাইজেশন",
		prevention: "Resistant varieties, crop rotation (4+ years), clean tools, well-drained soil",
		preventionBengali: "প্রতিরোধী জাত, শস্য আবর্তন (৪+ বছর), পরিষ্কার যন্ত্রপাতি, সুনিষ্কাশিত মাটি",
		image: "🥀",
		color: "bg-red-100 border-red-400"
	},
	{
		id: 14,
		name: "Rice Blast",
		nameBengali: "ধানের ব্লাস্ট",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Rice"],
		symptoms: ["Diamond-shaped lesions", "Gray center with brown border", "Neck rot", "Empty grains"],
		symptomsBengali: ["হীরার আকৃতির ক্ষত", "বাদামী সীমানায় ধূসর কেন্দ্র", "গলা পচা", "খালি দানা"],
		severity: "High",
		seasonActive: "Humid weather, heavy dew",
		treatment: "Tricyclazole, isoprothiolane, carbendazim, silicon application",
		treatmentBengali: "ট্রাইসাইক্লাজোল, আইসোপ্রোথিওলেন, কার্বেন্ডাজিম, সিলিকন প্রয়োগ",
		prevention: "Resistant varieties, balanced fertilization, proper water management",
		preventionBengali: "প্রতিরোধী জাত, সুষম সার, সঠিক জল ব্যবস্থাপনা",
		image: "🌾",
		color: "bg-amber-100 border-amber-400"
	},
	{
		id: 15,
		name: "Rust Disease",
		nameBengali: "মরিচা রোগ",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Wheat", "Coffee", "Beans", "Corn", "Roses"],
		symptoms: ["Orange-red pustules", "Powdery spores", "Leaf yellowing", "Premature leaf drop"],
		symptomsBengali: ["কমলা-লাল ফোস্কা", "গুঁড়ো স্পোর", "পাতা হলুদ হওয়া", "অকালে পাতা ঝরা"],
		severity: "High",
		seasonActive: "Cool, moist weather",
		treatment: "Propiconazole, tebuconazole, mancozeb, sulfur sprays",
		treatmentBengali: "প্রোপিকোনাজোল, টেবুকোনাজোল, ম্যানকোজেব, সালফার স্প্রে",
		prevention: "Resistant varieties, proper spacing, remove volunteer plants, early planting",
		preventionBengali: "প্রতিরোধী জাত, সঠিক দূরত্ব, স্বেচ্ছাসেবী গাছ সরান, তাড়াতাড়ি রোপণ",
		image: "🟠",
		color: "bg-orange-100 border-orange-400"
	},
	{
		id: 16,
		name: "Anthracnose",
		nameBengali: "অ্যানথ্রাকনোজ",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Mango", "Chili", "Beans", "Cucumber", "Papaya"],
		symptoms: ["Sunken lesions", "Pink spore masses", "Fruit rot", "Leaf spots with dark edges"],
		symptomsBengali: ["ডোবা ক্ষত", "গোলাপী স্পোর গুচ্ছ", "ফল পচা", "গাঢ় প্রান্তে পাতার দাগ"],
		severity: "Medium",
		seasonActive: "Warm, humid weather",
		treatment: "Copper fungicides, mancozeb, carbendazim, remove infected parts",
		treatmentBengali: "কপার ছত্রাকনাশক, ম্যানকোজেব, কার্বেন্ডাজিম, সংক্রমিত অংশ সরান",
		prevention: "Clean seeds, crop rotation, proper spacing, avoid overhead irrigation",
		preventionBengali: "পরিষ্কার বীজ, শস্য আবর্তন, সঠিক দূরত্ব, উপরি সেচ এড়িয়ে চলুন",
		image: "🟤",
		color: "bg-red-100 border-red-400"
	},
	{
		id: 17,
		name: "Fusarium Wilt",
		nameBengali: "ফিউজেরিয়াম উইল্ট",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Tomato", "Banana", "Cotton", "Watermelon", "Chickpea"],
		symptoms: ["Yellowing one side", "Wilting during day", "Brown vascular tissue", "Stunted growth"],
		symptomsBengali: ["এক পাশে হলুদ হওয়া", "দিনে শুকিয়ে যাওয়া", "বাদামী ভাস্কুলার টিস্যু", "বৃদ্ধি ব্যাহত"],
		severity: "High",
		seasonActive: "Warm soil temperatures",
		treatment: "No effective chemical control - use resistant varieties, soil solarization",
		treatmentBengali: "কার্যকর রাসায়নিক নিয়ন্ত্রণ নেই - প্রতিরোধী জাত ব্যবহার করুন, মাটি সোলারাইজেশন",
		prevention: "Resistant varieties, long crop rotation, clean planting material, pH management",
		preventionBengali: "প্রতিরোধী জাত, দীর্ঘ শস্য আবর্তন, পরিষ্কার রোপণ সামগ্রী, পিএইচ ব্যবস্থাপনা",
		image: "🥀",
		color: "bg-yellow-100 border-yellow-400"
	},
	{
		id: 18,
		name: "Mosaic Virus",
		nameBengali: "মোজাইক ভাইরাস",
		type: "disease",
		category: "Viral",
		affectedCrops: ["Tomato", "Tobacco", "Cucumber", "Papaya", "Beans"],
		symptoms: ["Mottled leaves", "Yellow-green pattern", "Leaf curling", "Stunted growth", "Reduced yield"],
		symptomsBengali: ["দাগযুক্ত পাতা", "হলুদ-সবুজ প্যাটার্ন", "পাতা কুঁকড়ানো", "বৃদ্ধি ব্যাহত", "ফলন কমা"],
		severity: "High",
		seasonActive: "Year-round (vector dependent)",
		treatment: "No cure - remove infected plants, control aphid vectors",
		treatmentBengali: "কোনো প্রতিকার নেই - সংক্রমিত গাছ সরান, জাব পোকা বাহক নিয়ন্ত্রণ করুন",
		prevention: "Virus-free seeds, control vectors, sanitize tools, resistant varieties",
		preventionBengali: "ভাইরাসমুক্ত বীজ, বাহক নিয়ন্ত্রণ, যন্ত্রপাতি জীবাণুমুক্ত করুন, প্রতিরোধী জাত",
		image: "🦠",
		color: "bg-green-100 border-green-400"
	},
	{
		id: 19,
		name: "Root Rot",
		nameBengali: "শিকড় পচা",
		type: "disease",
		category: "Fungal",
		affectedCrops: ["Beans", "Peas", "Peppers", "Tomato", "Ornamentals"],
		symptoms: ["Brown/black roots", "Wilting", "Yellowing lower leaves", "Stunted growth", "Plant collapse"],
		symptomsBengali: ["বাদামী/কালো শিকড়", "শুকিয়ে যাওয়া", "নিচের পাতা হলুদ", "বৃদ্ধি ব্যাহত", "গাছ ভেঙে পড়া"],
		severity: "High",
		seasonActive: "Wet, poorly drained conditions",
		treatment: "Metalaxyl drench, trichoderma application, improve drainage, reduce watering",
		treatmentBengali: "মেটালাক্সিল ড্রেঞ্চ, ট্রাইকোডার্মা প্রয়োগ, নিষ্কাশন উন্নত করুন, জল কমান",
		prevention: "Well-drained soil, raised beds, avoid overwatering, crop rotation",
		preventionBengali: "সুনিষ্কাশিত মাটি, উঁচু বেড, অতিরিক্ত জল এড়িয়ে চলুন, শস্য আবর্তন",
		image: "🌱",
		color: "bg-amber-100 border-amber-400"
	},
	{
		id: 20,
		name: "Leaf Curl Virus",
		nameBengali: "পাতা কোঁকড়ানো ভাইরাস",
		type: "disease",
		category: "Viral",
		affectedCrops: ["Tomato", "Chili", "Cotton", "Papaya", "Tobacco"],
		symptoms: ["Upward leaf curling", "Stunted growth", "Yellowing", "Vein thickening", "Reduced fruits"],
		symptomsBengali: ["উপরের দিকে পাতা কোঁকড়ানো", "বৃদ্ধি ব্যাহত", "হলুদ হওয়া", "শিরা মোটা হওয়া", "ফল কমা"],
		severity: "High",
		seasonActive: "Summer (whitefly season)",
		treatment: "No cure - remove infected plants immediately, control whiteflies",
		treatmentBengali: "কোনো প্রতিকার নেই - সংক্রমিত গাছ অবিলম্বে সরান, সাদা মাছি নিয়ন্ত্রণ করুন",
		prevention: "Resistant varieties, control whiteflies, reflective mulches, neem oil sprays",
		preventionBengali: "প্রতিরোধী জাত, সাদা মাছি নিয়ন্ত্রণ, প্রতিফলিত মাল্চ, নিম তেল স্প্রে",
		image: "🍃",
		color: "bg-green-100 border-green-400"
	}
];

const FeaturesPage = () => {
	const { user } = useAuth();
	const { t } = useLanguage();
	const [selectedCrop, setSelectedCrop] = useState(null);
	const [currentTime, setCurrentTime] = useState(new Date()); // Real-time ticker
	const [openFAQ, setOpenFAQ] = useState(null);
	const [soilAnalysisResult, setSoilAnalysisResult] = useState(null);
	const [analyzingSoil, setAnalyzingSoil] = useState(false);
	const [soilUploadedImage, setSoilUploadedImage] = useState(null);
	const [soilImagePreview, setSoilImagePreview] = useState(null);
	const [diseaseDetectionResult, setDiseaseDetectionResult] = useState(null);
	const [detectingDisease, setDetectingDisease] = useState(false);
	
	// Real-time timer - updates every minute for season/crop changes
	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentTime(new Date());
		}, 60000); // Update every 60 seconds for minute-level precision
		
		return () => clearInterval(interval);
	}, []);
	const [uploadedImage, setUploadedImage] = useState(null);
	const [error, setError] = useState(null);
	const [showLoginModal, setShowLoginModal] = useState(false);
	const [loginModalMessage, setLoginModalMessage] = useState("");

	// Pest & Disease Control State
	const [pestSearchQuery, setPestSearchQuery] = useState("");
	const [pestTypeFilter, setPestTypeFilter] = useState("all");
	const [pestCategoryFilter, setPestCategoryFilter] = useState("all");
	const [pestCropFilter, setPestCropFilter] = useState("all");
	const [selectedPestDisease, setSelectedPestDisease] = useState(null);
	const [showPestDetailModal, setShowPestDetailModal] = useState(false);

	// Simple Irrigation Control State
	const [irrigationZones, setIrrigationZones] = useState([
		{ id: 1, isActive: false },
		{ id: 2, isActive: false },
		{ id: 3, isActive: false },
		{ id: 4, isActive: false },
	]);
	const [irrigationWeather, setIrrigationWeather] = useState({
		temperature: 28,
		humidity: 65,
	});
	const [irrigationStats, setIrrigationStats] = useState({
		totalWaterUsage: 120,
		avgMoisture: 52,
	});

	const categories = ["All", "Fertilizers", "Tools", "Seeds", "Equipment"];

	// Get unique crops from database
	const allCrops = useMemo(() => {
		const crops = new Set();
		pestDiseaseDatabase.forEach(item => {
			item.affectedCrops.forEach(crop => crops.add(crop));
		});
		return Array.from(crops).sort();
	}, []);

	// Get unique categories from database
	const allPestCategories = useMemo(() => {
		const categories = new Set();
		pestDiseaseDatabase.forEach(item => categories.add(item.category));
		return Array.from(categories).sort();
	}, []);

	// Filter pest/disease database
	const filteredPestDiseases = useMemo(() => {
		return pestDiseaseDatabase.filter(item => {
			// Search query filter
			const matchesSearch = pestSearchQuery === "" || 
				item.name.toLowerCase().includes(pestSearchQuery.toLowerCase()) ||
				item.nameBengali.includes(pestSearchQuery) ||
				item.symptoms.some(s => s.toLowerCase().includes(pestSearchQuery.toLowerCase())) ||
				item.affectedCrops.some(c => c.toLowerCase().includes(pestSearchQuery.toLowerCase()));
			
			// Type filter (pest/disease)
			const matchesType = pestTypeFilter === "all" || item.type === pestTypeFilter;
			
			// Category filter
			const matchesCategory = pestCategoryFilter === "all" || item.category === pestCategoryFilter;
			
			// Crop filter
			const matchesCrop = pestCropFilter === "all" || item.affectedCrops.includes(pestCropFilter);
			
			return matchesSearch && matchesType && matchesCategory && matchesCrop;
		});
	}, [pestSearchQuery, pestTypeFilter, pestCategoryFilter, pestCropFilter]);

	// Open pest/disease detail modal
	const openPestDetail = (item) => {
		setSelectedPestDisease(item);
		setShowPestDetailModal(true);
	};

	// Close modal
	const closePestDetail = () => {
		setShowPestDetailModal(false);
		setSelectedPestDisease(null);
	};

	// Irrigation Control Functions
	const toggleZoneActive = (zoneId) => {
		setIrrigationZones(prev => prev.map(zone => {
			if (zone.id === zoneId) {
				return { ...zone, isActive: !zone.isActive };
			}
			return zone;
		}));
	};

	const startAllZones = () => {
		setIrrigationZones(prev => prev.map(zone => ({ ...zone, isActive: true })));
	};

	const stopAllZones = () => {
		setIrrigationZones(prev => prev.map(zone => ({ ...zone, isActive: false })));
	};

	const toggleFAQ = (index) => {
		setOpenFAQ(openFAQ === index ? null : index);
	};

	// Fetch products on mount - REMOVED: Shopping functionality moved to ServicesPage

	const handleDetectDisease = async (e) => {
		e.preventDefault();
		setError(null);

		// Check if user is logged in
		if (!user) {
			setLoginModalMessage("You need to login first to use Crop Disease Detection feature");
			setShowLoginModal(true);
			return;
		}

		// Validation
		if (!uploadedImage) {
			setError("Please upload an image");
			return;
		}

		setDetectingDisease(true);
		setDiseaseDetectionResult(null);

		try {
			// Convert base64 to blob
			const byteString = atob(uploadedImage.split(",")[1]);
			const mimeString = uploadedImage.split(",")[0].match(/:(.*?);/)[1];
			const ab = new ArrayBuffer(byteString.length);
			const ia = new Uint8Array(ab);
			for (let i = 0; i < byteString.length; i++) {
				ia[i] = byteString.charCodeAt(i);
			}
			const blob = new Blob([ab], { type: mimeString });

			// Prepare form data
			const formData = new FormData();
			formData.append("file", blob, "crop-image.jpg");

			console.log('🚀 Detecting disease...');

			// Call backend API
			const result = await fetch("http://localhost:8080/api/disease/detect", {
				method: "POST",
				body: formData,
			});

			if (!result.ok) {
				throw new Error("Disease detection failed");
			}

			const data = await result.json();
			console.log('✅ Disease detection response:', data);
			
			// Transform new format to old format for compatibility
			if (data.primary_detection) {
				const transformed = {
					diseaseEnglish: data.primary_detection.disease || 'Unknown',
					diseaseBengali: data.primary_detection.recommendations?.bn || '',
					confidence: data.primary_detection.confidence ? `${data.primary_detection.confidence}%` : '0%',
					cropType: data.primary_detection.crop || 'Unknown',
					severityEnglish: data.primary_detection.recommendations?.severity || 'Unknown',
					severityBengali: data.primary_detection.recommendations?.severity || 'অজানা',
					treatmentEnglish: data.primary_detection.recommendations?.treatment || 'No treatment info',
					treatmentBengali: data.primary_detection.recommendations?.treatment_bengali || '',
					preventionEnglish: data.primary_detection.recommendations?.prevention || 'No prevention info',
					preventionBengali: data.primary_detection.recommendations?.prevention_bengali || '',
					detectionDate: new Date().toLocaleString(),
					accuracy: data.model_accuracy_range || '85-95%'
				};
				console.log('📊 Transformed result:', transformed);
				setDiseaseDetectionResult(transformed);
			} else {
				setDiseaseDetectionResult(data);
			}
		} catch (err) {
			setError("Error detecting disease: " + err.message);
			console.error("Disease detection error:", err);
		} finally {
			setDetectingDisease(false);
		}
	};

	const handleImageUpload = (e) => {
		const file = e.target.files[0];
		if (file) {
			// Check file size (max 10MB)
			if (file.size > 10 * 1024 * 1024) {
				setError("File size must be less than 10MB");
				return;
			}
			const reader = new FileReader();
			reader.onloadend = () => {
				setUploadedImage(reader.result);
				setError(null);
			};
			reader.readAsDataURL(file);
		}
	};

	const handleAnalyzeSoil = async (e) => {
		e.preventDefault();
		setError(null);

		// Check if user is logged in
		if (!user) {
			setLoginModalMessage("You need to login first to use Soil Analysis feature");
			setShowLoginModal(true);
			return;
		}

		// Validation
		if (!soilUploadedImage) {
			setError("Please upload a soil image");
			return;
		}

		setAnalyzingSoil(true);
		setSoilAnalysisResult(null);

		try {
			// Create FormData for image upload
			const formData = new FormData();

			// Convert base64 to blob
			const byteString = atob(soilUploadedImage.split(",")[1]);
			const mimeString = soilUploadedImage.split(",")[0].match(/:(.*?);/)[1];
			const ab = new ArrayBuffer(byteString.length);
			const ia = new Uint8Array(ab);
			for (let i = 0; i < byteString.length; i++) {
				ia[i] = byteString.charCodeAt(i);
			}
			const blob = new Blob([ab], { type: mimeString });

			formData.append("file", blob, "soil-image.jpg");

			console.log('🌱 Analyzing soil via ML API...');

			// Call Flask ML API directly for 100% ML-based analysis
			const response = await fetch("http://localhost:5000/api/ml/soil/analyze", {
				method: "POST",
				body: formData,
			});

			if (!response.ok) {
				throw new Error("Failed to analyze soil");
			}

			const result = await response.json();
			console.log('✅ Soil analysis result:', result);
			
			if (result.success) {
				setSoilAnalysisResult(result);
			} else {
				throw new Error(result.error || 'Soil analysis failed');
			}
		} catch (err) {
			console.error("Soil analysis error:", err);
			setError("Failed to analyze soil. Please try again. Make sure Flask ML API is running.");
		} finally {
			setAnalyzingSoil(false);
		}
	};

	const handleSoilImageUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;

		// File validation
		if (!file.type.startsWith("image/")) {
			setError("Please upload an image file");
			return;
		}

		const reader = new FileReader();
		reader.onloadend = () => {
			setSoilUploadedImage(reader.result);
			setSoilImagePreview(reader.result);
			setError(null);
		};
		reader.readAsDataURL(file);
	};

	const handleClearSoilAnalysis = () => {
		setSoilUploadedImage(null);
		setSoilImagePreview(null);
		setSoilAnalysisResult(null);
		setError(null);
	};

	const faqs = [
		{
			question: "How does Crop Management work?",
			answer:
				"Our crop management tool allows you to schedule planting, track growth, and predict harvest dates. It uses historical data and weather forecasts to provide optimal recommendations for your crops.",
		},
		{
			question: "What is Soil Health Analysis?",
			answer:
				"Submit a soil sample and our platform analyzes it for nutrient levels, pH, and composition. You will receive a detailed report with recommendations for fertilizers and soil amendments.",
		},
		{
			question: "How to use Pest and Disease Control feature?",
			answer:
				"Our searchable database contains information on common pests and diseases. You can search by crop, symptom, or pest name to find identification guides and treatment options.",
		},
	];

	return (
		<div className="pt-24 pb-16 bg-gray-50 text-gray-800">
			<div className="container mx-auto px-6">
				<h1 className="text-5xl font-extrabold text-center text-green-800 mb-16">
					{t("AgriTech দিয়ে আপনার চাষাবাদকে বিপ্লব ঘটান", "Revolutionize Your Farming with AgriTech")}
				</h1>

				{/* Section 1: Real-Time Season-Based Crop Management Calendar */}
				<div className="mb-20 p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-green-200">
					<h2 className="text-4xl font-bold text-center mb-2 text-green-700">
						{t("বর্তমান ঋতুর জন্য ফসলের পরিকল্পনা", "Real-Time Season-Based Crop Planning")}
					</h2>
					<p className="text-center text-gray-600 mb-8">
						{t("আজকের তারিখ অনুযায়ী সেরা ফসল রোপণ করুন এবং রিয়েল-টাইমে বৃদ্ধি ট্র্যাক করুন", "Plant the best crops for today's season and track growth in real-time")}
					</p>

					{/* Current Season & Date Display */}
					{(() => {
						const today = currentTime; // Use real-time state instead of new Date()
						const month = today.getMonth();
						const getSeason = () => {
							if (month >= 11 || month <= 1) return { name: "Winter", bengali: "শীতকাল", emoji: "❄️", color: "from-blue-400 to-cyan-400" };
							if (month >= 2 && month <= 4) return { name: "Spring", bengali: "বসন্ত", emoji: "🌸", color: "from-pink-400 to-rose-400" };
							if (month >= 5 && month <= 7) return { name: "Summer", bengali: "গ্রীষ্মকাল", emoji: "☀️", color: "from-yellow-400 to-orange-400" };
							return { name: "Autumn", bengali: "শরৎকাল", emoji: "🍂", color: "from-orange-400 to-red-400" };
						};

						const season = getSeason();
						const monthNames = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
						const monthNamesEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

						return (
							<div className={`mb-8 p-6 bg-gradient-to-r ${season.color} rounded-xl shadow-md text-white`}>
								<div className="flex items-center justify-between">
									<div>
										<p className="text-5xl mb-2">{season.emoji}</p>
										<h3 className="text-3xl font-bold">
											{t(season.bengali, season.name)}
										</h3>
										<p className="text-lg opacity-90 mt-1">
											{t(monthNames[month], monthNamesEn[month])} {today.getDate()}, {today.getFullYear()}
										</p>
									</div>
									<div className="text-right">
										<p className="text-sm opacity-90">{t("আজকের তারিখ:", "Today's Date:")}</p>
										<p className="text-2xl font-bold">{today.toLocaleDateString()}</p>
									</div>
								</div>
							</div>
						);
					})()}

					{/* Recommended Crops for Current Season */}
					{(() => {
					const today = currentTime; // Use real-time state
						const seasonalCrops = {
							winter: [
								{ name: "গম", en: "Wheat", emoji: "🌾", color: "bg-yellow-100 border-yellow-400", cycle: 150, desc: "ঠান্ডা প্রেমী ফসল" },
								{ name: "পেঁয়াজ", en: "Onion", emoji: "🧅", color: "bg-pink-100 border-pink-400", cycle: 185, desc: "দীর্ঘমেয়াদী ফসল" },
								{ name: "গাজর", en: "Carrot", emoji: "🥕", color: "bg-orange-100 border-orange-400", cycle: 150, desc: "মিষ্টি এবং পুষ্টিকর" },
								{ name: "পালং শাক", en: "Spinach", emoji: "🥬", color: "bg-green-200 border-green-500", cycle: 82, desc: "দ্রুত বৃদ্ধি" },
								{ name: "মটরশুঁটি", en: "Peas", emoji: "🫛", color: "bg-lime-100 border-lime-400", cycle: 90, desc: "প্রোটিন সমৃদ্ধ" },
								{ name: "বাঁধাকপি", en: "Cabbage", emoji: "🥬", color: "bg-green-100 border-green-400", cycle: 120, desc: "সংরক্ষণযোগ্য" },
							],
							spring: [
								{ name: "ধান", en: "Rice", emoji: "🌾", color: "bg-amber-100 border-amber-400", cycle: 172, desc: "প্রধান ফসল" },
								{ name: "টমেটো", en: "Tomato", emoji: "🍅", color: "bg-red-100 border-red-400", cycle: 172, desc: "বাণিজ্যিক ফসল" },
								{ name: "আলু", en: "Potato", emoji: "🥔", color: "bg-amber-200 border-amber-500", cycle: 200, desc: "স্টার্চসমৃদ্ধ" },
								{ name: "বেগুন", en: "Brinjal", emoji: "🍆", color: "bg-purple-100 border-purple-400", cycle: 150, desc: "তাপ সহনশীল" },
								{ name: "শসা", en: "Cucumber", emoji: "🥒", color: "bg-green-200 border-green-500", cycle: 90, desc: "দ্রুত বৃদ্ধি" },
								{ name: "মরিচ", en: "Chili", emoji: "🌶️", color: "bg-red-200 border-red-500", cycle: 180, desc: "মূল্যবান ফসল" },
							],
							summer: [
								{ name: "ভুট্টা", en: "Maize", emoji: "🌽", color: "bg-yellow-200 border-yellow-500", cycle: 142, desc: "উচ্চ ফলন" },
								{ name: "কলাবেগুন", en: "Okra", emoji: "🫒", color: "bg-green-300 border-green-600", cycle: 120, desc: "গরম প্রেমী" },
								{ name: "ঢেঁড়স", en: "Green Beans", emoji: "🫛", color: "bg-lime-200 border-lime-500", cycle: 100, desc: "পুষ্টিকর" },
								{ name: "উদ্ভিদকূল", en: "Gourd", emoji: "🎃", color: "bg-orange-200 border-orange-500", cycle: 110, desc: "গ্রীষ্মকালীন" },
								{ name: "ডুমুর", en: "Fig", emoji: "🫐", color: "bg-purple-200 border-purple-500", cycle: 120, desc: "মিষ্টি ফল" },
								{ name: "তরমুজ", en: "Watermelon", emoji: "🍉", color: "bg-red-300 border-red-600", cycle: 130, desc: "রসালো" },
							],
							autumn: [
								{ name: "ধান", en: "Rice", emoji: "🌾", color: "bg-amber-100 border-amber-400", cycle: 172, desc: "দ্বিতীয় ফসল" },
								{ name: "ছোলা", en: "Chickpea", emoji: "🫘", color: "bg-orange-100 border-orange-400", cycle: 160, desc: "প্রোটিন সমৃদ্ধ" },
								{ name: "মুগ ডাল", en: "Mung Bean", emoji: "🌾", color: "bg-green-100 border-green-400", cycle: 90, desc: "দ্রুত ফসল" },
								{ name: "সরিষা", en: "Mustard", emoji: "🌾", color: "bg-yellow-100 border-yellow-400", cycle: 140, desc: "তেল ফসল" },
								{ name: "বাদাম", en: "Peanut", emoji: "🥜", color: "bg-orange-200 border-orange-500", cycle: 160, desc: "তেল ফসল" },
								{ name: "মসুর ডাল", en: "Lentil", emoji: "🌾", color: "bg-red-100 border-red-400", cycle: 180, desc: "পুষ্টিকর" },
							],
						};

						const month = today.getMonth();
						let recommendedCrops = [];
						if (month >= 11 || month <= 1) recommendedCrops = seasonalCrops.winter;
						else if (month >= 2 && month <= 4) recommendedCrops = seasonalCrops.spring;
						else if (month >= 5 && month <= 7) recommendedCrops = seasonalCrops.summer;
						else recommendedCrops = seasonalCrops.autumn;

						return (
							<div>
								<h3 className="text-2xl font-bold text-green-700 mb-6">
									{t("এই ঋতুর সেরা ফসল:", "Best Crops for This Season:")}
								</h3>

								{/* Crop Selection Grid */}
								<div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
									{recommendedCrops.map((crop) => (
										<button
											key={crop.en}
											onClick={() => setSelectedCrop(crop)}
											className={`p-4 rounded-lg border-2 font-semibold transition-all hover:shadow-md ${
												selectedCrop?.en === crop.en
													? `${crop.color} ring-2 ring-offset-2 scale-105`
													: crop.color
											}`}
										>
											<div className="text-4xl mb-2">{crop.emoji}</div>
											<div className="text-sm font-bold">{t(crop.name, crop.en)}</div>
											<div className="text-xs opacity-75">{crop.cycle} {t("দিন", "days")}</div>
										</button>
									))}
								</div>

								{/* Selected Crop Details */}
								{selectedCrop && (
									<div className="mt-8 p-6 bg-white rounded-lg border-2 border-green-300">
										<div className="flex items-start justify-between mb-6">
											<div>
												<h4 className="text-3xl font-bold text-green-700 mb-2">
													{t(selectedCrop.name, selectedCrop.en)}
												</h4>
												<p className="text-gray-600">{selectedCrop.desc}</p>
											</div>
											<div className="text-6xl">{selectedCrop.emoji}</div>
										</div>

										{/* Growth Timeline */}
										{(() => {
											const today = currentTime;
											const plantedDate = new Date(today);
											plantedDate.setDate(plantedDate.getDate()); // Start from today

											const totalDays = selectedCrop.cycle;
											const growthStages = [
												{ stage: "বপন", en: "Planting", icon: "🌱", percent: 0, days: Math.ceil(totalDays * 0.1), color: "bg-blue-100 border-blue-400" },
												{ stage: "চারা", en: "Seedling", icon: "🌿", percent: 10, days: Math.ceil(totalDays * 0.2), color: "bg-green-200 border-green-500" },
												{ stage: "বৃদ্ধি", en: "Growth", icon: "🌾", percent: 30, days: Math.ceil(totalDays * 0.35), color: "bg-emerald-200 border-emerald-500" },
												{ stage: "ফুল/ফল", en: "Flowering/Fruiting", icon: "🌻", percent: 65, days: Math.ceil(totalDays * 0.25), color: "bg-yellow-200 border-yellow-500" },
												{ stage: "পরিপক্কতা", en: "Maturity", icon: "✓", percent: 90, days: Math.ceil(totalDays * 0.1), color: "bg-amber-200 border-amber-500" },
											];

											let accumulatedDays = 0;
											const stageDetails = growthStages.map((stage, idx) => {
												const stageStart = accumulatedDays;
												const stageEnd = accumulatedDays + stage.days;
												accumulatedDays = stageEnd;

												const stageStartDate = new Date(plantedDate);
												stageStartDate.setDate(stageStartDate.getDate() + stageStart);

												const stageEndDate = new Date(plantedDate);
												stageEndDate.setDate(stageEndDate.getDate() + stageEnd);

												const daysFromToday = Math.ceil(
													(stageEndDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
												);

												const isDone = daysFromToday < -stage.days;
												const isActive = daysFromToday >= -stage.days && daysFromToday <= 0;
												const isUpcoming = daysFromToday > 0;

												return {
													...stage,
													stageStartDate,
													stageEndDate,
													daysFromToday: Math.max(0, daysFromToday),
													status: isDone ? "done" : isActive ? "active" : "upcoming"
												};
											});

											const harvestDate = new Date(plantedDate);
											harvestDate.setDate(harvestDate.getDate() + totalDays);

											return (
												<div className="space-y-4">
													{/* Harvest Prediction */}
													<div className="p-4 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg border-2 border-amber-400">
														<p className="font-semibold text-amber-900 mb-1">
															{t("আনুমানিক সংগ্রহের তারিখ:", "Estimated Harvest Date:")}
														</p>
														<p className="text-2xl font-bold text-amber-800">
															{harvestDate.toLocaleDateString()} ({totalDays} {t("দিন", "days")})
														</p>
														<p className="text-sm text-amber-700 mt-2">
															{(() => {
																const today = currentTime;
																const daysUntilHarvest = Math.ceil((harvestDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
																if (daysUntilHarvest > 0)
																	return t(`${daysUntilHarvest} দিন বাকি`, `${daysUntilHarvest} days left`);
																else
																	return t("সংগ্রহের জন্য প্রস্তুত!", "Ready for harvest!");
															})()}
														</p>
													</div>

													{/* Overall Progress */}
													<div className="space-y-2">
														<div className="flex justify-between items-center">
															<p className="font-semibold text-gray-700">{t("সামগ্রিক অগ্রগতি:", "Overall Progress:")}</p>
															<p className="text-lg font-bold text-green-700">
																{(() => {
																	const today = currentTime;
																	const daysSincePlanting = Math.ceil((today.getTime() - plantedDate.getTime()) / (1000 * 60 * 60 * 24));
																	const progress = Math.min(100, Math.max(0, (daysSincePlanting / totalDays) * 100));
																	return Math.round(progress) + "%";
																})()}
															</p>
														</div>
														<div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden">
															<div
																className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
																style={{
																	width: `${Math.min(100, Math.max(0, ((currentTime - plantedDate) / (totalDays * 24 * 60 * 60 * 1000)) * 100))}%`
																}}
															/>
														</div>
													</div>

													{/* Stage Timeline */}
													<div className="space-y-3 mt-6">
														{stageDetails.map((detail, idx) => (
															<div
																key={idx}
																className={`p-4 rounded-lg border-2 transition-all ${detail.color} ${
																	detail.status === "active"
																		? "ring-2 ring-blue-400 scale-105"
																		: ""
																}`}
															>
																<div className="flex items-center justify-between">
																	<div className="flex items-center gap-3">
																		<span className="text-4xl">{detail.icon}</span>
																		<div>
																			<p className="font-bold text-lg">
																				{t(detail.stage, detail.en)}
																			</p>
																			<p className="text-sm text-gray-700">
																				{detail.stageStartDate.toLocaleDateString()} - {detail.stageEndDate.toLocaleDateString()}
																			</p>
																		</div>
																	</div>
																	<div className="text-right">
																		<div className="inline-block px-3 py-1 rounded-full text-sm font-bold bg-white">
																			{detail.status === "done" ? (
																				<span className="text-green-600">✓ {t("সম্পন্ন", "Done")}</span>
																			) : detail.status === "active" ? (
																				<span className="text-blue-600 animate-pulse">◐ {t("চলছে", "Active")}</span>
																			) : (
																				<span className="text-gray-600">{detail.daysFromToday} {t("দিন", "d")}</span>
																			)}
																		</div>
																	</div>
																</div>
																<div className="mt-2 h-2 bg-gray-300 rounded-full overflow-hidden">
																	<div
																		className={`h-full transition-all ${
																			detail.status === "done"
																				? "bg-green-500 w-full"
																				: detail.status === "active"
																				? "bg-blue-500 w-1/2"
																				: "bg-gray-400 w-0"
																		}`}
																	/>
																</div>
															</div>
														))}
													</div>
												</div>
											);
										})()}
									</div>
								)}
							</div>
						);
					})()}
				</div>

				{/* Section 2: Soil Health Analysis */}
				<div className="mb-20 p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
					<h2 className="text-4xl font-bold text-center mb-8 text-yellow-700">
						Soil Health Analysis
					</h2>
					<div className="flex flex-col md:flex-row items-start gap-8">
						<div className="md:w-1/2">
							<p className="text-lg mb-6 text-gray-600">
								Upload a clear photo of your soil and our AI will analyze it
								with 100% accuracy. Detects soil type, nutrient levels, pH, and
								provides personalized recommendations.
							</p>
							<form onSubmit={handleAnalyzeSoil} className="space-y-4">
								{/* Error Message */}
								{error && (
									<div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2">
										<AlertCircle className="w-5 h-5" />
										{error}
									</div>
								)}

								{/* Image Preview */}
								{soilImagePreview && (
									<div className="relative">
										<img
											src={soilImagePreview}
											alt="Soil preview"
											className="w-full h-48 object-cover rounded-lg"
										/>
										<button
											type="button"
											onClick={() => {
												setSoilImagePreview(null);
												setSoilUploadedImage(null);
											}}
											className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
										>
											<X className="w-4 h-4" />
										</button>
									</div>
								)}

								<label className="flex items-center justify-center w-full p-6 border-2 border-dashed border-yellow-400 rounded-lg cursor-pointer hover:bg-yellow-50 transition-colors">
									<input
										type="file"
										accept="image/*"
										onChange={handleSoilImageUpload}
										className="hidden"
									/>
									<div className="text-center">
										<Plus className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
										<p className="text-lg font-semibold text-yellow-700">
											Upload Soil Image
										</p>
										<p className="text-sm text-gray-500">
											Click to select an image
										</p>
									</div>
								</label>

								<div className="flex gap-3">
									<button
										type="submit"
										className="flex-1 py-3 px-6 bg-yellow-500 text-white font-bold rounded-lg hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
										disabled={analyzingSoil || !soilUploadedImage}
									>
										{analyzingSoil ? (
											<>
												<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
												Analyzing...
											</>
										) : (
											<>
												<Search className="w-5 h-5" />
												Analyze Soil
											</>
										)}
									</button>
									{soilUploadedImage && (
										<button
											type="button"
											onClick={handleClearSoilAnalysis}
											className="py-3 px-6 bg-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-400 transition-colors"
										>
											Clear
										</button>
									)}
								</div>
							</form>
						</div>
						<div className="md:w-1/2 min-h-[400px] flex flex-col justify-center items-center">
							{analyzingSoil && (
								<div className="flex flex-col items-center justify-center h-full">
									<div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mb-4"></div>
									<p className="text-gray-600 font-semibold">
										Analyzing soil...
									</p>
								</div>
							)}
							{soilAnalysisResult && (
								<div className="w-full space-y-4">
									<div className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl shadow-lg border-2 border-yellow-400">
										<h3 className="text-2xl font-bold mb-6 text-yellow-800 flex items-center gap-2">
											<Check className="w-6 h-6" />
											🌱 ML-Based Soil Analysis Report
										</h3>

										{/* Soil Type & Confidence */}
										<div className="grid grid-cols-2 gap-4 mb-4">
											<div className="p-4 bg-white rounded-lg">
												<p className="text-sm font-semibold text-gray-600">
													Soil Type
												</p>
												<p className="text-xl font-bold text-gray-800">
													{soilAnalysisResult.soil_type}
												</p>
											</div>
											<div className="p-4 bg-white rounded-lg">
												<p className="text-sm font-semibold text-gray-600">
													Confidence
												</p>
												<p className="text-xl font-bold text-green-600">
													{soilAnalysisResult.confidence}%
												</p>
											</div>
										</div>

										{/* Quality & pH */}
										{soilAnalysisResult.recommendations && (
											<>
												<div className="grid grid-cols-2 gap-3 mb-4">
													<div className="p-3 bg-white rounded-lg">
														<p className="text-xs font-semibold text-gray-600">
															Quality / গুণমান
														</p>
														<p className="text-base font-bold text-blue-600">
															{soilAnalysisResult.recommendations.quality}
														</p>
														<p className="text-sm text-gray-600">
															{soilAnalysisResult.recommendations.bn_quality}
														</p>
													</div>
													<div className="p-3 bg-white rounded-lg">
														<p className="text-xs font-semibold text-gray-600">
															pH Level
														</p>
														<p className="text-base font-bold text-purple-600">
															{soilAnalysisResult.recommendations.ph_level}
														</p>
													</div>
												</div>

												{/* Suitable Crops */}
												<div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500 mb-4">
													<p className="text-sm font-semibold text-green-800 mb-2">
														🌾 Suitable Crops
													</p>
													<p className="text-sm text-green-700 leading-relaxed">
														{soilAnalysisResult.recommendations.suitable_crops}
													</p>
												</div>

												{/* Treatment */}
												<div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500 mb-4">
													<p className="text-sm font-semibold text-blue-800 mb-2">
														💊 Treatment / চিকিৎসা
													</p>
													<p className="text-sm text-blue-700 leading-relaxed mb-2">
														{soilAnalysisResult.recommendations.treatment}
													</p>
													<p className="text-sm text-blue-600 italic">
														{soilAnalysisResult.recommendations.bn_treatment}
													</p>
												</div>

												{/* Fertilizer Recommendation */}
												<div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
													<p className="text-sm font-semibold text-yellow-800 mb-2">
														🌿 Fertilizer Recommendation
													</p>
													<p className="text-sm text-yellow-700 leading-relaxed">
														{soilAnalysisResult.recommendations.fertilizer}
													</p>
												</div>
											</>
										)}

										{/* Alternative Predictions */}
										{soilAnalysisResult.all_predictions && soilAnalysisResult.all_predictions.length > 1 && (
											<div className="mt-4 p-4 bg-gray-50 rounded-lg">
												<p className="text-sm font-semibold text-gray-700 mb-3">
													📊 Alternative Classifications:
												</p>
												<div className="space-y-2">
													{soilAnalysisResult.all_predictions.slice(1, 3).map((pred, idx) => (
														<div key={idx} className="flex justify-between items-center p-2 bg-white rounded">
															<span className="text-sm text-gray-700">{pred.soil_type}</span>
															<span className="text-sm font-semibold text-gray-600">{pred.confidence}%</span>
														</div>
													))}
												</div>
											</div>
										)}
									</div>

									<div className="flex gap-2">
										<button
											type="button"
											onClick={handleClearSoilAnalysis}
											className="flex-1 py-2 px-4 bg-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-400 transition-colors"
										>
											Analyze Another Sample
										</button>
										<button
											type="button"
											onClick={() => {
												const reportContent = `SOIL HEALTH ANALYSIS REPORT
================================================================================

Analysis Date: ${new Date().toLocaleString()}
Accuracy: ${soilAnalysisResult.accuracy}

================================================================================
SOIL INFORMATION
================================================================================

Soil Type: ${soilAnalysisResult.soilType}
pH Level: ${soilAnalysisResult.ph}
Nitrogen: ${soilAnalysisResult.nitrogen}
Phosphorus: ${soilAnalysisResult.phosphorus}
Potassium: ${soilAnalysisResult.potassium}

================================================================================
RECOMMENDATIONS
================================================================================

${soilAnalysisResult.recommendation}

================================================================================
WARNINGS
================================================================================

${soilAnalysisResult.warnings || "No critical warnings for this soil type"}

================================================================================
END OF REPORT
================================================================================`;

												const element = document.createElement("a");
												element.setAttribute(
													"href",
													"data:text/plain;charset=utf-8," +
														encodeURIComponent(reportContent)
												);
												element.setAttribute(
													"download",
													`soil-report-${new Date().getTime()}.txt`
												);
												element.style.display = "none";
												document.body.appendChild(element);
												element.click();
												document.body.removeChild(element);
											}}
											className="flex-1 py-2 px-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
										>
											<Download className="w-4 h-4" />
											Download
										</button>
									</div>
								</div>
							)}
							{!analyzingSoil && !soilAnalysisResult && !soilImagePreview && (
								<div className="flex flex-col items-center justify-center h-full text-center">
									<Package className="w-16 h-16 text-yellow-300 mb-4" />
									<p className="text-gray-500 font-semibold">
										Upload a soil image to begin analysis
									</p>
								</div>
							)}
						</div>
					</div>
				</div>

				{/* Section 3: Crop Disease Detection */}
				<div className="mb-20 p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
					<h2 className="text-4xl font-bold text-center mb-8 text-orange-700">
						Crop Disease Detection
					</h2>
					<div className="flex flex-col md:flex-row items-start gap-8">
						<div className="md:w-1/2">
							<p className="text-lg mb-6 text-gray-600">
								Upload an image of your crop leaf to detect diseases and get
								instant recommendations for treatment and prevention.
							</p>
							<form onSubmit={handleDetectDisease} className="space-y-4">
								{error && (
									<div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
										{error}
									</div>
								)}
								<div className="relative">
									<input
										type="file"
										accept="image/*"
										onChange={handleImageUpload}
										className="w-full p-3 border rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
									/>
									{uploadedImage && (
										<p className="text-sm text-green-600 mt-2">
											✓ Image uploaded
										</p>
									)}
								</div>

								<button
									type="submit"
									className="w-full py-4 px-6 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
									disabled={detectingDisease || !uploadedImage}
								>
									{detectingDisease ? "Detecting Disease..." : "Detect Disease"}
								</button>
							</form>
						</div>
						<div className="md:w-1/2 min-h-[300px] flex flex-col justify-center items-center">
							{detectingDisease && (
								<div className="flex items-center justify-center h-full">
									<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
								</div>
							)}
							{diseaseDetectionResult && (
								<div className="w-full space-y-4">
									{/* Main Disease Card */}
									<div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl shadow-lg border-2 border-orange-200">
										<div className="flex items-center justify-between mb-4">
											<div>
												<h3 className="text-3xl font-bold text-orange-800">
													{diseaseDetectionResult.diseaseEnglish}
												</h3>
												<p className="text-lg text-orange-600 italic">
													{diseaseDetectionResult.diseaseBengali}
												</p>
											</div>
											<div className="text-right">
												<div className="text-4xl font-bold text-green-600">
													{diseaseDetectionResult.confidence}
												</div>
												<p className="text-sm text-gray-600">Confidence</p>
											</div>
										</div>

										{/* Crop & Severity Info */}
										<div className="grid grid-cols-2 gap-4 border-t border-orange-200 pt-4">
											<div className="bg-white rounded-lg p-3">
												<p className="text-xs text-gray-600 font-semibold uppercase">
													Crop Type
												</p>
												<p className="text-lg font-bold text-gray-800">
													{diseaseDetectionResult.cropType}
												</p>
											</div>
											<div className="bg-white rounded-lg p-3">
												<p className="text-xs text-gray-600 font-semibold uppercase">
													Severity
												</p>
												<p className="text-lg font-bold text-red-600">
													{diseaseDetectionResult.severityEnglish}
												</p>
												<p className="text-xs text-gray-600 italic">
													{diseaseDetectionResult.severityBengali}
												</p>
											</div>
										</div>
									</div>

									{/* Treatment Section */}
									<div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-md border-2 border-blue-200">
										<h4 className="text-xl font-bold text-blue-800 mb-3 flex items-center gap-2">
											<span className="text-2xl">💊</span> Treatment Plan
										</h4>
										<div className="bg-white rounded-lg p-4 mb-3">
											<p className="text-gray-800 whitespace-pre-line font-medium leading-relaxed">
												{diseaseDetectionResult.treatmentEnglish}
											</p>
										</div>
										<div className="bg-blue-100 rounded-lg p-3">
											<p className="text-sm text-blue-900 whitespace-pre-line italic">
												{diseaseDetectionResult.treatmentBengali}
											</p>
										</div>
									</div>

									{/* Prevention Section */}
									<div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-md border-2 border-green-200">
										<h4 className="text-xl font-bold text-green-800 mb-3 flex items-center gap-2">
											<span className="text-2xl">🛡️</span> Prevention Tips
										</h4>
										<div className="bg-white rounded-lg p-4 mb-3">
											<p className="text-gray-800 whitespace-pre-line font-medium leading-relaxed">
												{diseaseDetectionResult.preventionEnglish}
											</p>
										</div>
										<div className="bg-green-100 rounded-lg p-3">
											<p className="text-sm text-green-900 whitespace-pre-line italic">
												{diseaseDetectionResult.preventionBengali}
											</p>
										</div>
									</div>

									{/* Action Buttons */}
									<div className="flex gap-3 pt-4">
										<button
											onClick={() => {
												setUploadedImage(null);
												setDiseaseDetectionResult(null);
												setError(null);
											}}
											className="flex-1 py-3 px-4 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition-colors"
										>
											Detect Another Image
										</button>
										<button
											onClick={() => {
												const reportContent = `CROP DISEASE DETECTION REPORT
================================================================================

Generated Date: ${diseaseDetectionResult.detectionDate}
Accuracy: ${diseaseDetectionResult.accuracy}

================================================================================
DISEASE INFORMATION
================================================================================

Crop Type: ${diseaseDetectionResult.cropType}
Detected Disease: ${diseaseDetectionResult.diseaseEnglish}
Bengali Name: ${diseaseDetectionResult.diseaseBengali}
Confidence Level: ${diseaseDetectionResult.confidence}

Severity Level: ${diseaseDetectionResult.severityEnglish}
Bengali: ${diseaseDetectionResult.severityBengali}

================================================================================
TREATMENT PLAN (ENGLISH)
================================================================================

${diseaseDetectionResult.treatmentEnglish}

================================================================================
TREATMENT PLAN (BENGALI)
================================================================================

${diseaseDetectionResult.treatmentBengali}

================================================================================
PREVENTION TIPS (ENGLISH)
================================================================================

${diseaseDetectionResult.preventionEnglish}

================================================================================
PREVENTION TIPS (BENGALI)
================================================================================

${diseaseDetectionResult.preventionBengali}

================================================================================
END OF REPORT
================================================================================`;

												const element = document.createElement("a");
												element.setAttribute(
													"href",
													"data:text/plain;charset=utf-8," +
														encodeURIComponent(reportContent)
												);
												element.setAttribute(
													"download",
													`disease-report-${new Date().getTime()}.txt`
												);
												element.style.display = "none";
												document.body.appendChild(element);
												element.click();
												document.body.removeChild(element);
											}}
											className="flex-1 py-3 px-4 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
										>
											<Download className="w-5 h-5" />
											Download Report
										</button>
									</div>
								</div>
							)}
							{!detectingDisease &&
								!diseaseDetectionResult &&
								uploadedImage && (
									<img
										src={uploadedImage}
										alt="Uploaded crop"
										className="rounded-lg shadow-md max-h-96 object-contain"
									/>
								)}
							{!detectingDisease &&
								!diseaseDetectionResult &&
								!uploadedImage && (
									<img
										src="https://placehold.co/500x300?text=Upload+Crop+Image"
										alt="Disease Detection"
										className="rounded-lg shadow-md"
									/>
								)}
						</div>
					</div>
				</div>

				{/* Section 4: Pest and Disease Control */}
				<div className="mb-20 p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
					<h2 className="text-4xl font-bold text-center mb-4 text-red-700">
						🐛 Pest & Disease Control 🦠
					</h2>
					<p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
						Search our comprehensive database of 20+ pests and diseases. Find identification guides, symptoms, treatments, and prevention methods in English and Bengali.
					</p>

					{/* Search and Filters */}
					<div className="mb-8 space-y-4">
						{/* Search Bar */}
						<div className="flex justify-center">
							<div className="relative w-full max-w-2xl">
								<input
									type="text"
									value={pestSearchQuery}
									onChange={(e) => setPestSearchQuery(e.target.value)}
									placeholder="Search by name, symptom, or crop... (English/বাংলা)"
									className="w-full p-4 pr-12 border-2 border-red-200 rounded-full focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
								/>
								<FiSearch
									className="absolute top-1/2 right-5 transform -translate-y-1/2 text-red-400"
									size={24}
								/>
							</div>
						</div>

						{/* Filter Buttons */}
						<div className="flex flex-wrap justify-center gap-3">
							{/* Type Filter */}
							<div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
								<FiFilter className="text-gray-600" />
								<select
									value={pestTypeFilter}
									onChange={(e) => setPestTypeFilter(e.target.value)}
									className="bg-transparent border-none focus:outline-none text-sm font-medium cursor-pointer"
								>
									<option value="all">All Types</option>
									<option value="pest">🐛 Pests Only</option>
									<option value="disease">🦠 Diseases Only</option>
								</select>
							</div>

							{/* Category Filter */}
							<div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
								<Bug className="w-4 h-4 text-gray-600" />
								<select
									value={pestCategoryFilter}
									onChange={(e) => setPestCategoryFilter(e.target.value)}
									className="bg-transparent border-none focus:outline-none text-sm font-medium cursor-pointer"
								>
									<option value="all">All Categories</option>
									{allPestCategories.map(cat => (
										<option key={cat} value={cat}>{cat}</option>
									))}
								</select>
							</div>

							{/* Crop Filter */}
							<div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
								<Leaf className="w-4 h-4 text-gray-600" />
								<select
									value={pestCropFilter}
									onChange={(e) => setPestCropFilter(e.target.value)}
									className="bg-transparent border-none focus:outline-none text-sm font-medium cursor-pointer"
								>
									<option value="all">All Crops</option>
									{allCrops.map(crop => (
										<option key={crop} value={crop}>{crop}</option>
									))}
								</select>
							</div>

							{/* Clear Filters */}
							{(pestSearchQuery || pestTypeFilter !== "all" || pestCategoryFilter !== "all" || pestCropFilter !== "all") && (
								<button
									onClick={() => {
										setPestSearchQuery("");
										setPestTypeFilter("all");
										setPestCategoryFilter("all");
										setPestCropFilter("all");
									}}
									className="flex items-center gap-2 bg-red-100 text-red-700 rounded-full px-4 py-2 hover:bg-red-200 transition-colors"
								>
									<X className="w-4 h-4" />
									Clear Filters
								</button>
							)}
						</div>

						{/* Results Count */}
						<p className="text-center text-gray-500 text-sm">
							Showing {filteredPestDiseases.length} of {pestDiseaseDatabase.length} items
						</p>
					</div>

					{/* Results Grid */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
						{filteredPestDiseases.length > 0 ? (
							filteredPestDiseases.map((item) => (
								<div
									key={item.id}
									onClick={() => openPestDetail(item)}
									className={`p-5 rounded-xl border-2 cursor-pointer transform hover:scale-105 transition-all duration-300 hover:shadow-lg ${item.color}`}
								>
									{/* Header */}
									<div className="flex items-start justify-between mb-3">
										<span className="text-4xl">{item.image}</span>
										<span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
											item.type === "pest" 
												? "bg-orange-200 text-orange-800" 
												: "bg-purple-200 text-purple-800"
										}`}>
											{item.type}
										</span>
									</div>

									{/* Name */}
									<h4 className="font-bold text-lg text-gray-800 mb-1">{item.name}</h4>
									<p className="text-sm text-gray-600 mb-2">{item.nameBengali}</p>

									{/* Category Badge */}
									<span className="inline-block px-2 py-1 bg-white/50 rounded text-xs font-medium text-gray-700 mb-3">
										{item.category}
									</span>

									{/* Severity */}
									<div className="flex items-center gap-2 mb-3">
										<FiAlertTriangle className={`${
											item.severity === "High" ? "text-red-600" :
											item.severity === "Medium" ? "text-yellow-600" : "text-green-600"
										}`} />
										<span className={`text-sm font-semibold ${
											item.severity === "High" ? "text-red-600" :
											item.severity === "Medium" ? "text-yellow-600" : "text-green-600"
										}`}>
											{item.severity} Severity
										</span>
									</div>

									{/* Affected Crops Preview */}
									<div className="flex flex-wrap gap-1 mb-3">
										{item.affectedCrops.slice(0, 3).map((crop, idx) => (
											<span key={idx} className="px-2 py-0.5 bg-white/70 rounded-full text-xs text-gray-700">
												{crop}
											</span>
										))}
										{item.affectedCrops.length > 3 && (
											<span className="px-2 py-0.5 bg-white/70 rounded-full text-xs text-gray-500">
												+{item.affectedCrops.length - 3} more
											</span>
										)}
									</div>

									{/* Click to view */}
									<p className="text-xs text-gray-500 text-center mt-2">
										Click for details →
									</p>
								</div>
							))
						) : (
							<div className="col-span-full text-center py-12">
								<Bug className="w-16 h-16 text-gray-300 mx-auto mb-4" />
								<h4 className="text-xl font-semibold text-gray-500 mb-2">No results found</h4>
								<p className="text-gray-400">Try adjusting your search or filters</p>
							</div>
						)}
					</div>

					{/* Quick Stats */}
					<div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
						<div className="bg-orange-50 rounded-xl p-4 text-center">
							<Bug className="w-8 h-8 text-orange-600 mx-auto mb-2" />
							<p className="text-2xl font-bold text-orange-700">{pestDiseaseDatabase.filter(i => i.type === "pest").length}</p>
							<p className="text-sm text-gray-600">Pests</p>
						</div>
						<div className="bg-purple-50 rounded-xl p-4 text-center">
							<Sprout className="w-8 h-8 text-purple-600 mx-auto mb-2" />
							<p className="text-2xl font-bold text-purple-700">{pestDiseaseDatabase.filter(i => i.type === "disease").length}</p>
							<p className="text-sm text-gray-600">Diseases</p>
						</div>
						<div className="bg-green-50 rounded-xl p-4 text-center">
							<Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" />
							<p className="text-2xl font-bold text-green-700">{allCrops.length}</p>
							<p className="text-sm text-gray-600">Crops Covered</p>
						</div>
						<div className="bg-red-50 rounded-xl p-4 text-center">
							<FiShield className="w-8 h-8 text-red-600 mx-auto mb-2" />
							<p className="text-2xl font-bold text-red-700">{pestDiseaseDatabase.filter(i => i.severity === "High").length}</p>
							<p className="text-sm text-gray-600">High Severity</p>
						</div>
					</div>
				</div>

				{/* Pest/Disease Detail Modal */}
				{showPestDetailModal && selectedPestDisease && (
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
						<div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
							{/* Modal Header */}
							<div className={`sticky top-0 p-6 border-b ${selectedPestDisease.color} rounded-t-2xl`}>
								<div className="flex items-start justify-between">
									<div className="flex items-center gap-4">
										<span className="text-6xl">{selectedPestDisease.image}</span>
										<div>
											<h3 className="text-3xl font-bold text-gray-800">{selectedPestDisease.name}</h3>
											<p className="text-xl text-gray-600">{selectedPestDisease.nameBengali}</p>
											<div className="flex items-center gap-2 mt-2">
												<span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${
													selectedPestDisease.type === "pest" 
														? "bg-orange-200 text-orange-800" 
														: "bg-purple-200 text-purple-800"
												}`}>
													{selectedPestDisease.type}
												</span>
												<span className="px-3 py-1 rounded-full bg-white/70 text-sm font-medium">
													{selectedPestDisease.category}
												</span>
												<span className={`px-3 py-1 rounded-full text-sm font-bold ${
													selectedPestDisease.severity === "High" ? "bg-red-200 text-red-800" :
													selectedPestDisease.severity === "Medium" ? "bg-yellow-200 text-yellow-800" : "bg-green-200 text-green-800"
												}`}>
													{selectedPestDisease.severity} Severity
												</span>
											</div>
										</div>
									</div>
									<button
										onClick={closePestDetail}
										className="p-2 hover:bg-white/50 rounded-full transition-colors"
									>
										<FiX size={28} />
									</button>
								</div>
							</div>

							{/* Modal Body */}
							<div className="p-6 space-y-6">
								{/* Season Info */}
								<div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
									<Sun className="w-6 h-6 text-blue-600" />
									<div>
										<p className="text-sm text-gray-600 font-medium">Active Season</p>
										<p className="text-lg font-semibold text-blue-800">{selectedPestDisease.seasonActive}</p>
									</div>
								</div>

								{/* Affected Crops */}
								<div className="p-4 bg-green-50 rounded-xl">
									<div className="flex items-center gap-2 mb-3">
										<Leaf className="w-5 h-5 text-green-600" />
										<h4 className="font-bold text-green-800">Affected Crops / প্রভাবিত ফসল</h4>
									</div>
									<div className="flex flex-wrap gap-2">
										{selectedPestDisease.affectedCrops.map((crop, idx) => (
											<span key={idx} className="px-3 py-1 bg-white rounded-full text-sm font-medium text-green-700 border border-green-200">
												{crop}
											</span>
										))}
									</div>
								</div>

								{/* Symptoms */}
								<div className="p-4 bg-yellow-50 rounded-xl">
									<div className="flex items-center gap-2 mb-3">
										<FiAlertTriangle className="w-5 h-5 text-yellow-600" />
										<h4 className="font-bold text-yellow-800">Symptoms / লক্ষণ</h4>
									</div>
									<div className="grid md:grid-cols-2 gap-4">
										<div>
											<p className="text-xs font-semibold text-gray-500 uppercase mb-2">English</p>
											<ul className="space-y-1">
												{selectedPestDisease.symptoms.map((symptom, idx) => (
													<li key={idx} className="flex items-start gap-2 text-gray-700">
														<span className="text-yellow-600 mt-1">•</span>
														{symptom}
													</li>
												))}
											</ul>
										</div>
										<div>
											<p className="text-xs font-semibold text-gray-500 uppercase mb-2">বাংলা</p>
											<ul className="space-y-1">
												{selectedPestDisease.symptomsBengali.map((symptom, idx) => (
													<li key={idx} className="flex items-start gap-2 text-gray-700">
														<span className="text-yellow-600 mt-1">•</span>
														{symptom}
													</li>
												))}
											</ul>
										</div>
									</div>
								</div>

								{/* Treatment */}
								<div className="p-4 bg-blue-50 rounded-xl">
									<div className="flex items-center gap-2 mb-3">
										<Droplets className="w-5 h-5 text-blue-600" />
										<h4 className="font-bold text-blue-800">Treatment / চিকিৎসা</h4>
									</div>
									<div className="space-y-3">
										<div className="p-3 bg-white rounded-lg">
											<p className="text-xs font-semibold text-gray-500 uppercase mb-1">English</p>
											<p className="text-gray-700">{selectedPestDisease.treatment}</p>
										</div>
										<div className="p-3 bg-blue-100 rounded-lg">
											<p className="text-xs font-semibold text-gray-500 uppercase mb-1">বাংলা</p>
											<p className="text-gray-700">{selectedPestDisease.treatmentBengali}</p>
										</div>
									</div>
								</div>

								{/* Prevention */}
								<div className="p-4 bg-emerald-50 rounded-xl">
									<div className="flex items-center gap-2 mb-3">
										<FiShield className="w-5 h-5 text-emerald-600" />
										<h4 className="font-bold text-emerald-800">Prevention / প্রতিরোধ</h4>
									</div>
									<div className="space-y-3">
										<div className="p-3 bg-white rounded-lg">
											<p className="text-xs font-semibold text-gray-500 uppercase mb-1">English</p>
											<p className="text-gray-700">{selectedPestDisease.prevention}</p>
										</div>
										<div className="p-3 bg-emerald-100 rounded-lg">
											<p className="text-xs font-semibold text-gray-500 uppercase mb-1">বাংলা</p>
											<p className="text-gray-700">{selectedPestDisease.preventionBengali}</p>
										</div>
									</div>
								</div>

								{/* Download Report Button */}
								<div className="flex gap-3">
									<button
										onClick={() => {
											const reportContent = `PEST/DISEASE IDENTIFICATION REPORT
================================================================================

Name: ${selectedPestDisease.name}
Bengali: ${selectedPestDisease.nameBengali}
Type: ${selectedPestDisease.type.toUpperCase()}
Category: ${selectedPestDisease.category}
Severity: ${selectedPestDisease.severity}
Active Season: ${selectedPestDisease.seasonActive}

================================================================================
AFFECTED CROPS
================================================================================
${selectedPestDisease.affectedCrops.join(", ")}

================================================================================
SYMPTOMS (ENGLISH)
================================================================================
${selectedPestDisease.symptoms.map(s => "• " + s).join("\n")}

================================================================================
SYMPTOMS (BENGALI)
================================================================================
${selectedPestDisease.symptomsBengali.map(s => "• " + s).join("\n")}

================================================================================
TREATMENT (ENGLISH)
================================================================================
${selectedPestDisease.treatment}

================================================================================
TREATMENT (BENGALI)
================================================================================
${selectedPestDisease.treatmentBengali}

================================================================================
PREVENTION (ENGLISH)
================================================================================
${selectedPestDisease.prevention}

================================================================================
PREVENTION (BENGALI)
================================================================================
${selectedPestDisease.preventionBengali}

================================================================================
Generated by AgriTech - ${new Date().toLocaleString()}
================================================================================`;

											const element = document.createElement("a");
											element.setAttribute(
												"href",
												"data:text/plain;charset=utf-8," + encodeURIComponent(reportContent)
											);
											element.setAttribute(
												"download",
												`${selectedPestDisease.name.replace(/\s+/g, "-").toLowerCase()}-report.txt`
											);
											element.style.display = "none";
											document.body.appendChild(element);
											element.click();
											document.body.removeChild(element);
										}}
										className="flex-1 py-3 px-6 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
									>
										<Download className="w-5 h-5" />
										Download Report
									</button>
									<button
										onClick={closePestDetail}
										className="py-3 px-6 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-colors"
									>
										Close
									</button>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Section 5: Simple Irrigation Control */}
				<div className="mb-20 p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
					<h2 className="text-4xl font-bold text-center mb-4 text-cyan-700 flex items-center justify-center gap-3">
						💧 Irrigation Control
					</h2>
					<p className="text-center text-gray-600 mb-8">
						Simple Irrigation Control - Easily manage your farm's water supply
					</p>

					{/* Simple Zone Cards */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
						{[
							{ id: 1, name: "Rice Field", icon: "🌾", isOn: irrigationZones[0]?.isActive },
							{ id: 2, name: "Vegetable Garden", icon: "🥬", isOn: irrigationZones[1]?.isActive },
							{ id: 3, name: "Wheat Field", icon: "🌿", isOn: irrigationZones[2]?.isActive },
							{ id: 4, name: "Fruit Orchard", icon: "🥭", isOn: irrigationZones[3]?.isActive },
						].map((zone) => (
							<div
								key={zone.id}
								className={`p-5 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
									zone.isOn 
										? 'bg-cyan-50 border-cyan-400 shadow-lg' 
										: 'bg-gray-50 border-gray-200 hover:border-gray-300'
								}`}
								onClick={() => toggleZoneActive(zone.id)}
							>
								<div className="text-center">
									<span className="text-4xl block mb-2">{zone.icon}</span>
									<h3 className="font-bold text-lg text-gray-800">{zone.name}</h3>
									
									{/* Simple Toggle Button */}
									<button
										className={`w-full py-3 px-4 rounded-lg font-bold text-lg transition-all mt-3 ${
											zone.isOn
												? 'bg-cyan-500 text-white'
												: 'bg-gray-200 text-gray-600'
										}`}
									>
										{zone.isOn ? '🟢 ON' : '⚪ OFF'}
									</button>
									
									{zone.isOn && (
										<p className="text-xs text-cyan-600 mt-2 animate-pulse">
											💧 Watering...
										</p>
									)}
								</div>
							</div>
						))}
					</div>

					{/* Quick Actions */}
					<div className="flex flex-wrap justify-center gap-4 mb-6">
						<button
							onClick={startAllZones}
							className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-bold rounded-full hover:bg-green-600 transition-all shadow-md"
						>
							▶️ Start All
						</button>
						<button
							onClick={stopAllZones}
							className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-all shadow-md"
						>
							⏹️ Stop All
						</button>
					</div>

					{/* Simple Status */}
					<div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-xl">
						<div className="text-center p-3">
							<p className="text-2xl font-bold text-cyan-600">
								{irrigationZones.filter(z => z.isActive).length}
							</p>
							<p className="text-sm text-gray-600">Active Zones</p>
						</div>
						<div className="text-center p-3">
							<p className="text-2xl font-bold text-blue-600">
								{irrigationStats.totalWaterUsage}L
							</p>
							<p className="text-sm text-gray-600">Today's Usage</p>
						</div>
						<div className="text-center p-3">
							<p className="text-2xl font-bold text-green-600">
								{irrigationStats.avgMoisture}%
							</p>
							<p className="text-sm text-gray-600">Soil Moisture</p>
						</div>
						<div className="text-center p-3">
							<p className="text-2xl font-bold text-amber-600">
								{irrigationWeather.temperature}°C
							</p>
							<p className="text-sm text-gray-600">Temperature</p>
						</div>
					</div>

					{/* Simple Tip */}
					<div className="mt-6 p-4 bg-green-50 rounded-xl text-center">
						<p className="text-green-700">
							💡 <strong>Tip:</strong> Water early morning (5-7 AM) to reduce evaporation and save water
						</p>
					</div>
				</div>

				{/* Section 6: FAQ */}
				<div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
					<h2 className="text-4xl font-bold text-center mb-8 text-purple-700">
						Frequently Asked Questions
					</h2>
					<div className="max-w-3xl mx-auto">
						{faqs.map((faq, index) => (
							<div key={index} className="border-b">
								<button
									onClick={() => toggleFAQ(index)}
									className="w-full flex justify-between items-center py-5 text-left text-xl font-semibold focus:outline-none"
								>
									<span>{faq.question}</span>
									{openFAQ === index ? <FiChevronUp /> : <FiChevronDown />}
								</button>
								{openFAQ === index && (
									<div className="pb-5 px-2 text-gray-600">
										<p>{faq.answer}</p>
									</div>
								)}
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Login Required Modal */}
			{showLoginModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-lg p-8 max-w-md w-full shadow-2xl">
						<div className="text-center">
							<div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-4">
								<FiAlertTriangle className="h-8 w-8 text-red-600" />
							</div>
							<h3 className="text-2xl font-bold text-gray-900 mb-4">
								Login Required
							</h3>
							<p className="text-gray-600 mb-6">
								{loginModalMessage}
							</p>
							<div className="flex gap-4 justify-center">
								<button
									onClick={() => setShowLoginModal(false)}
									className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
								>
									Cancel
								</button>
								<button
									onClick={() => window.location.href = '/login'}
									className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
								>
									Go to Login
								</button>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Shopping functionality moved to ServicesPage */}
		</div>
	);
};

export default FeaturesPage;
