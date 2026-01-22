-- Drop existing table if it exists
DROP TABLE IF EXISTS success_stories CASCADE;

-- Create success_stories table with proper column types
CREATE TABLE success_stories (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    farmer VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL,
    farm_size VARCHAR(255) NOT NULL,
    experience VARCHAR(255) NOT NULL,
    before_yield VARCHAR(255) NOT NULL,
    after_yield VARCHAR(255) NOT NULL,
    water_before VARCHAR(255) NOT NULL,
    water_after VARCHAR(255) NOT NULL,
    yield_increase VARCHAR(255) NOT NULL,
    water_saved VARCHAR(255) NOT NULL,
    main_challenges TEXT NOT NULL,
    solutions TEXT NOT NULL,
    results TEXT NOT NULL,
    testimonial TEXT,
    tools_used TEXT NOT NULL,
    investment VARCHAR(255) NOT NULL,
    roi VARCHAR(255) NOT NULL,
    image TEXT,
    color VARCHAR(255),
    description TEXT
);
