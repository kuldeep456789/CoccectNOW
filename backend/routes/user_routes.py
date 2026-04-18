"""
User routes: profile, search, batch lookup.
"""

from flask import Blueprint, request, jsonify

from auth import token_required
from db import get_db_connection, release_db_connection

user_bp = Blueprint("users", __name__)


@user_bp.route("/users/me", methods=["GET"])
@token_required
def get_current_user(current_user_id):
    """Return the authenticated user's profile."""
    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()
        cur.execute(
            "SELECT uid, email, display_name, photo_url FROM users WHERE id = %s",
            (current_user_id,),
        )
        user = cur.fetchone()
        cur.close()
    finally:
        release_db_connection(conn)

    if not user:
        return jsonify({"message": "User not found"}), 404

    return jsonify({
        "uid": user[0],
        "email": user[1],
        "displayName": user[2],
        "photoURL": user[3],
    })


@user_bp.route("/profile", methods=["PUT"])
@token_required
def update_profile(current_user_id):
    """Update the authenticated user's display name and/or photo."""
    data = request.get_json()
    display_name = data.get("displayName")
    photo_url = data.get("photoURL")

    if not display_name and not photo_url:
        return jsonify({"message": "No fields to update"}), 400

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()
        fields, params = [], []

        if display_name:
            fields.append("display_name = %s")
            params.append(display_name)
        if photo_url:
            fields.append("photo_url = %s")
            params.append(photo_url)

        params.append(current_user_id)
        query = (
            f"UPDATE users SET {', '.join(fields)} "
            f"WHERE id = %s RETURNING uid, email, display_name, photo_url"
        )
        cur.execute(query, params)
        updated = cur.fetchone()
        conn.commit()
        cur.close()

        if not updated:
            return jsonify({"message": "User not found"}), 404

        return jsonify({
            "message": "Profile updated successfully",
            "user": {
                "uid": updated[0],
                "email": updated[1],
                "displayName": updated[2],
                "photoURL": updated[3],
            },
        })
    except Exception as e:
        conn.rollback()
        return jsonify({"message": str(e)}), 500
    finally:
        release_db_connection(conn)


@user_bp.route("/users/search", methods=["GET"])
@token_required
def search_users(current_user_id):
    """Search users by email or display name. Returns all users if no query."""
    query = request.args.get("q", "")

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()

        if not query:
            cur.execute(
                "SELECT uid, email, display_name, photo_url "
                "FROM users ORDER BY created_at DESC LIMIT 50"
            )
        else:
            cur.execute(
                "SELECT uid, email, display_name, photo_url "
                "FROM users WHERE email ILIKE %s OR display_name ILIKE %s",
                (f"%{query}%", f"%{query}%"),
            )

        users = cur.fetchall()
        cur.close()
    finally:
        release_db_connection(conn)

    return jsonify([
        {
            "uid": u[0],
            "email": u[1],
            "displayName": u[2],
            "photoURL": u[3],
        }
        for u in users
    ])


@user_bp.route("/users/batch", methods=["POST"])
@token_required
def get_users_batch(current_user_id):
    """Fetch multiple users by their UIDs in a single request."""
    data = request.get_json()
    uids = data.get("uids", [])

    if not uids:
        return jsonify([])

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()
        cur.execute(
            "SELECT uid, email, display_name, photo_url FROM users WHERE uid = ANY(%s)",
            (uids,),
        )
        users = cur.fetchall()
        cur.close()
    finally:
        release_db_connection(conn)

    return jsonify([
        {
            "uid": u[0],
            "email": u[1],
            "displayName": u[2],
            "photoURL": u[3],
        }
        for u in users
    ])
