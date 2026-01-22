-- Fix VARCHAR(255) to TEXT for community_replies table
ALTER TABLE community_replies ALTER COLUMN author_avatar TYPE TEXT;
ALTER TABLE community_replies ALTER COLUMN content TYPE TEXT;

-- Fix VARCHAR(255) to TEXT for community_posts table  
ALTER TABLE community_posts ALTER COLUMN author_avatar TYPE TEXT;
ALTER TABLE community_posts ALTER COLUMN content TYPE TEXT;
