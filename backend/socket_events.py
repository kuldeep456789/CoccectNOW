"""
Socket.IO event handlers for real-time communication.
Handles room joining, WebRTC signaling, and gesture actions.
"""


def register_socket_events(socketio):
    """Register all Socket.IO event handlers on the given instance."""

    @socketio.on("join-room")
    def handle_join_room(data):
        from flask_socketio import join_room

        room = data.get("room")
        if room:
            join_room(str(room))
            print(f"[Socket] User joined room: {room}")

    @socketio.on("signal")
    def handle_signal(data):
        from flask_socketio import emit

        room = data.get("room")
        if room:
            emit("signal", data, to=str(room), include_self=False)

    @socketio.on("gesture-action")
    def handle_gesture_action(data):
        from flask_socketio import emit

        room = data.get("room")
        if room:
            emit("gesture-action", data, to=str(room), include_self=False)
