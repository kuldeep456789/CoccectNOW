"""
Conversation routes: create, list, get details, delete.
"""

from flask import Blueprint, request, jsonify

from auth import token_required
from db import get_db_connection, release_db_connection

conversation_bp = Blueprint("conversations", __name__)


@conversation_bp.route("/conversations", methods=["POST"])
@token_required
def create_conversation(current_user_id):
    """Create a new 1-on-1 conversation or return the existing one."""
    data = request.get_json()
    recipient_uid = data.get("recipientUid")

    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()

        # Look up recipient by UID
        cur.execute("SELECT id FROM users WHERE uid = %s", (recipient_uid,))
        recipient = cur.fetchone()
        if not recipient:
            cur.close()
            return jsonify({"message": "Recipient not found"}), 404

        recipient_id = recipient[0]

        # Check if a 1-on-1 conversation already exists between these two users
        cur.execute(
            """
            SELECT cp1.conversation_id
            FROM conversation_participants cp1
            JOIN conversation_participants cp2
                ON cp1.conversation_id = cp2.conversation_id
            WHERE cp1.user_id = %s AND cp2.user_id = %s
            AND (
                SELECT COUNT(*)
                FROM conversation_participants
                WHERE conversation_id = cp1.conversation_id
            ) = 2
            """,
            (current_user_id, recipient_id),
        )
        existing = cur.fetchone()
        if existing:
            cur.close()
            return jsonify({"conversationId": existing[0]}), 200

        # Create new conversation
        cur.execute(
            "INSERT INTO conversations (last_message) VALUES ('') RETURNING id"
        )
        conversation_id = cur.fetchone()[0]

        # Add both participants
        cur.execute(
            "INSERT INTO conversation_participants (conversation_id, user_id) VALUES (%s, %s)",
            (conversation_id, current_user_id),
        )
        cur.execute(
            "INSERT INTO conversation_participants (conversation_id, user_id) VALUES (%s, %s)",
            (conversation_id, recipient_id),
        )

        conn.commit()
        cur.close()
        return jsonify({"conversationId": conversation_id}), 201

    except Exception as e:
        conn.rollback()
        return jsonify({"message": str(e)}), 500
    finally:
        release_db_connection(conn)


@conversation_bp.route("/conversations", methods=["GET"])
@token_required
def get_conversations(current_user_id):
    """List all conversations for the authenticated user."""
    conn = get_db_connection()
    if not conn:
        return jsonify({"message": "Database connection failed"}), 500

    try:
        cur = conn.cursor()

        # Get current user's UID
        cur.execute("SELECT uid FROM users WHERE id = %s", (current_user_id,))
        current_uid = cur.fetchone()[0]

        # Fetch conversations with non-empty last messages
        cur.execute(
            """
            SELECT c.id, c.last_message, c.updated_at
            FROM conversations c
            JOIN conversation_participants cp ON c.id = cp.conversation_id
            WHERE cp.user_id = %s
              AND c.last_message IS NOT NULL
              AND LENGTH(TRIM(c.last_message)) > 0
            ORDER BY c.updated_at DESC
            """,
            (current_user_id,),
        )
        conversations = cur.fetchall()

        result = []
        for conv in conversations:
            conv_id = conv[0]

            # Get all participants for this conversation
            cur.execute(
                """
                SELECT u.uid, u.email, u.display_name, u.photo_url
                FROM users u
                JOIN conversation_participants cp ON u.id = cp.user_id
                WHERE cp.conversation_id = %s
                """,
                (conv_id,),
            )
            participants = cur.fetchall()
            participant_uids = [p[0] for p in participants]

            # Find the other user (for 1-on-1 display)
            other = next(
                (p for p in participants if p[0] != current_uid),
                participants[0] if participants else None,
            )

            user_info = {}
            if other:
                user_info = {
                    "uid": other[0],
                    "email": other[1],
                    "displayName": other[2],
                    "photoURL": other[3],
                }

            result.append({
                "conversationId": conv_id,
                "lastMessage": conv[1],
                "updatedAt": conv[2].isoformat() if conv[2] else None,
                "users": participant_uids,
                "userInfo": user_info,
            })

        cur.close()
        return jsonify(result)

    except Exception as e:
        return jsonify({"message": str(e)}), 500
    finally:
        release_db_connection(conn)


@conversation_bp.route("/conversations/<int:conversation_id>", methods=["GET"])
@token_required
def get_conversation_details(current_user_id, conversation_id):
    """Get details for a specific conversation."""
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

        # Fetch conversation
        cur.execute(
            "SELECT id, last_message, updated_at FROM conversations WHERE id = %s",
            (conversation_id,),
        )
        conv = cur.fetchone()
        if not conv:
            cur.close()
            return jsonify({"message": "Conversation not found"}), 404

        # Fetch participants
        cur.execute(
            """
            SELECT u.uid, u.email, u.display_name, u.photo_url
            FROM users u
            JOIN conversation_participants cp ON u.id = cp.user_id
            WHERE cp.conversation_id = %s
            """,
            (conversation_id,),
        )
        participants = cur.fetchall()
        cur.close()

        participant_uids = [p[0] for p in participants]
        users_info = [
            {
                "uid": p[0],
                "email": p[1],
                "displayName": p[2],
                "photoURL": p[3],
            }
            for p in participants
        ]

        return jsonify({
            "conversationId": conv[0],
            "lastMessage": conv[1],
            "users": participant_uids,
            "participants": users_info,
        })

    except Exception as e:
        return jsonify({"message": str(e)}), 500
    finally:
        release_db_connection(conn)


@conversation_bp.route("/conversations/<int:conversation_id>", methods=["DELETE"])
@token_required
def delete_conversation(current_user_id, conversation_id):
    """Delete a conversation and all its messages."""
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

        cur.execute("DELETE FROM messages WHERE conversation_id = %s", (conversation_id,))
        cur.execute("DELETE FROM conversation_participants WHERE conversation_id = %s", (conversation_id,))
        cur.execute("DELETE FROM conversations WHERE id = %s", (conversation_id,))
        conn.commit()
        cur.close()

        return jsonify({"message": "Conversation deleted successfully"}), 200

    except Exception as e:
        conn.rollback()
        return jsonify({"message": f"Failed to delete: {str(e)}"}), 500
    finally:
        release_db_connection(conn)
