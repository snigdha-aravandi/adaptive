from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from datetime import timedelta
import os

from routes.auth import auth_bp
from routes.quiz import quiz_bp
from routes.graph import graph_bp
from routes.ml import ml_bp
from routes.admin import admin_bp
from database import init_db

app = Flask(__name__)
# ULTIMATE PERMISSIVE CORS: Force all browsers to allow administrative traffic
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'jwt-secret-key-456')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)
app.config['JWT_TOKEN_LOCATION'] = ['headers']
jwt = JWTManager(app)

app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(quiz_bp, url_prefix='/api/quiz')
app.register_blueprint(graph_bp, url_prefix='/api/graph')
app.register_blueprint(ml_bp, url_prefix='/api/ml')
app.register_blueprint(admin_bp, url_prefix='/api/admin')

if __name__ == "__main__":
    init_db()
    app.run(debug=True, port=5000)
