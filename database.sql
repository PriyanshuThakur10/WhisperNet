-- =========================================================
-- WhisperNet Database Schema (PostgreSQL)
-- Mirrors the FastAPI + SQLAlchemy models
-- =========================================================

CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    avatar TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_token VARCHAR(20),
    verification_token_expiry TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE workspaces (
    id UUID PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    join_code VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE members (
    id UUID PRIMARY KEY,
    workspace_id UUID NOT NULL,
    user_id UUID NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'member',

    CONSTRAINT fk_member_workspace
        FOREIGN KEY (workspace_id)
        REFERENCES workspaces(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_member_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT unique_workspace_member
        UNIQUE(workspace_id, user_id)
);

CREATE TABLE channels (
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    workspace_id UUID NOT NULL,

    CONSTRAINT fk_channel_workspace
        FOREIGN KEY (workspace_id)
        REFERENCES workspaces(id)
        ON DELETE CASCADE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
    id UUID PRIMARY KEY,
    body TEXT NOT NULL,
    image TEXT,
    sender_id UUID NOT NULL,
    channel_id UUID NOT NULL,
    workspace_id UUID NOT NULL,

    CONSTRAINT fk_message_sender
        FOREIGN KEY (sender_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_message_channel
        FOREIGN KEY (channel_id)
        REFERENCES channels(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_message_workspace
        FOREIGN KEY (workspace_id)
        REFERENCES workspaces(id)
        ON DELETE CASCADE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
    id UUID PRIMARY KEY,
    order_id VARCHAR(255) UNIQUE NOT NULL,
    payment_id VARCHAR(255),
    amount NUMERIC(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'created',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- Sample Queries Used in WhisperNet
-- =========================================================

-- 1. Find all registered users
SELECT id, username, email
FROM users;

------------------------------------------------------------

-- 2. Search for a user by email
SELECT *
FROM users
WHERE email = 'john@example.com';

------------------------------------------------------------

-- 3. Show all workspaces available
SELECT id, name, description
FROM workspaces;

------------------------------------------------------------

-- 4. List all members of a workspace with their roles
SELECT
    u.username,
    u.email,
    m.role
FROM members m
JOIN users u
ON m.user_id = u.id
WHERE m.workspace_id = 'WORKSPACE_UUID';

------------------------------------------------------------

-- 5. Display all channels inside a workspace
SELECT
    name
FROM channels
WHERE workspace_id = 'WORKSPACE_UUID';

------------------------------------------------------------

-- 6. Retrieve chat history of a channel
SELECT
    u.username,
    msg.body,
    msg.created_at
FROM messages msg
JOIN users u
ON msg.sender_id = u.id
WHERE msg.channel_id = 'CHANNEL_UUID'
ORDER BY msg.created_at;

------------------------------------------------------------

-- 7. Count total messages sent by each user
SELECT
    u.username,
    COUNT(msg.id) AS total_messages
FROM users u
LEFT JOIN messages msg
ON u.id = msg.sender_id
GROUP BY u.id, u.username
ORDER BY total_messages DESC;

------------------------------------------------------------

-- 8. Find the most active workspace
SELECT
    w.name,
    COUNT(msg.id) AS messages_sent
FROM workspaces w
LEFT JOIN messages msg
ON w.id = msg.workspace_id
GROUP BY w.id, w.name
ORDER BY messages_sent DESC;

------------------------------------------------------------

-- 9. Find all administrators of every workspace
SELECT
    w.name,
    u.username
FROM members m
JOIN users u
ON m.user_id = u.id
JOIN workspaces w
ON m.workspace_id = w.id
WHERE m.role = 'admin';

------------------------------------------------------------

-- 10. Show successful payments
SELECT
    order_id,
    payment_id,
    amount
FROM payments
WHERE status = 'success';

------------------------------------------------------------

-- 11. Calculate total revenue from successful payments
SELECT
    SUM(amount) AS total_revenue
FROM payments
WHERE status = 'success';

------------------------------------------------------------

-- 12. Find users who have never sent a message
SELECT
    username
FROM users
WHERE id NOT IN (
    SELECT sender_id
    FROM messages
);