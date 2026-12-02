<div align="center">

# 🏠 Home Maintenance Request System

**Submit, track, and manage home maintenance requests in one place**

[![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-API-000000?style=for-the-badge&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

</div>

---

## 📖 Description
A full-stack web app that centralizes home service requests such as plumbing, electrical work, cleaning, carpentry, and painting. Customers submit and track requests, and a manager assigns technicians, updates costs and statuses, and monitors progress from a dashboard.

## 🖥️ Screenshots

### 1. Manager Dashboard
![Manager Dashboard](./doc/dashboard.png)

### 2. Request Tracking
![Request Tracking](./doc/track.png)

### 3. Request Filters
![Request Filters](./doc/filter.png)

### 4. Customer Request Form
![Customer Request Form](./doc/memberrequest.png)

### 5. Pending Requests
![Pending Requests](./doc/pendingrequest.png)

## ❗ Problem
Home service requests often arrive through calls and messages, so nobody can see which jobs are pending, who is assigned, or what a job will cost. This system gives every request a unique ID and tracks it from submission to completion.

## 📱 Features
- **Request submission:** customers submit requests with service details and get a unique Request ID
- **Tracking:** look up any request using its Request ID
- **Manager dashboard:** view and manage all requests, with statistics by status and service type
- **Technician assignment:** assign technicians and update estimated costs
- **Status management:** Pending, Assigned, In Progress, Completed, Cancelled
- **Status history:** every status change is recorded for each request
- **Search and filters:** search by Request ID or customer name; filter by service type, status, date, and cost

## 🧠 How It Works
1. A customer submits a request, and the system generates a unique Request ID.
2. The request is saved in MongoDB with its status set to Pending.
3. The customer tracks it with the Request ID.
4. The manager assigns a technician, sets the estimated cost, and updates the status, and each change is appended to the status history.
5. The dashboard summarizes requests by status and service type.

## 🛠️ Tech Stack
| Layer | Technology |
|------|-----------|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Configuration | dotenv |
| API Testing | VS Code REST Client (`requests.http`) |

## 🏗️ Architecture
```
home-maintenance-system/
├── client/    # React + Vite frontend
├── server/    # Express API, routes, controllers, Mongoose models
└── doc/       # Screenshots
```

Request flow: React frontend → Express API (JSON over HTTP) → routes and controllers → Mongoose models → MongoDB Atlas.

## 🗄️ Database Design
- **Database:** `homeMaintenanceDB`
- **Collection:** `maintenancerequests` (one document per request)

| Field | Description |
|---|---|
| `requestId` | Unique, human-readable request ID |
| `customerName`, `contactNumber` | Customer details |
| `serviceType`, `description` | Type of service and the issue |
| `requestDate`, `preferredDate` | Creation date and the customer's preferred date |
| `estimatedCost`, `technician` | Set by the manager |
| `status` | Current request status |
| `statusHistory` | Embedded array of status changes with timestamps and notes |
| `createdAt`, `updatedAt` | Mongoose timestamps |

Status history is embedded in its parent request, so a request and its history stay together. A new entry is appended with `$push` whenever the status changes.

## 🔌 API Endpoints
Mounted under `/api/requests`:

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/requests` | Create a request |
| `GET` | `/api/requests` | Retrieve requests |
| `GET` | `/api/requests/:requestId` | Retrieve one request by Request ID |
| `PATCH` | `/api/requests/:requestId` | Update a request |
| `DELETE` | `/api/requests/:requestId` | Delete a request |

## 🔎 MongoDB Operations
- **CRUD:** `create()`, `insertMany()`, `find()`, `findOne()`, `findOneAndDelete()`, `deleteMany()`
- **Update operators:** `$set`, `$inc`, `$push`
- **Filter operators:** `$or`, `$and`, `$in`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`
- **Result shaping:** `sort()`, `select()`, `limit()`
- **Aggregation:** `$group` and `$sum` for dashboard counts by status and service type

## 🎓 Course Project
Database Management Systems Mini Project, Goa College of Engineering.

## 🚀 Getting Started

### Prerequisites
- Node.js and npm
- MongoDB Atlas cluster or a local MongoDB instance
- Git

### Setup
```bash
git clone <repo-url>
cd home-maintenance-system

# Backend
cd server
npm install
npm run dev
```

In a second terminal:
```bash
# Frontend
cd client
npm install
npm run dev
```
The API runs at `http://localhost:5000`, and Vite prints the frontend URL (usually `http://localhost:5173`).

To test the API, open `requests.http` in VS Code with the REST Client extension and use **Send Request** above each call.

### Environment Variables
Create a `.env` file inside `server/`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
Keep `.env` out of Git (add it to `.gitignore`), never put the connection string in frontend code, and limit MongoDB Atlas Network Access to the IPs that need it.

## 📄 License
MIT

---

## 👨‍💻 Author

**Rahul Walawalkar**

GitHub: [@raahu1l](https://github.com/raahu1l)

Developed with curiosity, continuous learning, and the assistance of AI tools throughout implementation and debugging.

Thanks for stopping by! I hope you enjoy exploring this project as much as I enjoyed building it.

⭐ If you like this project or find it useful, consider giving it a star!
