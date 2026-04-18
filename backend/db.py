"""
Database connection and initialization for Neon PostgreSQL.

Uses psycopg2's ThreadedConnectionPool to maintain a pool of persistent
connections, drastically reducing latency vs opening a new connection per
request.
"""

import psycopg2
from psycopg2 import pool as pg_pool
from config import Config

# ---------------------------------------------------------------------------
# Connection Pool — initialised once at startup, shared across all threads
# ---------------------------------------------------------------------------

_pool: pg_pool.ThreadedConnectionPool | None = None


def get_pool() -> pg_pool.ThreadedConnectionPool:
    """Return (and lazily initialise) the global connection pool."""
    global _pool
    if _pool is None or _pool.closed:
        _pool = pg_pool.ThreadedConnectionPool(
            minconn=2,
            maxconn=10,
            dsn=Config.DATABASE_URL,
            client_encoding="UTF8",
        )
        print("[DB] Connection pool initialised.")
    return _pool


def get_db_connection():
    """
    Borrow a connection from the pool.
    IMPORTANT: caller must call release_db_connection(conn) when done.
    Returns None on failure.
    """
    try:
        return get_pool().getconn()
    except Exception as e:
        print(f"[DB] Failed to get connection from pool: {e}")
        return None


def release_db_connection(conn):
    """Return a borrowed connection back to the pool."""
    try:
        if conn:
            get_pool().putconn(conn)
    except Exception as e:
        print(f"[DB] Failed to release connection: {e}")


def init_db():
    """
    Create all required tables if they don't already exist.
    Safe to call multiple times (idempotent).
    """
    conn = get_db_connection()
    if not conn:
        print("[DB] Failed to connect during initialization.")
        return

    try:
        cur = conn.cursor()

        # Users table
        cur.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id          SERIAL PRIMARY KEY,
                uid         VARCHAR(255) UNIQUE NOT NULL,
                email       VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                display_name  VARCHAR(255),
                photo_url     TEXT,
                created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """)

        # Conversations table
        cur.execute("""
            CREATE TABLE IF NOT EXISTS conversations (
                id          SERIAL PRIMARY KEY,
                last_message TEXT,
                updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """)

        # Many-to-many: which users belong to which conversations
        cur.execute("""
            CREATE TABLE IF NOT EXISTS conversation_participants (
                conversation_id INTEGER REFERENCES conversations(id) ON DELETE CASCADE,
                user_id         INTEGER REFERENCES users(id) ON DELETE CASCADE,
                PRIMARY KEY (conversation_id, user_id)
            );
        """)

        # Messages table
        cur.execute("""
            CREATE TABLE IF NOT EXISTS messages (
                id              SERIAL PRIMARY KEY,
                conversation_id INTEGER REFERENCES conversations(id) ON DELETE CASCADE,
                sender_id       INTEGER REFERENCES users(id) ON DELETE CASCADE,
                content         TEXT,
                type            VARCHAR(50) DEFAULT 'text',
                reply_to        INTEGER DEFAULT NULL,
                reactions       JSONB DEFAULT '{}'::jsonb,
                file_meta       JSONB DEFAULT NULL,
                is_deleted      BOOLEAN DEFAULT FALSE,
                created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """)

        # Indexes for faster lookups
        cur.execute("CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);")
        cur.execute("CREATE INDEX IF NOT EXISTS idx_participants_user ON conversation_participants(user_id);")
        cur.execute("CREATE INDEX IF NOT EXISTS idx_participants_conv ON conversation_participants(conversation_id);")

        conn.commit()
        cur.close()
        print("[DB] Initialized successfully.")
    except Exception as e:
        print(f"[DB] Initialization error: {e}")
    finally:
        release_db_connection(conn)


if __name__ == "__main__":
    init_db()
