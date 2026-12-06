from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime, timedelta
from app.models import db, User, NGO, Volunteer, Donation, DonationHistory, Notification, PickupTask
from app.utils.geo import calculate_distance
from app.utils.expiry import check_and_update_expired_donations

donations_bp = Blueprint('donations', __name__, url_prefix='/api/donations')

@donations_bp.route('', methods=['GET'])
def get_donations():
    # Automatically update expired donations first
    check_and_update_expired_donations()

    status = request.args.get('status')
    donor_id = request.args.get('donor_id')
    ngo_id = request.args.get('ngo_id')
    food_type = request.args.get('food_type')
    lat = request.args.get('lat')
    lng = request.args.get('lng')

    query = Donation.query

    if status:
        query = query.filter(Donation.status == status)
    if donor_id:
        query = query.filter(Donation.donor_id == int(donor_id))
    if ngo_id:
        query = query.filter(Donation.claimed_by_ngo_id == int(ngo_id))
    if food_type and food_type != 'All':
        query = query.filter(Donation.food_type == food_type)

    donations = query.order_by(Donation.created_at.desc()).all()
    results = []

    user_lat = float(lat) if lat else None
    user_lng = float(lng) if lng else None

    for d in donations:
        item = d.to_dict()
        if user_lat and user_lng and d.latitude and d.longitude:
            dist = calculate_distance(user_lat, user_lng, d.latitude, d.longitude)
            item['distance_km'] = dist
        else:
            item['distance_km'] = None
        results.append(item)

    # Sort by distance if user lat/lng provided
    if user_lat and user_lng:
        results.sort(key=lambda x: x['distance_km'] if x['distance_km'] is not None else 9999)

    return jsonify(results), 200


@donations_bp.route('/<int:donation_id>', methods=['GET'])
def get_donation_detail(donation_id):
    check_and_update_expired_donations()

    donation = Donation.query.get(donation_id)
    if not donation:
        return jsonify({'error': 'Donation not found'}), 404

    data = donation.to_dict()
    data['history'] = [h.to_dict() for h in donation.history.order_by(DonationHistory.timestamp.asc()).all()]
    if donation.pickup_task:
        data['pickup_task'] = donation.pickup_task.to_dict()

    return jsonify(data), 200


@donations_bp.route('', methods=['POST'])
@jwt_required()
def create_donation():
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))

    if not user or user.role != 'donor':
        return jsonify({'error': 'Only registered food donors can create donations'}), 403

    data = request.get_json() or {}

    food_name = data.get('food_name')
    quantity = data.get('quantity')
    unit = data.get('unit', 'packets')
    expiry_hours = data.get('expiry_hours', 3)
    pickup_location = data.get('pickup_location') or user.address or 'Pune'
    latitude = data.get('latitude') or user.latitude or 18.5204
    longitude = data.get('longitude') or user.longitude or 73.8567

    if not food_name or not quantity or not pickup_location:
        return jsonify({'error': 'Food name, quantity, and pickup location are required'}), 400

    now = datetime.utcnow()
    # Calculate expiry time
    if 'expiry_time' in data and data['expiry_time']:
        try:
            expiry_time = datetime.fromisoformat(data['expiry_time'].replace('Z', '+00:00'))
        except ValueError:
            expiry_time = now + timedelta(hours=int(expiry_hours))
    else:
        expiry_time = now + timedelta(hours=int(expiry_hours))

    donation = Donation(
        donor_id=user.id,
        food_name=food_name,
        description=data.get('description', ''),
        quantity=int(quantity),
        unit=unit,
        food_type=data.get('food_type', 'Veg'),
        preparation_time=data.get('preparation_time', 'Just prepared'),
        pickup_location=pickup_location,
        latitude=float(latitude),
        longitude=float(longitude),
        pickup_start=data.get('pickup_start', 'Immediate'),
        pickup_deadline=data.get('pickup_deadline', 'Before Expiry'),
        expiry_time=expiry_time,
        image=data.get('image', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80'),
        contact_phone=data.get('contact_phone', user.phone),
        condition_notes=data.get('condition_notes', 'Freshly packed, maintained under safe thermal conditions.'),
        status='Available'
    )

    db.session.add(donation)
    db.session.flush()

    # Log history
    history = DonationHistory(
        donation_id=donation.id,
        status='Available',
        changed_by_user_id=user.id,
        changed_by_name=user.name,
        notes='Food donation created and published to nearby verified NGOs.'
    )
    db.session.add(history)

    # Notify all verified NGOs in system
    verified_ngos = NGO.query.filter_by(verification_status='verified').all()
    for ngo in verified_ngos:
        notif = Notification(
            user_id=ngo.user_id,
            title='New Food Donation Available',
            message=f'New donation available near you: {food_name} ({quantity} {unit}) from {user.name}.',
            type='info'
        )
        db.session.add(notif)

    db.session.commit()

    return jsonify({
        'message': 'Donation created successfully',
        'donation': donation.to_dict()
    }), 201


@donations_bp.route('/<int:donation_id>', methods=['PUT'])
@jwt_required()
def update_donation(donation_id):
    user_id = get_jwt_identity()
    donation = Donation.query.get(donation_id)

    if not donation:
        return jsonify({'error': 'Donation not found'}), 404

    if donation.donor_id != int(user_id):
        return jsonify({'error': 'Unauthorized to modify this donation'}), 403

    if donation.status != 'Available':
        return jsonify({'error': f'Cannot edit donation with status "{donation.status}"'}), 400

    data = request.get_json() or {}

    if 'food_name' in data:
        donation.food_name = data['food_name']
    if 'description' in data:
        donation.description = data['description']
    if 'quantity' in data:
        donation.quantity = int(data['quantity'])
    if 'unit' in data:
        donation.unit = data['unit']
    if 'food_type' in data:
        donation.food_type = data['food_type']
    if 'pickup_location' in data:
        donation.pickup_location = data['pickup_location']

    db.session.commit()
    return jsonify({'message': 'Donation updated successfully', 'donation': donation.to_dict()}), 200


@donations_bp.route('/<int:donation_id>/cancel', methods=['POST'])
@jwt_required()
def cancel_donation(donation_id):
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))
    donation = Donation.query.get(donation_id)

    if not donation:
        return jsonify({'error': 'Donation not found'}), 404

    if donation.donor_id != int(user_id) and user.role != 'admin':
        return jsonify({'error': 'Unauthorized to cancel this donation'}), 403

    if donation.status in ['Delivered', 'Cancelled']:
        return jsonify({'error': f'Donation cannot be cancelled as it is already {donation.status}'}), 400

    donation.status = 'Cancelled'
    history = DonationHistory(
        donation_id=donation.id,
        status='Cancelled',
        changed_by_user_id=user.id,
        changed_by_name=user.name,
        notes='Donation cancelled by donor.'
    )
    db.session.add(history)

    # Notify claimed NGO if applicable
    if donation.claimed_by_ngo:
        notif = Notification(
            user_id=donation.claimed_by_ngo.user_id,
            title='Donation Cancelled',
            message=f'The donation "{donation.food_name}" has been cancelled by the donor.',
            type='warning'
        )
        db.session.add(notif)

    db.session.commit()
    return jsonify({'message': 'Donation cancelled successfully', 'donation': donation.to_dict()}), 200


