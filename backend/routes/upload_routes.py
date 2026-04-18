"""
File upload route.
"""

import os
import uuid

from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename

from config import Config

upload_bp = Blueprint("upload", __name__)


@upload_bp.route("/upload", methods=["POST"])
def upload_file():
    """Upload a file (image, document, etc.) and return its URL."""
    if "file" not in request.files:
        return jsonify({"message": "No file part"}), 400

    file = request.files["file"]
    if file.filename == "":
        return jsonify({"message": "No selected file"}), 400

    if file:
        filename = secure_filename(file.filename)
        ext = filename.rsplit(".", 1)[1].lower() if "." in filename else ""
        new_filename = f"{uuid.uuid4()}.{ext}"

        os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)
        save_path = os.path.join(Config.UPLOAD_FOLDER, new_filename)
        file.save(save_path)

        return jsonify({"url": f"/uploads/{new_filename}"})

    return jsonify({"message": "Upload failed"}), 500
