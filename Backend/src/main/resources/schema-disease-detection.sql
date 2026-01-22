-- ===================================================
-- Crop Disease Detection & Prediction Schema
-- ===================================================

-- Drop existing table if exists (for development only)
-- DROP TABLE IF EXISTS disease_predictions CASCADE;
-- DROP TABLE IF EXISTS crop_history CASCADE;

-- ===================================================
-- Main Disease Detection Table
-- ===================================================
CREATE TABLE IF NOT EXISTS disease_predictions (
    id SERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    
    -- Detection Details
    crop_type VARCHAR(100) NOT NULL,
    disease_english VARCHAR(150) NOT NULL,
    disease_bengali VARCHAR(150),
    
    -- Prediction Confidence
    confidence_percentage DECIMAL(5, 2) CHECK (confidence_percentage >= 0 AND confidence_percentage <= 100),
    severity_level VARCHAR(50), -- Critical, High, Medium, Low, None
    
    -- Treatment Information
    treatment_english TEXT,
    treatment_bengali TEXT,
    prevention_english TEXT,
    prevention_bengali TEXT,
    
    -- Image Reference
    image_path VARCHAR(500),
    image_name VARCHAR(255),
    image_size BIGINT,
    
    -- Model Information
    model_version VARCHAR(50),
    detection_method VARCHAR(100), -- 'local-flask', 'google-vision', 'azure-ml', etc
    model_accuracy_range VARCHAR(50), -- e.g., '85-95%'
    
    -- Metadata
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Status
    status VARCHAR(50) DEFAULT 'completed', -- completed, pending, failed
    error_message TEXT,
    
    CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ===================================================
-- Crop Health History Table (for tracking over time)
-- ===================================================
CREATE TABLE IF NOT EXISTS crop_health_history (
    id SERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    
    -- Crop Information
    crop_type VARCHAR(100) NOT NULL,
    field_name VARCHAR(255),
    field_location VARCHAR(500),
    
    -- Health Tracking
    health_status VARCHAR(50), -- healthy, infected, recovered, monitoring
    detected_diseases TEXT[], -- Array of detected diseases
    severity_trend VARCHAR(50), -- improving, stable, declining
    
    -- Timeline
    observation_date DATE NOT NULL,
    last_treatment_date DATE,
    next_check_date DATE,
    
    -- Notes
    farmer_notes TEXT,
    expert_recommendations TEXT,
    
    -- Linked Detection
    linked_prediction_id BIGINT,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_user_id_history FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_prediction_id FOREIGN KEY (linked_prediction_id) REFERENCES disease_predictions(id) ON DELETE SET NULL
);

-- ===================================================
-- Disease Reference Database
-- ===================================================
CREATE TABLE IF NOT EXISTS disease_reference (
    id SERIAL PRIMARY KEY,
    
    -- Disease Information
    disease_english VARCHAR(150) UNIQUE NOT NULL,
    disease_bengali VARCHAR(150),
    crop_type VARCHAR(100) NOT NULL,
    
    -- Classification
    severity_level VARCHAR(50),
    infection_type VARCHAR(100), -- fungal, bacterial, viral, pest, nutrient
    
    -- Management
    treatment_english TEXT,
    treatment_bengali TEXT,
    prevention_english TEXT,
    prevention_bengali TEXT,
    chemical_treatments TEXT[], -- Array of approved chemicals
    organic_treatments TEXT[], -- Array of organic methods
    
    -- Epidemiology
    season_susceptible VARCHAR(200),
    temperature_range VARCHAR(100),
    humidity_requirement VARCHAR(100),
    spread_mechanism VARCHAR(200),
    
    -- Metadata
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===================================================
-- ML Model Metrics Table (for tracking accuracy)
-- ===================================================
CREATE TABLE IF NOT EXISTS ml_model_metrics (
    id SERIAL PRIMARY KEY,
    
    model_name VARCHAR(100) NOT NULL,
    model_version VARCHAR(50) NOT NULL,
    
    -- Performance Metrics
    accuracy_percentage DECIMAL(5, 2),
    precision DECIMAL(5, 2),
    recall DECIMAL(5, 2),
    f1_score DECIMAL(5, 2),
    
    -- Training Info
    training_date DATE,
    deployment_date DATE,
    total_predictions BIGINT DEFAULT 0,
    successful_predictions BIGINT DEFAULT 0,
    
    -- Classes Info
    num_classes INTEGER,
    supported_crops TEXT[],
    
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===================================================
-- Indexes for Performance
-- ===================================================
CREATE INDEX IF NOT EXISTS idx_disease_predictions_user_id ON disease_predictions(user_id);
CREATE INDEX IF NOT EXISTS idx_disease_predictions_created_at ON disease_predictions(created_at);
CREATE INDEX IF NOT EXISTS idx_disease_predictions_crop_type ON disease_predictions(crop_type);
CREATE INDEX IF NOT EXISTS idx_disease_predictions_disease ON disease_predictions(disease_english);

CREATE INDEX IF NOT EXISTS idx_crop_health_history_user_id ON crop_health_history(user_id);
CREATE INDEX IF NOT EXISTS idx_crop_health_history_observation_date ON crop_health_history(observation_date);
CREATE INDEX IF NOT EXISTS idx_crop_health_history_health_status ON crop_health_history(health_status);

CREATE INDEX IF NOT EXISTS idx_disease_reference_disease ON disease_reference(disease_english);
CREATE INDEX IF NOT EXISTS idx_disease_reference_crop ON disease_reference(crop_type);

-- ===================================================
-- Insert Disease Reference Data (22 classes)
-- ===================================================
INSERT INTO disease_reference (disease_english, disease_bengali, crop_type, severity_level, infection_type, treatment_english, treatment_bengali, prevention_english, prevention_bengali) VALUES

-- Cashew Diseases
('anthracnose', 'অ্যানথ্রাকনোজ', 'Cashew', 'High', 'Fungal', 'Fungicide spray - Mancozeb or Bordeaux mixture', 'কীটনাশক স্প্রে - ম্যানকোজেব বা বোর্ডো মিশ্রণ', 'Remove infected leaves, improve air circulation', 'আক্রান্ত পাতা অপসারণ করুন, বায়ু সংচালন উন্নত করুন'),
('Cashew gumosis', 'কাজু গামোসিস', 'Cashew', 'High', 'Fungal', 'Copper fungicide, tree pruning', 'তামার কীটনাশক, গাছ ছাঁটাই', 'Avoid water stress, improve drainage', 'জল চাপ এড়ান, নিকাশি উন্নত করুন'),
('Cashew healthy', 'কাজু সুস্থ', 'Cashew', 'None', 'N/A', 'No treatment needed', 'কোনো চিকিত্সার প্রয়োজন নেই', 'Regular monitoring, proper maintenance', 'নিয়মিত পর্যবেক্ষণ, সঠিক রক্ষণাবেক্ষণ'),
('Cashew leaf miner', 'কাজু পাতার মাইনার', 'Cashew', 'Medium', 'Pest', 'Insecticide spray, remove affected leaves', 'কীটনাশক স্প্রে, আক্রান্ত পাতা অপসারণ', 'Field sanitation, crop rotation', 'মাঠ পরিষ্কার, ফসল ঘূর্ণন'),
('Cashew red rust', 'কাজু লাল মরিচা', 'Cashew', 'Medium', 'Fungal', 'Sulphur dusting or Wettable Sulphur spray', 'সালফার গুঁড়ো বা ভিজ্যা সালফার স্প্রে', 'Adequate spacing, improve air circulation', 'পর্যাপ্ত ব্যবধান, বায়ু সংচালন উন্নত করুন'),

-- Cassava Diseases
('Cassava bacterial blight', 'ক্যাসাভা ব্যাকটেরিয়া ব্লাইট', 'Cassava', 'High', 'Bacterial', 'Use disease-free planting materials', 'রোগমুক্ত রোপণ সামগ্রী ব্যবহার করুন', 'Remove infected stems, avoid overhead irrigation', 'আক্রান্ত কাণ্ড অপসারণ করুন, উপরে থেকে সেচ এড়ান'),
('Cassava brown spot', 'ক্যাসাভা বাদামী দাগ', 'Cassava', 'Low', 'Fungal', 'Fungicide spray - Mancozeb', 'কীটনাশক স্প্রে - ম্যানকোজেব', 'Improve air circulation, avoid overcrowding', 'বায়ু সংচালন উন্নত করুন, ভিড় এড়ান'),
('Cassava green mite', 'ক্যাসাভা সবুজ মাইট', 'Cassava', 'Medium', 'Pest', 'Acaricide spray, remove affected leaves', 'অ্যাকারিসাইড স্প্রে, আক্রান্ত পাতা অপসারণ', 'Monitor regularly, maintain plant vigor', 'নিয়মিত পর্যবেক্ষণ করুন, উদ্ভিদ শক্তি বজায় রাখুন'),
('Cassava healthy', 'ক্যাসাভা সুস্থ', 'Cassava', 'None', 'N/A', 'No treatment needed', 'কোনো চিকিত্সার প্রয়োজন নেই', 'Regular monitoring, proper maintenance', 'নিয়মিত পর্যবেক্ষণ, সঠিক রক্ষণাবেক্ষণ'),
('Cassava mosaic', 'ক্যাসাভা মোজাইক', 'Cassava', 'Critical', 'Viral', 'No cure - use resistant varieties', 'কোনো নিরাময় নেই - প্রতিরোধী জাত ব্যবহার করুন', 'Use disease-free planting materials, control whitefly', 'রোগমুক্ত রোপণ সামগ্রী ব্যবহার করুন, সাদা মাছি নিয়ন্ত্রণ করুন'),

-- Maize Diseases
('Maize fall armyworm', 'ভুট্টা ফল আর্মিওয়ার্ম', 'Maize', 'High', 'Pest', 'Insecticide spray, pheromone traps', 'কীটনাশক স্প্রে, ফেরোমোন ফাঁদ', 'Field sanitation, crop rotation', 'মাঠ পরিষ্কার, ফসল ঘূর্ণন'),
('Maize grasshoper', 'ভুট্টা ঘাসফড়িং', 'Maize', 'Medium', 'Pest', 'Insecticide spray, manual collection', 'কীটনাশক স্প্রে, ম্যানুয়াল সংগ্রহ', 'Deep plowing, trap crops', 'গভীর চাষ, ফাঁদ ফসল'),
('Maize healthy', 'ভুট্টা সুস্থ', 'Maize', 'None', 'N/A', 'No treatment needed', 'কোনো চিকিত্সার প্রয়োজন নেই', 'Regular monitoring, proper maintenance', 'নিয়মিত পর্যবেক্ষণ, সঠিক রক্ষণাবেক্ষণ'),
('Maize leaf beetle', 'ভুট্টা পাতার পোকা', 'Maize', 'Low', 'Pest', 'Insecticide spray, field sanitation', 'কীটনাশক স্প্রে, মাঠ পরিষ্কার', 'Deep plowing, crop rotation', 'গভীর চাষ, ফসল ঘূর্ণন'),
('Maize leaf blight', 'ভুট্টা পাতার ব্লাইট', 'Maize', 'High', 'Fungal', 'Fungicide spray - Mancozeb or Propiconazole', 'কীটনাশক স্প্রে - ম্যানকোজেব বা প্রোপিকোনাজোল', 'Use resistant varieties, improve air circulation', 'প্রতিরোধী জাত ব্যবহার করুন, বায়ু সংচালন উন্নত করুন'),
('Maize leaf spot', 'ভুট্টা পাতার দাগ', 'Maize', 'Medium', 'Fungal', 'Fungicide spray, remove infected leaves', 'কীটনাশক স্প্রে, আক্রান্ত পাতা অপসারণ', 'Improve drainage, avoid overcrowding', 'নিকাশি উন্নত করুন, ভিড় এড়ান'),
('Maize streak virus', 'ভুট্টা স্ট্রিক ভাইরাস', 'Maize', 'Critical', 'Viral', 'No cure - remove infected plants', 'কোনো নিরাময় নেই - আক্রান্ত উদ্ভিদ সরান', 'Use resistant varieties, control leafhoppers', 'প্রতিরোধী জাত ব্যবহার করুন, লিফহপার নিয়ন্ত্রণ করুন'),

-- Tomato Diseases
('Tomato healthy', 'টমেটো সুস্থ', 'Tomato', 'None', 'N/A', 'No treatment needed', 'কোনো চিকিত্সার প্রয়োজন নেই', 'Regular monitoring, proper maintenance', 'নিয়মিত পর্যবেক্ষণ, সঠিক রক্ষণাবেক্ষণ'),
('Tomato leaf blight', 'টমেটো পাতার ব্লাইট', 'Tomato', 'High', 'Fungal', 'Fungicide spray - Chlorothalonil or Mancozeb', 'কীটনাশক স্প্রে - ক্লোরোথ্যালোনিল বা ম্যানকোজেব', 'Improve air circulation, avoid overhead irrigation', 'বায়ু সংচালন উন্নত করুন, উপরে থেকে সেচ এড়ান'),
('Tomato leaf curl', 'টমেটো পাতা কুঁকড়ানো', 'Tomato', 'Critical', 'Viral', 'No cure - remove infected plants, control whitefly', 'কোনো নিরাময় নেই - আক্রান্ত উদ্ভিদ সরান, সাদা মাছি নিয়ন্ত্রণ করুন', 'Use resistant varieties, control vectors', 'প্রতিরোধী জাত ব্যবহার করুন, ভেক্টর নিয়ন্ত্রণ করুন'),
('Tomato septoria leaf spot', 'টমেটো সেপ্টোরিয়া লিফ স্পট', 'Tomato', 'Medium', 'Fungal', 'Fungicide spray, remove infected leaves', 'কীটনাশক স্প্রে, আক্রান্ত পাতা অপসারণ', 'Improve air circulation, field sanitation', 'বায়ু সংচালন উন্নত করুন, মাঠ পরিষ্কার'),
('Tomato verticulium wilt', 'টমেটো ভার্টিসিলিয়াম উইল্ট', 'Tomato', 'Critical', 'Fungal', 'No cure - use resistant varieties', 'কোনো নিরাময় নেই - প্রতিরোধী জাত ব্যবহার করুন', 'Soil sterilization, crop rotation', 'মাটি নির্বীজন, ফসল ঘূর্ণন');

-- ===================================================
-- Grant Permissions (uncomment as needed)
-- ===================================================
-- GRANT ALL PRIVILEGES ON TABLE disease_predictions TO your_user;
-- GRANT ALL PRIVILEGES ON TABLE crop_health_history TO your_user;
-- GRANT ALL PRIVILEGES ON TABLE disease_reference TO your_user;
-- GRANT ALL PRIVILEGES ON TABLE ml_model_metrics TO your_user;
