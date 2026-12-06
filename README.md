# 🍱 FoodBridge – Food Redistribution Platform

FoodBridge is a full-stack surplus food redistribution platform connecting **Food Donors, NGOs, Volunteers, and Platform Admins** to reduce food waste and coordinate timely food pickups and deliveries.

## ✨ Features

### 1. Role-Based Workflows

**Donors**
- Post surplus food donations with food type (Veg / Non-Veg), quantity, unit, pickup location and expiry time.
- Automatic expiry and urgency tracking (Safe, Urgent, Critical, Expired).
- View, edit, cancel and track donation status history.
- Track donation progress from Available to Delivered.

**NGOs**
- Browse nearby available donations with interactive map support.
- Claim donations and track active deliveries.
- Manage organization profiles and verification details.

**Volunteers**
- Update availability (Available, Busy, Offline).
- Manage vehicle type and service radius.
- Browse and accept pickup tasks.
- Update delivery progress.

**Admins**
- View platform analytics and reports.
- Verify or reject NGO registrations.
- Manage users and suspend accounts.
- Monitor all donations.

### 2. Platform Capabilities

- JWT-based authentication and role-based route protection.
- Geolocation and interactive maps using Leaflet.
- Charts and reporting dashboards using Recharts.
- In-app notifications for donation claims, task assignments and status updates.

## 🛠️ Tech Stack

**Frontend**
- React 18.2.0
- Vite 5.1.6
- React Router 6.22.3
- Tailwind CSS 3.4.1
- Axios
- Leaflet / React-Leaflet
- Recharts
- Lucide React

**Backend**
- Python
- Flask 3.0.2
- Flask-SQLAlchemy 3.1.1
- Flask-JWT-Extended 4.6.0
- Flask-CORS 4.0.0

**Database:** SQLite

## 📂 Project Structure

```text
foodbridge_Wt/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── admin.py
│   │   │   ├── auth.py
│   │   │   ├── donations.py
│   │   │   ├── ngos.py
│   │   │   ├── notifications.py
│   │   │   ├── tasks.py
│   │   │   └── volunteers.py
│   │   ├── utils/
│   │   │   ├── expiry.py
│   │   │   └── geo.py
│   │   ├── __init__.py
│   │   └── models.py
│   ├── config.py
│   ├── requirements.txt
│   ├── run.py
│   └── seed.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Getting Started

### Prerequisites
- Python 3
- Node.js and npm

### 1. Clone the Repository

```bash
git clone https://github.com/yatharthgharde-jpg/FoodBridge.git
cd FoodBridge
```

### 2. Backend Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 3. Seed Demo Data (Optional)

```bash
python seed.py
```

**Note:** The seed script drops and recreates database tables. Use it only when you are okay with resetting the existing demo database.

### 4. Start Backend Server

```bash
python run.py
```

Backend URL: `http://127.0.0.1:5001`

### 5. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:3000`

The frontend proxies `/api` requests to the Flask backend at `http://127.0.0.1:5001`.

## 👤 Demo Accounts

After running `python seed.py`, the following demo accounts are available:

| Role | Email | Password |
|---|---|---|
| Admin | admin@foodbridge.com | password123 |
| Donor | donor@foodbridge.com | password123 |
| NGO | ngo@foodbridge.com | password123 |
| Volunteer | volunteer@foodbridge.com | password123 |

*These credentials are intended only for the seeded demo environment. Never use them for real accounts.*

## 🔗 API Overview

| API Endpoint | Purpose |
|---|---|
| `/api/health` | Backend health check |
| `/api/auth` | Registration, login and profile management |
| `/api/donations` | Create, list, update, cancel and claim donations |
| `/api/ngos` | NGO profiles |
| `/api/volunteers` | Volunteer listing and availability |
| `/api/tasks` | Pickup task management |
| `/api/notifications` | Fetch and mark notifications as read |
| `/api/admin` | Analytics, reports, NGO verification and user management |

## 🚀 Future Enhancements

- Real-time donation tracking.
- Improved food donation coordination.
- Advanced analytics and reporting.
- Enhanced notification system.

## 👨‍💻 Developer

**Yatharth Gharde**

GitHub: [yatharthgharde-jpg](https://github.com/yatharthgharde-jpg)

Project Repository: [FoodBridge](https://github.com/yatharthgharde-jpg/FoodBridge)

---

**FoodBridge – Reducing Food Waste, Feeding Hope.**
