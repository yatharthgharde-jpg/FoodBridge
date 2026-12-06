import os
from datetime import datetime, timedelta
from app import create_app
from app.models import db, User, NGO, Volunteer, Donation, PickupTask, Notification, DonationHistory

app = create_app()

def seed_database():
    with app.app_context():
        db.drop_all()
        db.create_all()

        print("Seeding FoodBridge Pune Demo Data...")

        # 1. ADMIN USER
        admin_user = User(
            name="Platform Admin",
            email="admin@foodbridge.com",
            phone="+91 9876543210",
            role="admin",
            address="FoodBridge HQ, FC Road, Pune",
            latitude=18.5204,
            longitude=73.8567,
            is_verified=True
        )
        admin_user.set_password("password123")
        db.session.add(admin_user)

        # 2. MAIN DEMO DONOR
        donor_user = User(
            name="Restaurant ABC",
            email="donor@foodbridge.com",
            phone="+91 9822011223",
            role="donor",
            address="JM Road, Shivajinagar, Pune",
            latitude=18.5304,
            longitude=73.8467,
            is_verified=True
        )
        donor_user.set_password("password123")
        db.session.add(donor_user)

        # ADDITIONAL DONORS
        donor2 = User(
            name="Green Leaf Hotel",
            email="greenleaf@hotel.com",
            phone="+91 9822099887",
            role="donor",
            address="Koregaon Park, Pune",
            latitude=18.5362,
            longitude=73.8940,
            is_verified=True
        )
        donor2.set_password("password123")
        db.session.add(donor2)

        donor3 = User(
            name="City Catering",
            email="citycatering@pune.com",
            phone="+91 9822044332",
            role="donor",
            address="Kothrud, Pune",
            latitude=18.5074,
            longitude=73.8077,
            is_verified=True
        )
        donor3.set_password("password123")
        db.session.add(donor3)

        donor4 = User(
            name="Fresh Bites Cafe",
            email="freshbites@cafe.com",
            phone="+91 9822055667",
            role="donor",
            address="Viman Nagar, Pune",
            latitude=18.5679,
            longitude=73.9143,
            is_verified=True
        )
        donor4.set_password("password123")
        db.session.add(donor4)

        # 3. MAIN DEMO NGO
        ngo_user = User(
            name="Helping Hands NGO",
            email="ngo@foodbridge.com",
            phone="+91 9890123456",
            role="ngo",
            address="Camp, Pune",
            latitude=18.5132,
            longitude=73.8789,
            is_verified=True
        )
        ngo_user.set_password("password123")
        db.session.add(ngo_user)
        db.session.flush()

        ngo_profile1 = NGO(
            user_id=ngo_user.id,
            organization_name="Helping Hands NGO",
            registration_number="NGO-PUNE-2023-8890",
            beneficiaries=450,
            service_area="Central Pune & Camp",
            verification_document="helping_hands_cert.pdf",
            verification_status="verified",
            contact_person="Ramesh Gupta"
        )
        db.session.add(ngo_profile1)

        # ADDITIONAL NGOs
        ngo2_user = User(
            name="Food For All Foundation",
            email="foodforall@ngo.org",
            phone="+91 9890234567",
            role="ngo",
            address="Swargate, Pune",
            latitude=18.5018,
            longitude=73.8636,
            is_verified=True
        )
        ngo2_user.set_password("password123")
        db.session.add(ngo2_user)
        db.session.flush()

        ngo_profile2 = NGO(
            user_id=ngo2_user.id,
            organization_name="Food For All Foundation",
            registration_number="NGO-PUNE-2024-1122",
            beneficiaries=300,
            service_area="Swargate & Katraj",
            verification_document="food_for_all_cert.pdf",
            verification_status="verified",
            contact_person="Priya Sharma"
        )
        db.session.add(ngo_profile2)

        ngo3_user = User(
            name="Hope Shelter",
            email="hopeshelter@ngo.org",
            phone="+91 9890345678",
            role="ngo",
            address="Hadapsar, Pune",
            latitude=18.5089,
            longitude=73.9260,
            is_verified=False
        )
        ngo3_user.set_password("password123")
        db.session.add(ngo3_user)
        db.session.flush()

        ngo_profile3 = NGO(
            user_id=ngo3_user.id,
            organization_name="Hope Shelter",
            registration_number="NGO-PUNE-2026-9900",
            beneficiaries=150,
            service_area="Hadapsar East",
            verification_document="hope_shelter_doc.pdf",
            verification_status="pending",
            contact_person="Anil Kumar"
        )
        db.session.add(ngo_profile3)

        # 4. MAIN DEMO VOLUNTEER
        vol_user = User(
            name="Alex Volunteer",
            email="volunteer@foodbridge.com",
            phone="+91 9765432109",
            role="volunteer",
            address="Deccan Gymkhana, Pune",
            latitude=18.5167,
            longitude=73.8417,
            is_verified=True
        )
        vol_user.set_password("password123")
        db.session.add(vol_user)
        db.session.flush()

        vol_profile1 = Volunteer(
            user_id=vol_user.id,
            availability="available",
            service_radius=12.0,
            vehicle_type="Two Wheeler"
        )
        db.session.add(vol_profile1)

        # ADDITIONAL VOLUNTEERS
        vol2_user = User(
            name="Sam Rider",
            email="sam.rider@gmail.com",
            phone="+91 9765112233",
            role="volunteer",
            address="Koregaon Park, Pune",
            latitude=18.5362,
            longitude=73.8940,
            is_verified=True
        )
        vol2_user.set_password("password123")
        db.session.add(vol2_user)
        db.session.flush()

        vol_profile2 = Volunteer(
            user_id=vol2_user.id,
            availability="available",
            service_radius=15.0,
            vehicle_type="Van"
        )
        db.session.add(vol_profile2)

        db.session.commit()

        # 5. DEMO DONATIONS
        now = datetime.utcnow()

        # Donation 1: Available Urgent (1.5 hours remaining) from Restaurant ABC
        d1 = Donation(
            donor_id=donor_user.id,
            food_name="300 Veg Food Packets",
            description="Freshly cooked surplus dinner packets containing Paneer Gravy, Roti, Rice, and Sweet.",
            quantity=300,
            unit="food packets",
            food_type="Veg",
            preparation_time="Today at 8:30 PM",
            pickup_location="Restaurant ABC, JM Road, Shivajinagar, Pune",
            latitude=18.5304,
            longitude=73.8467,
            pickup_start="10:00 PM",
            pickup_deadline="11:30 PM",
            expiry_time=now + timedelta(hours=1, minutes=30),
            image="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
            contact_phone="+91 9822011223",
            condition_notes="Hygienically packaged in thermal boxes. Maintain safe temperature.",
            status="Available"
        )
        db.session.add(d1)

        # Donation 2: Claimed & Assigned from Green Leaf Hotel
        d2 = Donation(
            donor_id=donor2.id,
            food_name="50 Biryani Packets",
            description="Surplus Chicken Biryani meal boxes prepared for an evening banquet function.",
            quantity=50,
            unit="packets",
            food_type="Non-Veg",
            preparation_time="Today at 7:00 PM",
            pickup_location="Green Leaf Hotel, Koregaon Park, Pune",
            latitude=18.5362,
            longitude=73.8940,
            pickup_start="9:30 PM",
            pickup_deadline="11:00 PM",
            expiry_time=now + timedelta(hours=2, minutes=45),
            image="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
            contact_phone="+91 9822099887",
            condition_notes="Individual foil packaging. Includes raita and gravy containers.",
            status="Pickup Assigned",
            claimed_by_ngo_id=ngo_profile1.id
        )
        db.session.add(d2)

        # Donation 3: Delivered from City Catering
        d3 = Donation(
            donor_id=donor3.id,
            food_name="100 Sandwiches & Juice",
            description="Vegetable cheese grilled sandwiches and packaged fresh orange juice boxes.",
            quantity=100,
            unit="boxes",
            food_type="Veg",
            preparation_time="Today at 4:00 PM",
            pickup_location="City Catering, Kothrud, Pune",
            latitude=18.5074,
            longitude=73.8077,
            pickup_start="6:00 PM",
            pickup_deadline="8:00 PM",
            expiry_time=now - timedelta(hours=2),
            image="https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
            contact_phone="+91 9822044332",
            condition_notes="Sealed snack boxes.",
            status="Delivered",
            claimed_by_ngo_id=ngo_profile2.id
        )
        db.session.add(d3)

        # Donation 4: Available Safe (5 hours remaining) from Fresh Bites Cafe
        d4 = Donation(
            donor_id=donor4.id,
            food_name="20 kg Cooked Rice & Dal",
            description="Freshly prepared Jeera Rice and Dal Tadka in large stainless steel containers.",
            quantity=20,
            unit="kg",
            food_type="Veg",
            preparation_time="Today at 6:00 PM",
            pickup_location="Fresh Bites Cafe, Viman Nagar, Pune",
            latitude=18.5679,
            longitude=73.9143,
            pickup_start="9:00 PM",
            pickup_deadline="1:00 AM",
            expiry_time=now + timedelta(hours=5),
            image="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
            contact_phone="+91 9822055667",
            condition_notes="Donor containers will be provided or can be transferred to NGO vessel.",
            status="Available"
        )
        db.session.add(d4)

        # Donation 5: Expired from Restaurant ABC
        d5 = Donation(
            donor_id=donor_user.id,
            food_name="150 Meal Boxes",
            description="Lunch meal boxes from afternoon event.",
            quantity=150,
            unit="boxes",
            food_type="Veg",
            preparation_time="Yesterday at 1:00 PM",
            pickup_location="Restaurant ABC, JM Road, Shivajinagar, Pune",
            latitude=18.5304,
            longitude=73.8467,
            pickup_start="4:00 PM",
            pickup_deadline="6:00 PM",
            expiry_time=now - timedelta(hours=6),
            image="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80",
            contact_phone="+91 9822011223",
            condition_notes="Prepared yesterday afternoon.",
            status="Expired"
        )
        db.session.add(d5)

        db.session.commit()

        # 6. HISTORIES & PICKUP TASKS
        h1 = DonationHistory(
            donation_id=d1.id,
            status="Available",
            changed_by_user_id=donor_user.id,
            changed_by_name="Restaurant ABC",
            notes="Food donation created and published to platform."
        )
        db.session.add(h1)

        h2_1 = DonationHistory(
            donation_id=d2.id,
            status="Available",
            changed_by_user_id=donor2.id,
            changed_by_name="Green Leaf Hotel",
            notes="Donation published."
        )
        h2_2 = DonationHistory(
            donation_id=d2.id,
            status="Claimed",
            changed_by_user_id=ngo_user.id,
            changed_by_name="Helping Hands NGO",
            notes="Claimed by Helping Hands NGO."
        )
        h2_3 = DonationHistory(
            donation_id=d2.id,
            status="Pickup Assigned",
            changed_by_user_id=vol_user.id,
            changed_by_name="Alex Volunteer",
            notes="Alex Volunteer accepted task."
        )
        db.session.add_all([h2_1, h2_2, h2_3])

        # Pickup Task for d2
        task_d2 = PickupTask(
            donation_id=d2.id,
            volunteer_id=vol_profile1.id,
            ngo_id=ngo_profile1.id,
            pickup_status="Accepted",
            delivery_status="Pending",
            notes="Accepted pickup task for 50 Biryani Packets."
        )
        db.session.add(task_d2)

        # 7. NOTIFICATIONS
        n1 = Notification(
            user_id=ngo_user.id,
            title="New Food Donation Available",
            message="New donation available near you: 300 Veg Food Packets from Restaurant ABC.",
            type="info"
        )
        n2 = Notification(
            user_id=donor_user.id,
            title="Welcome to FoodBridge",
            message="Your account is active. Start listing surplus food to feed local communities!",
            type="success"
        )
        n3 = Notification(
            user_id=vol_user.id,
            title="Pickup Task Accepted",
            message="You accepted the pickup task for 50 Biryani Packets from Green Leaf Hotel.",
            type="success"
        )
        db.session.add_all([n1, n2, n3])

        db.session.commit()
        print("Database successfully seeded with Pune demo data!")

if __name__ == '__main__':
    seed_database()
