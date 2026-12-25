CREATE TABLE IF NOT EXISTS daily_usage (
    day TEXT PRIMARY KEY,
    calls INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    question TEXT NOT NULL CHECK(length(question) BETWEEN 1 AND 600),
    answer TEXT,
    source TEXT NOT NULL CHECK(source IN ('local', 'ai', 'unanswered')),
    topic TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS questions_created ON questions(created_at);
