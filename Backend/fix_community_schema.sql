-- Fix community_replies table schema
-- Drop and recreate with correct column types

DROP TABLE IF EXISTS reply_liked_by CASCADE;
DROP TABLE IF EXISTS community_replies CASCADE;

CREATE TABLE community_replies (
    id BIGSERIAL PRIMARY KEY,
    author_name VARCHAR(255) NOT NULL,
    author_email VARCHAR(255) NOT NULL,
    author_role VARCHAR(50) NOT NULL,
    author_avatar TEXT NOT NULL,
    content TEXT NOT NULL,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    likes INTEGER NOT NULL DEFAULT 0,
    post_id BIGINT,
    parent_reply_id BIGINT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES community_posts(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_reply_id) REFERENCES community_replies(id) ON DELETE CASCADE
);

CREATE TABLE reply_liked_by (
    reply_id BIGINT NOT NULL,
    liked_by_email VARCHAR(255) NOT NULL,
    PRIMARY KEY (reply_id, liked_by_email),
    FOREIGN KEY (reply_id) REFERENCES community_replies(id) ON DELETE CASCADE
);

-- Verify the schema
SELECT column_name, data_type, character_maximum_length
FROM information_schema.columns
WHERE table_name = 'community_replies' AND column_name IN ('author_avatar', 'content');