@donations_bp.route('/<int:donation_id>/claim', methods=['POST'])
@jwt_required()
def claim_donation(donation_id):
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))

    if not user or user.role != 'ngo':
        return jsonify({'error': 'Only registered NGOs can claim donations'}), 403

    if not user.ngo_profile:
        return jsonify({'error': 'NGO profile missing'}), 400

    if user.ngo_profile.verification_status != 'verified':
        return jsonify({'error': 'Your NGO profile is not verified yet. Only admin-verified NGOs can claim food donations.'}), 403

    check_and_update_expired_donations()
    donation = Donation.query.get(donation_id)

    if not donation:
        return jsonify({'error': 'Donation not found'}), 404

    if donation.status == 'Expired' or datetime.utcnow() > donation.expiry_time:
        donation.status = 'Expired'
        db.session.commit()
        return jsonify({'error': 'This food donation has expired and can no longer be claimed.'}), 400

    if donation.status != 'Available':
        return jsonify({'error': f'Donation is no longer available (Current Status: {donation.status})'}), 400

    # Claim donation atomically
    donation.status = 'Claimed'
    donation.claimed_by_ngo_id = user.ngo_profile.id

    history = DonationHistory(
        donation_id=donation.id,
        status='Claimed',
        changed_by_user_id=user.id,
        changed_by_name=user.ngo_profile.organization_name,
        notes=f'Donation claimed by NGO {user.ngo_profile.organization_name}.'
    )
    db.session.add(history)

    # Create associated PickupTask
    task = PickupTask(
        donation_id=donation.id,
        ngo_id=user.ngo_profile.id,
        pickup_status='Available Task',
        delivery_status='Pending'
    )
    db.session.add(task)

    # Notify donor
    donor_notif = Notification(
        user_id=donation.donor_id,
        title='Donation Claimed!',
        message=f'Your donation "{donation.food_name}" has been claimed by {user.ngo_profile.organization_name}.',
        type='success'
    )
    db.session.add(donor_notif)

    # Notify volunteers in radius
    volunteers = Volunteer.query.filter_by(availability='available').all()
    for vol in volunteers:
        notif = Notification(
            user_id=vol.user_id,
            title='New Pickup Task Available',
            message=f'A new pickup task for {donation.food_name} is available in your area.',
            type='info'
        )
        db.session.add(notif)

    db.session.commit()

    return jsonify({
        'message': 'Donation claimed successfully!',
        'donation': donation.to_dict(),
        'pickup_task': task.to_dict()
    }), 200
