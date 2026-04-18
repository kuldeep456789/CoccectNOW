"""
ConnectNow VideoChat — Flask Application Entry Point.

Binds together: Flask app, CORS, SocketIO, routes, and database init.
Runs on port 5001 by default (separate from the main backend on 5000).
"""

import os

from flask import Flask, send_from_directory
from flask_cors import CORS
from flask_socketio import SocketIO

from config import Config
from db import init_db
from routes import api_bp
from routes.message_routes import init_socketio
from socket_events import register_socket_events

# ---------------------------------------------------------------------------
# App Factory
# ---------------------------------------------------------------------------

app = Flask(__name__)
app.config["SECRET_KEY"] = Config.SECRET_KEY

# CORS
allowed_origins = Config.get_allowed_origins()
CORS(app, resources={
    r"/api/*": {"origins": allowed_origins},
    r"/uploads/*": {"origins": allowed_origins},
})

# Socket.IO
socketio = SocketIO(app, cors_allowed_origins=allowed_origins)

# Inject socketio into message routes (for new-message emit)
init_socketio(socketio)

# Register socket event handlers
register_socket_events(socketio)

# Register API routes under /api prefix
app.register_blueprint(api_bp, url_prefix="/api")

# ---------------------------------------------------------------------------
# Static file serving (uploads)
# ---------------------------------------------------------------------------

os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)


@app.route("/uploads/<path:filename>")
def uploaded_file(filename):
    """Serve uploaded files from the uploads directory."""
    return send_from_directory(Config.UPLOAD_FOLDER, filename)


@app.route("/")
def index():
    """Health check endpoint."""
    return "ConnectNow VideoChat Backend is running!"


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    if Config.DEBUG:
        init_db()

    print(f"[App] ConnectNow VideoChat Backend starting on port {Config.PORT}...")
    socketio.run(app, host="0.0.0.0", port=Config.PORT, debug=Config.DEBUG)
