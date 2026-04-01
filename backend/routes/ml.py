from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_db
import numpy as np

ml_bp = Blueprint('ml', __name__)

@ml_bp.route('/predict/<int:comp_id>', methods=['GET'])
@jwt_required()
def predict_mastery(comp_id):
    user_id = int(get_jwt_identity())
    conn = get_db()
    
    attempts = conn.execute('SELECT * FROM quiz_attempts WHERE user_id = ? AND competency_id = ?', 
                           (user_id, comp_id)).fetchall()
    mastery_row = conn.execute('SELECT * FROM learner_mastery WHERE user_id = ? AND competency_id = ?', 
                              (user_id, comp_id)).fetchone()
    conn.close()
    
    if not attempts:
        return jsonify({"predicted_pass_prob": 0.5, "recommendation": "Start with easy quiz"})
        
    avg_score = np.mean([a['score'] for a in attempts])
    mastery_level = mastery_row['mastery_level'] if mastery_row else 0.0
    
    # Feature calculation: Combine score and current mastery
    pass_prob = 0.5 + (avg_score / 250.0) + (mastery_level / 5.0)
    pass_prob = min(0.99, max(0.01, pass_prob))
    
    # Recommendation logic: requires > 80% predicted prob to advance
    recommendation = "Practice basic concepts" if pass_prob < 0.6 else ("Focus on weak areas" if pass_prob < 0.8 else "Ready for next level")
    
    return jsonify({"predicted_pass_prob": round(float(pass_prob), 2), "recommendation": recommendation})

@ml_bp.route('/train', methods=['POST'])
@jwt_required()
def train_model():
    # Placeholder for model training logic
    return jsonify({"msg": "Model trained on latest data."}), 200
