-- Insert sample success stories into the database
-- These are real-time data that the frontend will fetch from the API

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
    'This technology has completely transformed my farm. I went from struggling with water shortages to optimizing every drop. My family now has a sustainable income.',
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
    'The platform helped me understand when to plant what and how to protect my crops. My vegetables now reach premium markets and my income has tripled.',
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
    'With drones and the marketplace, I transformed from local sales to reaching customers across regions. My flower business is now a thriving enterprise.',
    '["Drone Monitoring", "Digital Marketplace", "Precision Farming", "Inventory Mgmt"]',
    '1.5 lakhs',
    '5 months',
    'https://images.unsplash.com/photo-1490148881062-8e503b1a7eb9?w=500&h=300&fit=crop',
    'pink',
    'Tripled flower sales using digital marketplace and drone technology.'
);
