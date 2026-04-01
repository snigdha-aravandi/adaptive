from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_db

graph_bp = Blueprint('graph', __name__)

@graph_bp.route('/competencies', methods=['GET'])
@jwt_required()
def get_graph():
    user_id = int(get_jwt_identity())
    conn = get_db()

    competencies = conn.execute('SELECT * FROM competencies ORDER BY order_index').fetchall()
    all_prereqs = conn.execute('SELECT * FROM prerequisites').fetchall()
    mastery_rows = conn.execute('SELECT * FROM learner_mastery WHERE user_id = ?', (user_id,)).fetchall()
    conn.close()

    mastery_map = {row['competency_id']: row for row in mastery_rows}
    prereq_map = {}
    for p in all_prereqs:
        prereq_map.setdefault(p['competency_id'], []).append(p['prerequisite_id'])

    result = []
    for c in competencies:
        cid = c['id']
        mastery = mastery_map.get(cid)
        prereq_ids = prereq_map.get(cid, [])

        is_unlocked = all(
            mastery_map.get(pid) and mastery_map[pid]['is_mastered'] == 1
            for pid in prereq_ids
        ) if prereq_ids else True

        result.append({
            'id': cid,
            'name': c['name'],
            'description': c['description'],
            'prerequisites': prereq_ids,
            'mastery_level': round(mastery['mastery_level'] * 100, 1) if mastery else 0.0,
            'is_mastered': bool(mastery['is_mastered']) if mastery else False,
            'current_difficulty': mastery['current_difficulty'] if mastery else 'easy',
            'is_unlocked': is_unlocked
        })

    return jsonify({'competencies': result})

@graph_bp.route('/resources/<int:comp_id>', methods=['GET'])
@jwt_required()
def get_resources(comp_id):
    conn = get_db()
    res = conn.execute('SELECT * FROM learning_resources WHERE competency_id = ?', (comp_id,)).fetchone()
    conn.close()
    
    if not res:
        return jsonify({"msg": "Resources not found for this topic"}), 404
        
    return jsonify({
        "video_url": res['video_url'],
        "documentation": res['documentation'],
        "examples": res['examples'],
        "key_points": res['key_points'],
        "doc_url": res['doc_url']
    })
