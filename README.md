# QR Event Management System (MERN Stack)

This project is a MERN stack application that allows users to create an event, generate a QR code, and limit the number of scans (maximum 5 members). Each time the QR code is scanned, the remaining count is displayed, and once the limit is reached, further scans are restricted with a message.

---

## 🚀 Features

- Create event with validation (Event Name, Address, Phone Number, Event Start Time)
- Automatically generate QR code after event creation
- Limit QR code scans to a maximum of 5 members
- Display remaining scan count after each scan
- Show restriction message after scan limit is reached
- Responsive UI built with Tailwind CSS
- Toast notifications for user feedback
- No authentication or login required

---

## 🛠 Tech Stack

**Frontend**
- React (Vite)
- Tailwind CSS
- Axios
- React Router DOM
- react-hot-toast
- qrcode.react

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📂 Project Structure

project-root/
│
├── backend/
│ ├── models/
│ ├── routes/
| ├── controller/ 
│ ├── server.js
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── App.jsx
│ │ └── main.jsx
│ └── package.json


---

## ⚙️ Run Instructions (Important)

### 1️⃣ Clone the Repository
```bash
git clone <your-github-repo-url>
cd <project-folder>

2️⃣ Install Backend Dependencies
cd backend
npm install

4️⃣ Run Backend Server
node server.js
Backend runs on:
http://localhost:5000

5️⃣ Install Frontend Dependencies
Open a new terminal:
cd frontend
npm install

6️⃣ Run Frontend
npm run dev

Frontend runs on:
http://localhost:5173
