from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, NGO, User

ngos_bp = Blueprint('ngos', __name__, url_prefix='/api/ngos')

@ngos_bp.route('', methods=['GET'])
def get_ngos():
    status = request.args.get('status')
    query = NGO.query
    if status:
        query = query.filter(NGO.verification_status == status)

    ngos = query.all()
    results = []
    for ngo in ngos:
        data = ngo.to_dict()
        if ngo.user:
            data['user_email'] = ngo.user.email
            data['user_phone'] = ngo.user.phone
            data['user_address'] = ngo.user.address
        results.append(data)

    return jsonify(results), 200

@ngos_bp.route('/<int:ngo_id>', methods=['GET'])
def get_ngo_detail(ngo_id):
    ngo = NGO.query.get(ngo_id)
    if not ngo:
        return jsonify({'error': 'NGO not found'}), 404
    data = ngo.to_dict()
    if ngo.user:
        data['user_email'] = ngo.user.email
        data['user_phone'] = ngo.user.phone
        data['user_address'] = ngo.user.address
    return jsonify(data), 200
