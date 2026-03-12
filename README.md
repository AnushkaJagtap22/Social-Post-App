# Social Post App

A simple **React + Node.js + MongoDB** application that allows users to create posts with images and captions. Images are uploaded via the backend and stored, while posts are saved in MongoDB.

---

## 📝 Features

- Create posts with **image + caption**
- View all posts
- Backend handles **file uploads** with `multer`
- Frontend built in **React** using `axios` for API calls
- CORS enabled for cross-origin requests
- Fully asynchronous with **async/await**

---

## 💻 Tech Stack

| Layer         | Technology           |
|---------------|-------------------|
| Frontend      | React, React Router, Axios |
| Backend       | Node.js, Express, Multer, CORS |
| Database      | MongoDB, Mongoose  |
| File Storage  | Local (or cloud via `uploadFile` service) |

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

git clone https://github.com/AnushkaJagtap22/Social-Post-App.git

cd Social-Post-App

cd Backend

npm install

---

## 🔧 Dependencies

### Backend

npm install express mongoose cors multer dotenv

### Frontend

npm install react react-dom react-router-dom axios

---

## ⚡ Usage

Start MongoDB.

Run backend: npx nodemon server.js

Run frontend: npm start

Navigate to frontend and upload an image + caption → post will be saved → redirected to feed.

---

## 👩‍💻 Author

Anushka Jagtap

---

## 📄 License

This project is licensed under the MIT License.
