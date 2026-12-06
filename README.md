# 🍱 FoodBridge – Food Redistribution Platform

## 📌 About the Project

FoodBridge is a web-based food redistribution platform that connects food donors, NGOs, and volunteers to reduce food waste and help people in need.

The platform helps coordinate food donations, NGO requirements, and volunteer pickup tasks through a centralized system.

## 🎯 Problem Statement

A large amount of food gets wasted while many people struggle to access food. FoodBridge aims to reduce this gap by providing a digital platform for efficient food donation and redistribution.

## ✨ Key Features

- **User Authentication:** Secure login and registration using JWT authentication.
- **Food Donations:** Manage food donation records.
- **NGO Management:** Connect NGOs with available food donations.
- **Volunteer Management:** Manage volunteers involved in food collection and delivery.
- **Pickup Tasks:** Assign and track food pickup tasks.
- **Notifications:** Notify relevant users about platform activities.
- **Dashboard & Analytics:** Display information and statistics using charts.
- **Map Integration:** Display location-related information using Leaflet and OpenStreetMap.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- Recharts
- Leaflet / OpenStreetMap

### Backend
- Python
- Flask
- Flask-SQLAlchemy
- SQLAlchemy 2.x
- JWT Authentication

### Database
- SQLite

## 📂 Project Structure

```text
FoodBridge/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models.py
│   │   └── ...
│   ├── uploads/
│   ├── requirements.txt
│   ├── run.py
│   └── config.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yatharthgharde-jpg/FoodBridge.git
cd FoodBridge
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate virtual environment:

**Mac/Linux**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the backend:

```bash
python run.py
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🗄️ Database

FoodBridge uses SQLite with SQLAlchemy ORM for database management.

The database manages relationships between users, donors, donations, NGOs, volunteers, pickup tasks, and notifications.

## 🚀 Future Enhancements

- Real-time donation tracking.
- Improved food donation coordination.
- More detailed analytics and reporting.
- Enhanced notification system.

## 👨‍💻 Developer

**Yatharth Gharde**

GitHub: [yatharthgharde-jpg](https://github.com/yatharthgharde-jpg)

Project: [FoodBridge](https://github.com/yatharthgharde-jpg/FoodBridge)

---

*FoodBridge – Reducing Food Waste, Feeding Hope.*
