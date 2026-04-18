"""
Message routes: send, list, delete, reactions.
"""

from flask import Blueprint, request, jsonify
from psycopg2.extras import Json

from auth import token_required
from db import get_db_connection, release_db_connection

message_bp = Blueprint("messages", __name__)

# Lazy import to avoid circular dependency — set by app.py
socketio = None


def init_socketio(sio):
    """Inject the SocketIO instance (called from app.py)."""
    global socketio
    socketio = sio


@message_bp.route("/messages/<int:conversation_id>", methods=["GET"])
@token_required
def get_messages(current_user_id, conversation_id):
    """Return all messages for a conversation, ordered chronologically."""
    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()

        # Verify access
        cur.execute(
            "SELECT 1 FROM conversation_participants "
            "WHERE conversation_id = %s AND user_id = %s",
            (conversation_id, current_user_id),
        )
        if not cur.fetchone():
            cur.close()
            return jsonify({"message": "Unauthorized"}), 403

        cur.execute(
            """
            SELECT m.id, m.sender_id, m.content, m.type, m.created_at,
                   u.uid, m.reply_to, m.reactions, m.is_deleted, m.file_meta
            FROM messages m
            JOIN users u ON m.sender_id = u.id
            WHERE m.conversation_id = %s
            ORDER BY m.created_at ASC
            """,
            (conversation_id,),
        )
        messages = cur.fetchall()
        cur.close()

    finally:
        release_db_connection(conn)

    result = []
    for msg in messages:
        result.append({
            "id": msg[0],
            "senderId": msg[5],       # user UID
            "content": msg[2],
            "type": "removed" if msg[8] else msg[3],
            "createdAt": msg[4].isoformat(),
            "replyTo": msg[6],
            "reactions": msg[7] or {},
            "file": msg[9],
            "isDeleted": msg[8],
        })

    return jsonify(result)


@message_bp.route("/messages", methods=["POST"])
@token_required
def send_message(current_user_id):
    """Send a new message in a conversation."""
    data = request.get_json()
    conversation_id = data.get("conversationId")
    content = data.get("content")
    msg_type = data.get("type", "text")
    reply_to = data.get("replyTo")
    file_meta = data.get("file")

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()

        # Insert message
        cur.execute(
            "INSERT INTO messages "
            "(conversation_id, sender_id, content, type, reply_to, file_meta) "
            "VALUES (%s, %s, %s, %s, %s, %s) RETURNING id",
            (
                conversation_id,
                current_user_id,
                content,
                msg_type,
                reply_to,
                Json(file_meta) if file_meta else None,
            ),
        )

        # Update conversation's last message timestamp
        cur.execute(
            "UPDATE conversations SET last_message = %s, updated_at = CURRENT_TIMESTAMP "
            "WHERE id = %s",
            (content, conversation_id),
        )

        conn.commit()
        cur.close()

    except Exception as e:
        conn.rollback()
        return jsonify({"message": str(e)}), 500
    finally:
        release_db_connection(conn)

    # Notify connected clients via WebSocket
    if socketio:
        socketio.emit(
            "new-message",
            {"conversationId": conversation_id},
            to=str(conversation_id),
        )

    return jsonify({"status": "sent"}), 201


@message_bp.route("/messages/<int:message_id>", methods=["DELETE"])
@token_required
def delete_message(current_user_id, message_id):
    """Soft-delete a message (only the sender can delete)."""
    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()

        cur.execute("SELECT sender_id FROM messages WHERE id = %s", (message_id,))
        msg = cur.fetchone()
        if not msg:
            cur.close()
            return jsonify({"message": "Message not found"}), 404

        if msg[0] != current_user_id:
            cur.close()
            return jsonify({"message": "Unauthorized"}), 403

        cur.execute("UPDATE messages SET is_deleted = TRUE WHERE id = %s", (message_id,))
        conn.commit()
        cur.close()

    except Exception as e:
        conn.rollback()
        return jsonify({"message": str(e)}), 500
    finally:
        release_db_connection(conn)

    return jsonify({"status": "deleted"}), 200


@message_bp.route("/messages/<int:message_id>/reactions", methods=["POST"])
@token_required
def toggle_reaction(current_user_id, message_id):
    """Toggle a reaction on a message. Same reaction again removes it."""
    data = request.get_json()
    reaction = data.get("reaction")

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()

        # Get user UID
        cur.execute("SELECT uid FROM users WHERE id = %s", (current_user_id,))
        user_uid = cur.fetchone()[0]

        # Get current reactions
        cur.execute("SELECT reactions FROM messages WHERE id = %s", (message_id,))
        res = cur.fetchone()
        if not res:
            cur.close()
            return jsonify({"message": "Message not found"}), 404

        current_reactions = res[0] or {}

        # Toggle: remove if same, set if different
        if current_reactions.get(user_uid) == reaction:
            del current_reactions[user_uid]
        else:
            current_reactions[user_uid] = reaction

        cur.execute(
            "UPDATE messages SET reactions = %s WHERE id = %s",
            (Json(current_reactions), message_id),
        )
        conn.commit()
        cur.close()

    except Exception as e:
        conn.rollback()
        return jsonify({"message": str(e)}), 500
    finally:
        release_db_connection(conn)

    return jsonify({"status": "updated", "reactions": current_reactions}), 200
