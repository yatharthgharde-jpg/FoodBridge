import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'foodbridge-secret-key-2026'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or 'sqlite:///' + os.path.join(BASE_DIR, 'foodbridge.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY') or 'foodbridge-jwt-secret-key-2026'
    JWT_ACCESS_TOKEN_EXPIRES = 86400  # 24 hours in seconds
    UPLOAD_FOLDER = os.path.join(BASE_DIR, 'uploads')
