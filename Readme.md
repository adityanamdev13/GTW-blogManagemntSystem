# GTW-Blog Management System

Guide to setup the project


## Screenshots

| Home Dashboard | Blog Detail Page |
| :---: | :---: |
| ![Home](./screenshots/1.png) | ![Detail](./screenshots/4.png) |

| Login Page | Register Page |
| :---: | :---: |
| ![Login](./screenshots/5.png) | ![Register](./screenshots/2.png) |


---

## Live Demo

If you want to see the application in action, check out the live demo video:
[**Watch Live Demo**](https://drive.google.com/file/d/18Nyw6yrpoWy-SooghFv_sv33ll1KQyO-/view?usp=sharing)

---


##  Getting Started


### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/adityanamdev13/GTW-blogManagemntSystem.git
   cd GTW-blogManagemntSystem
   ```

2. **Server Setup**:
   ```bash
   cd server
   npm install
   ```
   - Create a `.env` file in the `server` directory and add the following:
     ```env
     PORT = 8080
     MONGODB_URI = your_mongodb_connection_string
     DB_NAME = blogdb
     CORS_ORIGIN = http://localhost:5173
     JWT_SECRET = your_super_secret_key
     NODE_ENV = development
     ```
   - Start the server:
     ```bash
     npm run dev
     ```

3. **Client Setup**:
   ```bash
   cd ../client
   npm install
   ```
    - Create a `.env` file in the `client` directory and add the following:
      ```env
      VITE_API_BASE_URL = http://localhost:8080/api
      ```
    - Start the client:
      ```bash
      npm run dev
      ```

