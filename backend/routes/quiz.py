from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_db

quiz_bp = Blueprint('quiz', __name__)

@quiz_bp.route('/questions/<int:comp_id>/<string:difficulty>', methods=['GET'])
@jwt_required()
def get_questions(comp_id, difficulty):
    conn = get_db()
    questions = conn.execute('SELECT * FROM questions WHERE competency_id = ? AND difficulty = ? ORDER BY RANDOM() LIMIT 5', 
                            (comp_id, difficulty)).fetchall()
    conn.close()
    
    # Updated to include explanation and correct_option in the payload for immediate frontend feedback
    return jsonify([dict(q) for q in questions])

@quiz_bp.route('/check', methods=['POST'])
@jwt_required()
def check_answer():
    data = request.json
    question_id = data.get('question_id')
    selected_option = data.get('selected_option') # 'A', 'B', 'C', or 'D'
    
    conn = get_db()
    question = conn.execute('SELECT * FROM questions WHERE id = ?', (question_id,)).fetchone()
    conn.close()
    
    if not question:
        return jsonify({"msg": "Question not found"}), 404
        
    is_correct = (selected_option == question['correct_option'])
    
    # TASK 2: Feedback Enhancement Format
    return jsonify({
        "selected_option": selected_option,
        "correct_option": question['correct_option'],
        "is_correct": is_correct,
        "explanation": question['explanation']
    })

@quiz_bp.route('/submit', methods=['POST'])
@jwt_required()
def submit_quiz():
    user_id = int(get_jwt_identity())
    data = request.json
    comp_id = data.get('competency_id')
    score = data.get('score')  
    difficulty = data.get('difficulty')
    
    conn = get_db()
    with conn:
        conn.execute('INSERT INTO quiz_attempts (user_id, competency_id, score, difficulty) VALUES (?, ?, ?, ?)', 
                    (user_id, comp_id, score, difficulty))
        
        row = conn.execute('SELECT * FROM learner_mastery WHERE user_id = ? AND competency_id = ?', 
                                  (user_id, comp_id)).fetchone()
        
        mastery_level = row['mastery_level'] if row else 0.0
        new_difficulty = difficulty
        is_mastered = row['is_mastered'] if row else 0
        
        if score >= 80:
            mastery_level = min(1.0, mastery_level + 0.2)
            if difficulty == 'easy': new_difficulty = 'medium'
            elif difficulty == 'medium': new_difficulty = 'hard'
            if mastery_level >= 1.0: is_mastered = 1
        elif score < 50:
            mastery_level = max(0.0, mastery_level - 0.1)
            if difficulty == 'hard': new_difficulty = 'medium'
            elif difficulty == 'medium': new_difficulty = 'easy'
            
        if row:
            conn.execute('UPDATE learner_mastery SET mastery_level = ?, is_mastered = ?, current_difficulty = ? WHERE id = ?', 
                        (mastery_level, is_mastered, new_difficulty, row['id']))
        else:
            conn.execute('INSERT INTO learner_mastery (user_id, competency_id, mastery_level, is_mastered, current_difficulty) VALUES (?, ?, ?, ?, ?)', 
                        (user_id, comp_id, mastery_level, is_mastered, new_difficulty))
    conn.close()
    
    return jsonify({"mastery_level": mastery_level, "new_difficulty": new_difficulty, "is_mastered": bool(is_mastered)})
