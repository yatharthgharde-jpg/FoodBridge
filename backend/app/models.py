from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(256), nullable=False)
    phone = db.Column(db.String(20), nullable=True)
    role = db.Column(db.String(20), nullable=False)  # donor, ngo, volunteer, admin
    address = db.Column(db.String(255), nullable=True)
    latitude = db.Column(db.Float, nullable=True)
    longitude = db.Column(db.Float, nullable=True)
    is_verified = db.Column(db.Boolean, default=False)
    is_suspended = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    ngo_profile = db.relationship('NGO', backref='user', uselist=False, cascade='all, delete-orphan')
    volunteer_profile = db.relationship('Volunteer', backref='user', uselist=False, cascade='all, delete-orphan')
    donations = db.relationship('Donation', backref='donor', lazy='dynamic', foreign_keys='Donation.donor_id')
    notifications = db.relationship('Notification', backref='user', lazy='dynamic', cascade='all, delete-orphan')

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        data = {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'role': self.role,
            'address': self.address,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'is_verified': self.is_verified,
            'is_suspended': self.is_suspended,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
        if self.role == 'ngo' and self.ngo_profile:
            data['ngo'] = self.ngo_profile.to_dict()
        elif self.role == 'volunteer' and self.volunteer_profile:
            data['volunteer'] = self.volunteer_profile.to_dict()
        return data


class NGO(db.Model):
    __tablename__ = 'ngos'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, unique=True)
    organization_name = db.Column(db.String(150), nullable=False)
    registration_number = db.Column(db.String(100), nullable=False)
    beneficiaries = db.Column(db.Integer, default=0)
    service_area = db.Column(db.String(150), nullable=True)
    verification_document = db.Column(db.String(255), nullable=True)
    verification_status = db.Column(db.String(20), default='pending')  # pending, verified, rejected
    contact_person = db.Column(db.String(120), nullable=True)

    claimed_donations = db.relationship('Donation', backref='claimed_ngo', lazy='dynamic', foreign_keys='Donation.claimed_by_ngo_id')

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'organization_name': self.organization_name,
            'registration_number': self.registration_number,
            'beneficiaries': self.beneficiaries,
            'service_area': self.service_area,
            'verification_document': self.verification_document,
            'verification_status': self.verification_status,
            'contact_person': self.contact_person
        }


class Volunteer(db.Model):
    __tablename__ = 'volunteers'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, unique=True)
    availability = db.Column(db.String(20), default='available')  # available, busy, offline
    service_radius = db.Column(db.Float, default=10.0)  # in km
    vehicle_type = db.Column(db.String(50), default='Two Wheeler')  # Bike, Car, Van, Two Wheeler, Three Wheeler, Walking

    tasks = db.relationship('PickupTask', backref='volunteer', lazy='dynamic')

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'availability': self.availability,
            'service_radius': self.service_radius,
            'vehicle_type': self.vehicle_type
        }


