# 🌍 Wanderlust | Airbnb Clone

**Wanderlust** is a full-stack web application designed to mimic the core functionality of Airbnb. It allows users to list, discover, and review unique accommodations around the world. This project serves as a comprehensive exploration of building robust RESTful APIs, handling complex database relationships, and implementing secure authentication.

---

## 🚀 Features

* **Listing Management:** Full CRUD functionality. Users can create, edit, update, and delete their own travel listings.
* **User Authentication:** Secure signup and login functionality implemented using **Passport.js**.
* **Review System:** Logged-in users can leave ratings and comments on listings to share their experiences.
* **Image Uploads:** Seamless integration with **Cloudinary** for cloud-based image hosting and management.
* **Responsive Design:** A modern, mobile-friendly UI built with **Bootstrap 5** and custom CSS.
* **Error Handling:** Robust custom middleware for handling asynchronous errors and displaying structured error pages.

---

## 🛠️ Tech Stack

* **Frontend:** EJS (Embedded JavaScript), Bootstrap 5, CSS3, JavaScript.
* **Backend:** Node.js, Express.js.
* **Database:** MongoDB (via Mongoose ODM).
* **Authentication:** Passport.js (Local Strategy).
* **Storage:** Cloudinary API.
* **Environment Management:** Dotenv.

---

## 📁 Project Structure

```text
├── init/            # Sample data and database initialization scripts
├── models/          # Mongoose schemas (Listing, Review, User)
├── routes/          # Express routers for modularized routing
├── views/           # EJS templates (Layouts, Includes, Listings, Users)
├── public/          # Static assets (CSS, Client-side JS)
├── utils/           # Custom error handling and wrappers (ExpressError, wrapAsync)
├── middleware.js    # Authentication and authorization logic
├── app.js           # Main application entry point
└── schema.js        # Joi validation schemas





⚙️ Installation & Setup
Follow these steps to get the project running locally:

Clone the repository:

Bash
git clone [https://github.com/yourusername/wanderlust.git](https://github.com/yourusername/wanderlust.git)
cd wanderlust
Install dependencies:

Bash
npm install
Environment Variables:
Create a .env file in the root directory and add your credentials:

Code snippet
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_api_key
CLOUD_API_SECRET=your_api_secret
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
Seed the Database (Optional):

Bash
node init/index.js
Run the application:

Bash
node app.js
The app will be running at http://localhost:8080.
