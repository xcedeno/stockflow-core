from flask import Blueprint, request, jsonify
from src.extensions import db, jwt
from src.models.auth import User
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token

bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    
    # Validaciones
    if not data.get('username') or not data.get('password') or not data.get('email'):
        return jsonify({'error': 'Faltan datos (username, email, password)'}), 400
    
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': 'El usuario ya existe'}), 400

    # Crear usuario con hash
    new_user = User(
        username=data['username'],
        email=data['email'],
        password_hash=generate_password_hash(data['password']),
        role=data.get('role', 'seller')
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({'message': 'Usuario creado exitosamente', 'id': new_user.id}), 201

@bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(username=data.get('username')).first()

    if user and check_password_hash(user.password_hash, data.get('password')):
        token = create_access_token(identity=str(user.id))
        return jsonify({'token': token, 'user': {'id': user.id, 'username': user.username, 'role': user.role}}), 200
        
    return jsonify({'error': 'Credenciales inválidas'}), 401