class Donation(db.Model):
    __tablename__ = 'donations'

    id = db.Column(db.Integer, primary_key=True)
    donor_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    food_name = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text, nullable=True)
    quantity = db.Column(db.Integer, nullable=False)
    unit = db.Column(db.String(50), default='packets')  # packets, kg, boxes, servings
    food_type = db.Column(db.String(20), default='Veg')  # Veg, Non-Veg
    preparation_time = db.Column(db.String(100), nullable=True)
    pickup_location = db.Column(db.String(255), nullable=False)
    latitude = db.Column(db.Float, nullable=True)
    longitude = db.Column(db.Float, nullable=True)
    pickup_start = db.Column(db.String(100), nullable=True)
    pickup_deadline = db.Column(db.String(100), nullable=True)
    expiry_time = db.Column(db.DateTime, nullable=False)
    image = db.Column(db.String(255), nullable=True)
    contact_phone = db.Column(db.String(20), nullable=True)
    condition_notes = db.Column(db.Text, nullable=True)
    status = db.Column(db.String(30), default='Available')  # Available, Claimed, Pickup Assigned, Picked Up, Delivered, Expired, Cancelled
    claimed_by_ngo_id = db.Column(db.Integer, db.ForeignKey('ngos.id'), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    history = db.relationship('DonationHistory', backref='donation', lazy='dynamic', cascade='all, delete-orphan')
    pickup_task = db.relationship('PickupTask', backref='donation', uselist=False, cascade='all, delete-orphan')

    def to_dict(self):
        now = datetime.utcnow()
        is_expired = self.status == 'Available' and self.expiry_time < now
        current_status = 'Expired' if is_expired else self.status
        
        # Calculate time remaining
        remaining_minutes = 0
        if self.expiry_time:
            diff = self.expiry_time - now
            remaining_minutes = max(0, int(diff.total_seconds() / 60))
            
        # Time urgency status
        if current_status == 'Expired' or remaining_minutes <= 0:
            urgency = 'expired'
        elif remaining_minutes <= 30:
            urgency = 'critical'
        elif remaining_minutes <= 120:
            urgency = 'urgent'
        else:
            urgency = 'safe'

        return {
            'id': self.id,
            'donor_id': self.donor_id,
            'donor_name': self.donor.name if self.donor else 'Unknown Donor',
            'donor_phone': self.contact_phone or (self.donor.phone if self.donor else ''),
            'food_name': self.food_name,
            'description': self.description,
            'quantity': self.quantity,
            'unit': self.unit,
            'food_type': self.food_type,
            'preparation_time': self.preparation_time,
            'pickup_location': self.pickup_location,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'pickup_start': self.pickup_start,
            'pickup_deadline': self.pickup_deadline,
            'expiry_time': self.expiry_time.isoformat() if self.expiry_time else None,
            'image': self.image,
            'condition_notes': self.condition_notes,
            'status': current_status,
            'urgency': urgency,
            'remaining_minutes': remaining_minutes,
            'claimed_by_ngo_id': self.claimed_by_ngo_id,
            'claimed_by_ngo_name': self.claimed_ngo.organization_name if self.claimed_ngo else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class PickupTask(db.Model):
    __tablename__ = 'pickup_tasks'

    id = db.Column(db.Integer, primary_key=True)
    donation_id = db.Column(db.Integer, db.ForeignKey('donations.id'), nullable=False, unique=True)
    volunteer_id = db.Column(db.Integer, db.ForeignKey('volunteers.id'), nullable=True)
    ngo_id = db.Column(db.Integer, db.ForeignKey('ngos.id'), nullable=False)
    pickup_status = db.Column(db.String(40), default='Available Task')  # Available Task, Accepted, Going for Pickup, Food Picked Up, Going for Delivery, Delivered
    delivery_status = db.Column(db.String(40), default='Pending')  # Pending, Picked Up, In Transit, Delivered
    assigned_at = db.Column(db.DateTime, default=datetime.utcnow)
    picked_up_at = db.Column(db.DateTime, nullable=True)
    delivered_at = db.Column(db.DateTime, nullable=True)
    notes = db.Column(db.Text, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'donation_id': self.donation_id,
            'donation': self.donation.to_dict() if self.donation else None,
            'volunteer_id': self.volunteer_id,
            'volunteer_name': self.volunteer.user.name if (self.volunteer and self.volunteer.user) else None,
            'volunteer_phone': self.volunteer.user.phone if (self.volunteer and self.volunteer.user) else None,
            'ngo_id': self.ngo_id,
            'ngo_name': self.donation.claimed_ngo.organization_name if (self.donation and self.donation.claimed_ngo) else None,
            'pickup_status': self.pickup_status,
            'delivery_status': self.delivery_status,
            'assigned_at': self.assigned_at.isoformat() if self.assigned_at else None,
            'picked_up_at': self.picked_up_at.isoformat() if self.picked_up_at else None,
            'delivered_at': self.delivered_at.isoformat() if self.delivered_at else None,
            'notes': self.notes
        }


class Notification(db.Model):
    __tablename__ = 'notifications'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(150), nullable=False)
    message = db.Column(db.Text, nullable=False)
    type = db.Column(db.String(50), default='info')  # info, success, warning, alert
    is_read = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'message': self.message,
            'type': self.type,
            'is_read': self.is_read,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class DonationHistory(db.Model):
    __tablename__ = 'donation_histories'

    id = db.Column(db.Integer, primary_key=True)
    donation_id = db.Column(db.Integer, db.ForeignKey('donations.id'), nullable=False)
    status = db.Column(db.String(40), nullable=False)
    changed_by_user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    changed_by_name = db.Column(db.String(120), nullable=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    notes = db.Column(db.Text, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'donation_id': self.donation_id,
            'status': self.status,
            'changed_by_user_id': self.changed_by_user_id,
            'changed_by_name': self.changed_by_name,
            'timestamp': self.timestamp.isoformat() if self.timestamp else None,
            'notes': self.notes
        }
