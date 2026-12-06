from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from app.models import db, User, Volunteer, PickupTask, Donation, DonationHistory, Notification

tasks_bp = Blueprint('tasks', __name__, url_prefix='/api/tasks')

@tasks_bp.route('', methods=['GET'])
def get_tasks():
    volunteer_id = request.args.get('volunteer_id')
    ngo_id = request.args.get('ngo_id')
    status = request.args.get('status')

    query = PickupTask.query

    if volunteer_id:
        query = query.filter(PickupTask.volunteer_id == int(volunteer_id))
    if ngo_id:
        query = query.filter(PickupTask.ngo_id == int(ngo_id))
    if status:
        query = query.filter(PickupTask.pickup_status == status)

    tasks = query.order_by(PickupTask.assigned_at.desc()).all()
    return jsonify([t.to_dict() for t in tasks]), 200


@tasks_bp.route('/<int:task_id>', methods=['GET'])
def get_task_detail(task_id):
    task = PickupTask.query.get(task_id)
    if not task:
        return jsonify({'error': 'Task not found'}), 404
    return jsonify(task.to_dict()), 200


@tasks_bp.route('/<int:task_id>/accept', methods=['POST'])
@jwt_required()
def accept_task(task_id):
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))

    if not user or user.role != 'volunteer' or not user.volunteer_profile:
        return jsonify({'error': 'Only registered volunteers can accept pickup tasks'}), 403

    task = PickupTask.query.get(task_id)
    if not task:
        return jsonify({'error': 'Pickup task not found'}), 404

    if task.volunteer_id is not None and task.volunteer_id != user.volunteer_profile.id:
        return jsonify({'error': 'Task is already assigned to another volunteer'}), 400

    task.volunteer_id = user.volunteer_profile.id
    task.pickup_status = 'Accepted'
    task.delivery_status = 'Pending'

    # Update donation status
    donation = task.donation
    if donation:
        donation.status = 'Pickup Assigned'
        history = DonationHistory(
            donation_id=donation.id,
            status='Pickup Assigned',
            changed_by_user_id=user.id,
            changed_by_name=user.name,
            notes=f'Volunteer {user.name} accepted pickup task.'
        )
        db.session.add(history)

        # Notify donor and NGO
        notif_donor = Notification(
            user_id=donation.donor_id,
            title='Volunteer Assigned',
            message=f'Volunteer {user.name} ({user.phone}) accepted task to pick up {donation.food_name}.',
            type='info'
        )
        db.session.add(notif_donor)

        if donation.claimed_ngo:
            notif_ngo = Notification(
                user_id=donation.claimed_ngo.user_id,
                title='Volunteer Assigned',
                message=f'Volunteer {user.name} accepted task for donation {donation.food_name}.',
                type='info'
            )
            db.session.add(notif_ngo)

    db.session.commit()

    return jsonify({
        'message': 'Pickup task accepted successfully!',
        'task': task.to_dict()
    }), 200


@tasks_bp.route('/<int:task_id>/status', methods=['PUT'])
@jwt_required()
def update_task_status(task_id):
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id))
    task = PickupTask.query.get(task_id)

    if not task:
        return jsonify({'error': 'Pickup task not found'}), 404

    data = request.get_json() or {}
    new_status = data.get('status')  # Going for Pickup, Food Picked Up, Going for Delivery, Delivered
    notes = data.get('notes', '')

    valid_statuses = ['Accepted', 'Going for Pickup', 'Food Picked Up', 'Going for Delivery', 'Delivered']
    if new_status not in valid_statuses:
        return jsonify({'error': f'Invalid task status "{new_status}"'}), 400

    task.pickup_status = new_status
    donation = task.donation

    now = datetime.utcnow()

    if new_status == 'Food Picked Up':
        task.picked_up_at = now
        task.delivery_status = 'Picked Up'
        if donation:
            donation.status = 'Picked Up'
            db.session.add(DonationHistory(
                donation_id=donation.id,
                status='Picked Up',
                changed_by_user_id=user.id,
                changed_by_name=user.name,
                notes=f'Volunteer {user.name} picked up food from donor location.'
            ))
            # Notifications
            db.session.add(Notification(
                user_id=donation.donor_id,
                title='Food Picked Up',
                message=f'Volunteer {user.name} has picked up "{donation.food_name}".',
                type='success'
            ))
            if donation.claimed_ngo:
                db.session.add(Notification(
                    user_id=donation.claimed_ngo.user_id,
                    title='Food In Transit',
                    message=f'Volunteer {user.name} has picked up "{donation.food_name}" and is en route to delivery.',
                    type='info'
                ))

    elif new_status == 'Going for Delivery':
        task.delivery_status = 'In Transit'

    elif new_status == 'Delivered':
        task.delivered_at = now
        task.delivery_status = 'Delivered'
        if donation:
            donation.status = 'Delivered'
            db.session.add(DonationHistory(
                donation_id=donation.id,
                status='Delivered',
                changed_by_user_id=user.id,
                changed_by_name=user.name,
                notes=f'Volunteer {user.name} successfully delivered food to NGO/beneficiaries.'
            ))
            # Notifications
            db.session.add(Notification(
                user_id=donation.donor_id,
                title='Donation Complete!',
                message=f'Your donation "{donation.food_name}" was successfully delivered! Thank you for reducing food waste.',
                type='success'
            ))
            if donation.claimed_ngo:
                db.session.add(Notification(
                    user_id=donation.claimed_ngo.user_id,
                    title='Food Delivered!',
                    message=f'Donation "{donation.food_name}" has been delivered by Volunteer {user.name}.',
                    type='success'
                ))

    if notes:
        task.notes = notes

    db.session.commit()

    return jsonify({
        'message': f'Task status updated to "{new_status}"',
        'task': task.to_dict()
    }), 200
