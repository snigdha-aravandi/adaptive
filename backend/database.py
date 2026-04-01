import sqlite3
import os

DB_PATH = 'C:/Adaptive/adaptive-elearning/backend/adaptive_learn.db'

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    with conn:
        # Create Tables
        conn.execute('''CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )''')
        
        conn.execute('''CREATE TABLE IF NOT EXISTS competencies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            order_index INTEGER
        )''')
        
        conn.execute('''CREATE TABLE IF NOT EXISTS prerequisites (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            competency_id INTEGER,
            prerequisite_id INTEGER,
            FOREIGN KEY(competency_id) REFERENCES competencies(id),
            FOREIGN KEY(prerequisite_id) REFERENCES competencies(id)
        )''')
        
        conn.execute('''CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            competency_id INTEGER,
            question_text TEXT NOT NULL,
            option_a TEXT, option_b TEXT, option_c TEXT, option_d TEXT,
            correct_option TEXT,
            difficulty TEXT,
            explanation TEXT,
            FOREIGN KEY(competency_id) REFERENCES competencies(id)
        )''')
        
        conn.execute('''CREATE TABLE IF NOT EXISTS learner_mastery (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            competency_id INTEGER,
            mastery_level REAL DEFAULT 0.0,
            is_mastered INTEGER DEFAULT 0,
            current_difficulty TEXT DEFAULT 'easy',
            FOREIGN KEY(user_id) REFERENCES users(id),
            FOREIGN KEY(competency_id) REFERENCES competencies(id)
        )''')
        
        conn.execute('''CREATE TABLE IF NOT EXISTS quiz_attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            competency_id INTEGER,
            score REAL,
            difficulty TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id),
            FOREIGN KEY(competency_id) REFERENCES competencies(id)
        )''')
        conn.execute('''CREATE TABLE IF NOT EXISTS learning_resources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            competency_id INTEGER,
            video_url TEXT,
            documentation TEXT,
            examples TEXT,
            key_points TEXT,
            FOREIGN KEY(competency_id) REFERENCES competencies(id)
        )''')
        
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database schema initialized with raw SQLite.")
