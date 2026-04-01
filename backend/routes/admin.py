from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_db

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/ping', methods=['GET'])
@jwt_required()
def ping():
    # Simplest possible check to verify connection
    return jsonify({"status": "CONNECTED", "identity": get_jwt_identity()})

def is_admin():
    try:
        identity = get_jwt_identity()
        if not identity: return False
        
        # Identity from JWT is almost always a string
        # Database ID is almost always an integer
        conn = get_db()
        cursor = conn.execute('SELECT id FROM users WHERE id = ? AND lower(email) = ?', (identity, "admin@system.com"))
        user = cursor.fetchone()
        conn.close()
        
        return user is not None
    except Exception as e:
        print(f"CRITICAL IDENTITY FAIL: {e}")
        return False

@admin_bp.route('/analytics', methods=['GET'])
@jwt_required()
def get_analytics():
    try:
        if not is_admin(): return jsonify({"msg": "Admin Access Required"}), 403
        
        conn = get_db()
        t_users = conn.execute('SELECT COUNT(*) FROM users').fetchone()[0]
        t_attempts = conn.execute('SELECT COUNT(*) FROM quiz_attempts').fetchone()[0]
        avg_raw = conn.execute('SELECT AVG(score) FROM quiz_attempts').fetchone()[0]
        avg_score = round(float(avg_raw), 1) if avg_raw is not None else 0
        
        conn.close()
        return jsonify({
            "total_users": int(t_users),
            "total_attempts": int(t_attempts),
            "avg_score": avg_score,
            "most_attempted_competency": "No Data",
            "recent_attempts": []
        })
    except Exception as e:
        # If this crashes, the 500 error will show this message in the toast
        return jsonify({"msg": "CRASH_DURING_ANALYTICS", "error": str(e)}), 500
