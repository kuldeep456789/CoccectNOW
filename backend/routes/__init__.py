"""
Route registry — combines all route blueprints into a single API blueprint.
"""

from flask import Blueprint

from routes.auth_routes import auth_bp
from routes.user_routes import user_bp
from routes.conversation_routes import conversation_bp
from routes.message_routes import message_bp
from routes.upload_routes import upload_bp

api_bp = Blueprint("api", __name__)

# Register each sub-blueprint onto the main API blueprint
api_bp.register_blueprint(auth_bp)
api_bp.register_blueprint(user_bp)
api_bp.register_blueprint(conversation_bp)
api_bp.register_blueprint(message_bp)
api_bp.register_blueprint(upload_bp)
