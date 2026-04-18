"""
Authentication utilities: JWT token decorator and password hashing.
"""

import hashlib
from functools import wraps

import jwt
from flask import request, jsonify
from config import Config


def hash_password(password: str) -> str:
    """Hash a plaintext password using SHA-256."""
    return hashlib.sha256(password.encode()).hexdigest()


def generate_uid(email: str) -> str:
    """Generate a deterministic UID from an email address."""
    return hashlib.md5(email.encode()).hexdigest()


def token_required(f):
    """
    Flask route decorator that enforces JWT authentication.
    Injects `current_user_id` (integer PK) as the first argument.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None

        auth_header = request.headers.get("Authorization", "")
        if auth_header.startswith("Bearer "):
            token = auth_header.split(" ")[1]

        if not token:
            return jsonify({"message": "Token is missing!"}), 401

        try:
            payload = jwt.decode(token, Config.SECRET_KEY, algorithms=["HS256"])
            current_user_id = payload["user_id"]
        except jwt.ExpiredSignatureError:
            return jsonify({"message": "Token has expired!"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"message": "Token is invalid!"}), 401

        return f(current_user_id, *args, **kwargs)

    return decorated
