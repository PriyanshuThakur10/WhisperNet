CREATE TABLE users (
    id UUID PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    avatar TEXT,
    is_verified BOOLEAN DEFAULT FALSE
);

CREATE TABLE workspaces (
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    join_code VARCHAR(20) UNIQUE NOT NULL
);

CREATE TABLE channels (
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    workspace_id UUID REFERENCES workspaces(id)
);

CREATE TABLE messages (
    id UUID PRIMARY KEY,
    body TEXT NOT NULL,
    sender_id UUID REFERENCES users(id),
    channel_id UUID REFERENCES channels(id),
    workspace_id UUID REFERENCES workspaces(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
    id UUID PRIMARY KEY,
    order_id VARCHAR(100) UNIQUE,
    payment_id VARCHAR(100),
    amount NUMERIC(10,2),
    status VARCHAR(20)
);


-- sample queries
-- Get all channels in a workspace
SELECT c.name
FROM channels c
JOIN workspaces w
ON c.workspace_id = w.id;

-- Messages with sender details
SELECT m.body, u.username
FROM messages m
JOIN users u
ON m.sender_id = u.id;

-- Number of messages per workspace
SELECT workspace_id, COUNT(*)
FROM messages
GROUP BY workspace_id;