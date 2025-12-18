# Equipment Tracker

A full-stack **Equipment Tracker** web application built with **React** for the frontend and **Node.js + Express** for the backend. The application allows users to **view, add, edit, and delete equipment**, all served from a single server for simplicity. Data is currently stored in a JSON file, but can be easily migrated to a database.

---

## Features

- View a list of equipment in a table
- Add new equipment with:
  - Name (text)
  - Type (dropdown: Machine, Vessel, Tank, Mixer)
  - Status (dropdown: Active, Inactive, Under Maintenance)
  - Last Cleaned Date (date picker)
- Edit existing equipment
- Delete equipment
- Single-server setup (React build served from Express)
- Basic form validation

---

## Technologies Used

- **Frontend:** React, HTML, CSS
- **Backend:** Node.js, Express
- **Data Storage:** JSON file (`backend/data/equipment.json`)

---

## Project Structure

equipment-tracker/
│
├── backend/ # Node.js + Express backend
│ ├── data/ # JSON file for storing equipment
│ │ └── equipment.json
│ ├── routes/ # API routes
│ │ └── equipment.routes.js
│ ├── public/ # React frontend build
│ ├── server.js # Express server
│ └── package.json
│
├── frontend/ # React source code
│ ├── src/
│ │ ├── components/
│ │ │ ├── EquipmentForm.js
│ │ │ └── EquipmentTable.js
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
└── README.md

yaml
Copy code

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/equipment-tracker.git
cd equipment-tracker
2. Install backend dependencies
bash
Copy code
cd backend
npm install
3. Start the backend server (serves frontend too)
bash
Copy code
node server.js
Default server: http://localhost:5000

React build is served from backend/public

4. Optional: Run frontend in development mode
If you want to run React separately for development:

bash
Copy code
cd frontend
npm install
npm start
Frontend runs on http://localhost:3000

Backend API endpoints: http://localhost:5000/api/equipment

API Endpoints
Method	Endpoint	Description
GET	/api/equipment	Get all equipment
POST	/api/equipment	Add new equipment
PUT	/api/equipment/:id	Update equipment by ID
DELETE	/api/equipment/:id	Delete equipment by ID

Assumptions
Data is stored in a JSON file for simplicity

No authentication/login

Basic form validation only

Frontend is served from Express for single-server deployment

Possible Improvements
Replace JSON storage with a database (MySQL, MongoDB, PostgreSQL)

Add search and filter functionality

Implement advanced form validation

Add unit and integration tests

Improve UI/UX with libraries like Bootstrap or Material UI

Add pagination for large equipment lists

How to Contribute
Fork the repository

Create a new branch (git checkout -b feature-name)

Make changes and commit (git commit -m "Add feature")

Push to the branch (git push origin feature-name)

Open a Pull Request

Author
Rakesh R

GitHub: https://github.com/DaalyRakesh/Equipment-tracker



License
This project is for educational and internship submission purposes.
All rights reserved.

yaml
Copy code

---

This README covers everything a reviewer or interviewer would want to see:

- Project overview  
- Features  
- Tech stack  
- Folder structure  
- Installation & run instructions  
- API documentation  
- Assumptions & improvements  

---

If you want, I can also create a **“submission-ready README with screenshots, one-command setup, and single-server instructions”** so it looks **professional and complete for your internship**.  

Do you want me to do that next?
