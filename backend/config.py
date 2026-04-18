"""
Centralized configuration for the VideoChat backend.
Reads all settings from environment variables with sensible defaults.
"""

import os
from dotenv import load_dotenv

load_dotenv()


class Config:
    """Application configuration loaded from environment variables."""

    # Database
    DATABASE_URL = os.environ.get("DATABASE_URL")

    # Security
    SECRET_KEY = os.environ.get("SECRET_KEY", "default_secret_key")

    # Server
    PORT = int(os.environ.get("PORT", 5001))
    DEBUG = os.environ.get("FLASK_ENV") == "development"

    # CORS — allowed frontend origins
    DEFAULT_ORIGINS = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ]

    @classmethod
    def get_allowed_origins(cls):
        """Return list of allowed CORS origins."""
        env_origins = os.environ.get("ALLOWED_ORIGINS", "")
        if env_origins:
            return env_origins.split(",")
        return cls.DEFAULT_ORIGINS

    # File uploads
    UPLOAD_FOLDER = os.path.join(os.getcwd(), "uploads")
    MAX_FILE_SIZE = 20 * 1024 * 1024  # 20 MB
