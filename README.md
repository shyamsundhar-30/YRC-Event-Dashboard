# FoodShare – Food Donation & Distribution Platform
**Tagline:** *"Don't Waste Food. Share Happiness."*  
*Developed for College Youth Red Cross (YRC) Social Service Initiative*

---

## 🌟 Overview
**FoodShare** is a full-stack, responsive web application connecting restaurants, hotels, hostels, and individuals having surplus food with NGOs, orphanages, and community shelters. College Youth Red Cross (YRC) student volunteers coordinate safe food pickup, transport, and delivery.

---

## 🚀 Live Localhost URLs

- **Frontend Application:** [http://localhost:5173](http://localhost:5173)
- **Backend API Server:** [http://localhost:5000](http://localhost:5000)
- **API Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🔐 Pre-Seeded Demo Accounts

You can log in immediately with any of the following pre-configured test accounts (Password for all is `demo123` or `admin123` for Admin):

| Role | Name / Organization | Email | Password |
|---|---|---|---|
| **YRC Coordinator / Admin** | Admin YRC | `admin@foodshare.com` | `admin123` |
| **Food Donor** (Restaurant) | Green Leaf Restaurant | `greenleaf@demo.com` | `demo123` |
| **Food Donor** (Hotel) | Grand Hotel Chennai | `grandhotel@demo.com` | `demo123` |
| **Food Donor** (Individual) | Rahul Kumar | `rahul@demo.com` | `demo123` |
| **NGO / Receiver** (Verified) | Hope Foundation | `hopefoundation@demo.com` | `demo123` |
| **NGO / Receiver** (Pending) | Feed India Trust | `feedindia@demo.com` | `demo123` |
| **YRC Volunteer** | Priya Sharma | `priya@demo.com` | `demo123` |
| **YRC Volunteer** | Amit Patel | `amit@demo.com` | `demo123` |
| **YRC Volunteer** | Sneha Reddy | `sneha@demo.com` | `demo123` |

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Tailwind CSS v4, React Router 7, Axios, Recharts, React Icons, React Hot Toast
- **Backend:** Node.js, Express.js, REST API
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT (JSON Web Tokens), bcryptjs password hashing, Role-Based Access Control (RBAC)
- **File Uploads:** Multer for donation photos & delivery verification proof

---

## 🔄 Complete End-to-End Workflow

1. **Donation Creation:** A donor lists surplus food specifying category, servings, safe collection deadline, pickup address, and food safety affirmation.
2. **Browsing & Requesting:** Verified NGOs filter available food donations by category/city and submit requests.
3. **Approval:** The donor or YRC coordinator approves the NGO request.
4. **Volunteer Assignment:** The admin assigns a college YRC volunteer for pickup and delivery.
5. **Collection:** The volunteer marks pickup status as *Collected*.
6. **Delivery & Confirmation:** The volunteer delivers to the NGO, and the NGO confirms receipt with feedback and ratings.
7. **Tracking & Analytics:** All steps update in real time on the vertical tracker timeline and administrative dashboards.
8. Developed and maintained by Shyam Sundhar J.
