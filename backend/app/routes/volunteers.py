from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, Volunteer, User

volunteers_bp = Blueprint('volunteers', __name__, url_prefix='/api/volunteers')

@volunteers_bp.route('', methods=['GET'])
def get_volunteers():
    availability = request.args.get('availability')
    query = Volunteer.query
    if availability:
        query = query.filter(Volunteer.availability == availability)

    volunteers = query.all()
    results = []
    for vol in volunteers:
        data = vol.to_dict()
        if vol.user:
            data['name'] = vol.user.name
            data['email'] = vol.user.email
            data['phone'] = vol.user.phone
            data['latitude'] = vol.user.latitude
            data['longitude'] = vol.user.longitude
        results.append(data)

    return jsonify(results), 200

@volunteers_bp.route('/availability', methods=['PUT'])
@jwt_required()
def toggle_availability():
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))

    if not user or user.role != 'volunteer' or not user.volunteer_profile:
        return jsonify({'error': 'Volunteer profile not found'}), 404

    data = request.get_json() or {}
    availability = data.get('availability', 'available')

    user.volunteer_profile.availability = availability
    db.session.commit()

    return jsonify({
        'message': f'Availability updated to {availability}',
        'volunteer': user.volunteer_profile.to_dict()
    }), 200
