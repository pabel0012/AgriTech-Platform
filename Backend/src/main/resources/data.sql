-- Adding Agricultural Accessories, Tools, and Tech Items
INSERT INTO products (name, category, price, stock, image, description, sold) VALUES
('Irrigation Valve Set', 'Accessories', 1200.00, 45, 'wrench', 'Professional irrigation valve set', 0),
('Soil Moisture Sensor', 'Accessories', 3500.00, 30, 'chart', 'Digital soil moisture sensor for optimal watering', 0);

-- Success Stories Data
INSERT INTO success_stories (
    title, farmer, location, age, farm_size, experience, 
    before_yield, after_yield, water_before, water_after, 
    yield_increase, water_saved, main_challenges, solutions, results, 
    testimonial, tools_used, investment, roi, image, color, description
) VALUES (
    'Rice Farming Revolution',
    'Karim Ahmed',
    'Narayanganj District',
    45,
    '15 acres',
    '20 years',
    '4 tons/acre',
    '5.8 tons/acre',
    '8000 liters/day',
    '5200 liters/day',
    '45%',
    '35%',
    '["Inconsistent water supply", "Pest infestations", "Unpredictable weather patterns", "Labor management"]',
    '["Implemented smart irrigation system", "Used AI disease detection", "Connected weather forecasting tool", "Trained team on new technology"]',
    '["45% increase in yield", "35% reduction in water usage", "60% reduction in pest damage", "Saved 5 lakhs in 1 season"]',
    'This technology has transformed my farm. Optimizing every drop for sustainable income.',
    '["Smart Irrigation", "AI Disease Detection", "Weather Forecast", "Crop Analytics"]',
    '1.2 lakhs',
    '8 months',
    'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=300&fit=crop',
    'green',
    'Doubled rice production using smart irrigation and AI disease detection systems.'
);

INSERT INTO success_stories (
    title, farmer, location, age, farm_size, experience, 
    before_yield, after_yield, water_before, water_after, 
    yield_increase, water_saved, main_challenges, solutions, results, 
    testimonial, tools_used, investment, roi, image, color, description
) VALUES (
    'Vegetable Farming Success',
    'Fatima Begum',
    'Barisal District',
    38,
    '8 acres',
    '15 years',
    '12 tons/season',
    '19.2 tons/season',
    '6000 liters/day',
    '3600 liters/day',
    '60%',
    '40%',
    '["Quality control issues", "Market pricing", "Crop diseases", "Seasonal fluctuations"]',
    '["Adopted organic farming methods", "Used weather-based advisory", "Applied preventive disease management", "Connected to online marketplace"]',
    '["60% increase in yield", "40% reduction in water usage", "Premium pricing (+25%)", "Direct market access"]',
    'Platform helped me understand when to plant and protect crops. Income tripled.',
    '["Soil Analysis", "Weather Advisory", "Disease Management", "Market Connect"]',
    '85000',
    '6 months',
    'https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=500&h=300&fit=crop',
    'orange',
    'Improved vegetable quality using organic methods and weather forecasting.'
);

INSERT INTO success_stories (
    title, farmer, location, age, farm_size, experience, 
    before_yield, after_yield, water_before, water_after, 
    yield_increase, water_saved, main_challenges, solutions, results, 
    testimonial, tools_used, investment, roi, image, color, description
) VALUES (
    'Flower Farm Business',
    'Rahim Miya',
    'Chittagong District',
    52,
    '10 acres',
    '25 years',
    '5000 stems/month',
    '8750 stems/month',
    '4000 liters/day',
    '2000 liters/day',
    '75%',
    '50%',
    '["High operational costs", "Limited market reach", "Flower quality issues", "Inventory management"]',
    '["Used drone monitoring", "Connected to digital marketplace", "Applied precision farming", "Automated record keeping"]',
    '["75% increase in production", "50% reduction in water usage", "4x sales growth", "Expanded to 3 districts"]',
    'Transformed from local sales to reaching customers across regions. Thriving enterprise now.',
    '["Drone Monitoring", "Digital Marketplace", "Precision Farming", "Inventory Mgmt"]',
    '1.5 lakhs',
    '5 months',
    'https://images.unsplash.com/photo-1471181286841-466bda3592e8?w=500&h=300&fit=crop',
    'pink',
    'Tripled flower sales using digital marketplace and drone technology.'
);

-- Sample Farmer Reviews Data
INSERT INTO reviews (reviewer_name, reviewer_type, reviewer_email, content, rating, created_at, updated_at, is_verified) VALUES
('Arjun Singh', 'farmer', 'arjun.singh@email.com', 'AgriTech platform has transformed my farming practices. The soil analysis feature is incredibly accurate and helped me increase my yield by 30%. Highly recommended!', 5, NOW(), NOW(), true);

INSERT INTO reviews (reviewer_name, reviewer_type, reviewer_email, content, rating, created_at, updated_at, is_verified) VALUES
('Priya Sharma', 'farmer', 'priya.sharma@email.com', 'The weather forecasting and advisory system is a game-changer. I can now plan my crop cycle better and reduce losses due to unexpected weather. Great investment!', 5, NOW(), NOW(), true);

INSERT INTO reviews (reviewer_name, reviewer_type, reviewer_email, content, rating, created_at, updated_at, is_verified) VALUES
('Rajesh Kumar', 'farmer', 'rajesh.kumar@email.com', 'Very helpful platform for tracking farm activities and expenses. The mobile app is user-friendly. Just wish they had more offline features for rural areas with poor connectivity.', 4, NOW(), NOW(), true);

INSERT INTO reviews (reviewer_name, reviewer_type, reviewer_email, content, rating, created_at, updated_at, is_verified) VALUES
('Dr. Arun Patel', 'expert', 'dr.arun@agritech.com', 'Excellent initiative to bring technology to farmers. The integration of AI and IoT sensors is impressive. I have recommended this platform to several farming communities.', 5, NOW(), NOW(), true);

INSERT INTO reviews (reviewer_name, reviewer_type, reviewer_email, content, rating, created_at, updated_at, is_verified) VALUES
('Deepak Verma', 'farmer', 'deepak.verma@email.com', 'Good platform but could use better customer support. Sometimes I have questions and it takes time to get responses. The technical team should expand their support hours.', 3, NOW(), NOW(), true);
