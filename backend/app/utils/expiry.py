from datetime import datetime
from app.models import db, Donation, DonationHistory

def check_and_update_expired_donations():
    """
    Checks all Available donations and marks them as Expired if current time > expiry_time.
    Creates a DonationHistory entry and returns count of expired donations updated.
    """
    now = datetime.utcnow()
    expired_donations = Donation.query.filter(
        Donation.status == 'Available',
        Donation.expiry_time < now
    ).all()

    count = 0
    for donation in expired_donations:
        donation.status = 'Expired'
        history = DonationHistory(
            donation_id=donation.id,
            status='Expired',
            changed_by_user_id=None,
            changed_by_name='System (Auto-Expiry)',
            notes='Donation automatically marked as expired as pickup deadline passed.'
        )
        db.session.add(history)
        count += 1

    if count > 0:
        db.session.commit()

    return count
