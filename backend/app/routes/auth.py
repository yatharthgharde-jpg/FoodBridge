from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from app.models import db, User, NGO, Volunteer, Notification

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}

    name = data.get('name')
    email = data.get('email', '').strip().lower()
    password = data.get('password')
    role = data.get('role', 'donor')  # donor, ngo, volunteer
    phone = data.get('phone', '')
    address = data.get('address', '')
    latitude = data.get('latitude', 18.5204)  # default Pune
    longitude = data.get('longitude', 73.8567)

    if not name or not email or not password:
        return jsonify({'error': 'Name, email, and password are required'}), 400

    if role not in ['donor', 'ngo', 'volunteer']:
        return jsonify({'error': 'Invalid user role specified'}), 400

    existing_user = User.query.filter_by(email=email).first()
    if existing_user:
        return jsonify({'error': 'An account with this email already exists'}), 400

    # Create User
    # Donors are auto-verified for ease of demo, NGOs require admin verification
    is_verified = True if role in ['donor', 'volunteer'] else False

    user = User(
        name=name,
        email=email,
        phone=phone,
        role=role,
        address=address,
        latitude=float(latitude) if latitude else 18.5204,
        longitude=float(longitude) if longitude else 73.8567,
        is_verified=is_verified
    )
    user.set_password(password)
    db.session.add(user)
    db.session.flush()

    # Create role specific profiles
    if role == 'ngo':
        org_name = data.get('organization_name', name)
        reg_num = data.get('registration_number', 'REG-PENDING')
        beneficiaries = data.get('beneficiaries', 100)
        service_area = data.get('service_area', address or 'Pune')
        verification_doc = data.get('verification_document', 'document_submitted.pdf')
        contact_person = data.get('contact_person', name)

        ngo = NGO(
            user_id=user.id,
            organization_name=org_name,
            registration_number=reg_num,
            beneficiaries=int(beneficiaries) if beneficiaries else 0,
            service_area=service_area,
            verification_document=verification_doc,
            verification_status='pending',
            contact_person=contact_person
        )
        db.session.add(ngo)

        # Send notification to user
        notif = Notification(
            user_id=user.id,
            title='Registration Submitted',
            message='Your NGO account registration has been submitted. Pending admin verification.',
            type='warning'
        )
        db.session.add(notif)

    elif role == 'volunteer':
        availability = data.get('availability', 'available')
        service_radius = data.get('service_radius', 10.0)
        vehicle_type = data.get('vehicle_type', 'Two Wheeler')

        volunteer = Volunteer(
            user_id=user.id,
            availability=availability,
            service_radius=float(service_radius) if service_radius else 10.0,
            vehicle_type=vehicle_type
        )
        db.session.add(volunteer)

        notif = Notification(
            user_id=user.id,
            title='Welcome to FoodBridge!',
            message='Thank you for signing up as a Volunteer. You can now accept pickup tasks!',
            type='success'
        )
        db.session.add(notif)

    elif role == 'donor':
        notif = Notification(
            user_id=user.id,
            title='Welcome Food Donor!',
            message='Thank you for joining FoodBridge. You can now list surplus food to rescue.',
            type='success'
        )
        db.session.add(notif)

    db.session.commit()

    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        'message': 'Registration successful',
        'access_token': access_token,
        'user': user.to_dict()
    }), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email', '').strip().lower()
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not user.check_password(password):
        return jsonify({'error': 'Invalid credentials'}), 401

    if user.is_suspended:
        return jsonify({'error': 'Your account has been suspended. Please contact platform admin.'}), 403

    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        'message': 'Login successful',
        'access_token': access_token,
        'user': user.to_dict()
    }), 200


@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'user': user.to_dict()}), 200


@auth_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))
    if not user:
        return jsonify({'error': 'User not found'}), 404

    data = request.get_json() or {}
    if 'name' in data:
        user.name = data['name']
    if 'phone' in data:
        user.phone = data['phone']
    if 'address' in data:
        user.address = data['address']
    if 'latitude' in data and data['latitude'] is not None:
        user.latitude = float(data['latitude'])
    if 'longitude' in data and data['longitude'] is not None:
        user.longitude = float(data['longitude'])

    if user.role == 'ngo' and user.ngo_profile:
        if 'organization_name' in data:
            user.ngo_profile.organization_name = data['organization_name']
        if 'service_area' in data:
            user.ngo_profile.service_area = data['service_area']
        if 'beneficiaries' in data:
            user.ngo_profile.beneficiaries = int(data['beneficiaries'])

    if user.role == 'volunteer' and user.volunteer_profile:
        if 'availability' in data:
            user.volunteer_profile.availability = data['availability']
        if 'service_radius' in data:
            user.volunteer_profile.service_radius = float(data['service_radius'])
        if 'vehicle_type' in data:
            user.volunteer_profile.vehicle_type = data['vehicle_type']

    db.session.commit()
    return jsonify({'message': 'Profile updated successfully', 'user': user.to_dict()}), 200
