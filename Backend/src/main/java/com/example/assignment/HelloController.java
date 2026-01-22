package com.example.assignment;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
public class HelloController {

    @GetMapping("/api/hello")
    public Map<String, String> hello() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Welcome to my API!");
        return response;
    }

    @GetMapping("/api/features")
    public List<Map<String, String>> getFeatures() {
        List<Map<String, String>> features = new ArrayList<>();

        features.add(Map.of(
            "icon", "FiCrop",
            "title", "Smart Crop Management",
            "text", "Optimize your crop yields with our AI-powered monitoring and prediction tools."
        ));
        features.add(Map.of(
            "icon", "FiDroplet",
            "title", "Automated Irrigation",
            "text", "Save water and ensure your crops get the right amount of hydration with our automated systems."
        ));
        features.add(Map.of(
            "icon", "FiBarChart2",
            "title", "Data Analytics",
            "text", "Leverage data to make informed decisions and improve your farm's efficiency and profitability."
        ));

        return features;
    }

    @GetMapping("/api/news")
    public List<Map<String, String>> getNews() {
        List<Map<String, String>> news = new ArrayList<>();

        news.add(Map.of(
            "id", "1",
            "imageUrl", "https://picsum.photos/seed/news1/400/300",
            "date", "December 17, 2025",
            "title", "The Future of Farming: AI and Automation",
            "summary", "A look into how artificial intelligence is transforming traditional farming methods, leading to higher yields and sustainability.",
            "fullStory", "Artificial intelligence (AI) is no longer a concept of the future; it's a present-day reality that is transforming the agricultural sector. From autonomous tractors that plow fields with precision to drones that monitor crop health from the sky, automation is reducing labor costs and increasing efficiency. AI algorithms analyze data from various sources, including weather patterns, soil sensors, and satellite imagery, to provide farmers with actionable insights. These insights help in making informed decisions about planting, irrigation, and harvesting, leading to better crop yields and more sustainable farming practices. The integration of AI is paving the way for a new era of smart farming, where data is the most valuable crop."
        ));
        news.add(Map.of(
            "id", "2",
            "imageUrl", "https://picsum.photos/seed/news2/400/300",
            "date", "December 15, 2025",
            "title", "New IoT Devices for Real-Time Soil Monitoring",
            "summary", "This week, several new IoT sensors were launched that promise to deliver unprecedented accuracy in soil health data.",
            "fullStory", "The Internet of Things (IoT) is making significant inroads into agriculture. The latest generation of soil sensors can provide real-time data on moisture levels, pH, nutrient content, and temperature. This data is transmitted wirelessly to a central platform where farmers can monitor conditions remotely and make precise adjustments. For example, irrigation systems can be automated to water fields only when necessary, conserving water and reducing costs. Similarly, fertilizers can be applied with surgical precision, minimizing waste and environmental impact. These new devices are more affordable and easier to deploy than ever before, making smart agriculture accessible to a wider range of farms."
        ));
        news.add(Map.of(
            "id", "3",
            "imageUrl", "https://picsum.photos/seed/news3/400/300",
            "date", "December 12, 2025",
            "title", "Global AgriTech Market to Reach $22.5 Billion by 2028",
            "summary", "A new report predicts massive growth in the AgriTech sector, driven by innovation and the need for food security.",
            "fullStory", "According to a new market research report, the global AgriTech market is projected to grow from $10.1 billion in 2023 to $22.5 billion by 2028, at a compound annual growth rate (CAGR) of 17.3%. The growth is primarily driven by the increasing need for food security to support a growing global population, the demand for more sustainable farming practices, and advancements in technologies like AI, IoT, and blockchain. The report highlights that precision farming, data analytics, and automated machinery are the segments expected to see the highest growth. This surge in investment and innovation signals a major shift in how food will be produced in the coming years."
        ));

        return news;
    }

    @GetMapping("/api/testimonials")
    public List<Map<String, String>> getTestimonials() {
        List<Map<String, String>> testimonials = new ArrayList<>();

        testimonials.add(Map.of(
            "avatarUrl", "https://picsum.photos/seed/avatar1/100/100",
            "quote", "This platform has completely revolutionized how we manage our farm. The AI insights are incredibly accurate and have boosted our yield by over 20%!",
            "author", "John Doe",
            "company", "Green Valley Farms"
        ));
        testimonials.add(Map.of(
            "avatarUrl", "https://picsum.photos/seed/avatar2/100/100",
            "quote", "The real-time monitoring and automated irrigation have saved us countless hours and a significant amount of water. I can't imagine farming without it now.",
            "author", "Jane Smith",
            "company", "Sunrise Acres"
        ));
        testimonials.add(Map.of(
            "avatarUrl", "https://picsum.photos/seed/avatar3/100/100",
            "quote", "As a small farm, efficiency is key. AgriTech's data analytics dashboard helped us identify and fix inefficiencies we didn't even know we had.",
            "author", "Samuel Lee",
            "company", "Heritage Organics"
        ));

        return testimonials;
    }
}


