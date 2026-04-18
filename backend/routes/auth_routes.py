"""
Authentication routes: signup and login.
"""

import datetime

import jwt
from flask import Blueprint, request, jsonify

from auth import hash_password, generate_uid
from config import Config
from db import get_db_connection, release_db_connection

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/auth/signup", methods=["POST"])
def signup():
    """Register a new user account."""
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")
    display_name = data.get("displayName")

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    password_hash = hash_password(password)
    uid = generate_uid(email)

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO users (uid, email, password_hash, display_name) "
            "VALUES (%s, %s, %s, %s) RETURNING id",
            (uid, email, password_hash, display_name),
        )
        conn.commit()
        cur.close()
        return jsonify({"message": "User created successfully", "uid": uid}), 201

    except Exception as e:
        conn.rollback()
        error_msg = str(e).lower()
        if "unique" in error_msg or "duplicate" in error_msg:
            return jsonify({"message": "User with this email already exists"}), 400
        return jsonify({"message": str(e)}), 400
    finally:
        release_db_connection(conn)


@auth_bp.route("/auth/login", methods=["POST"])
def login():
    """Authenticate user and return a JWT token."""
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    password_hash = hash_password(password)

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()
        cur.execute(
            "SELECT id, uid, email, display_name, photo_url "
            "FROM users WHERE email = %s AND password_hash = %s",
            (email, password_hash),
        )
        user = cur.fetchone()
        cur.close()
    finally:
        release_db_connection(conn)

    if not user:
        return jsonify({"message": "Invalid credentials"}), 401

    token = jwt.encode(
        {
            "user_id": user[0],
            "uid": user[1],
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=24),
        },
        Config.SECRET_KEY,
        algorithm="HS256",
    )

    return jsonify({
        "token": token,
        "user": {
            "uid": user[1],
            "email": user[2],
            "displayName": user[3],
            "photoURL": user[4],
        },
    })
