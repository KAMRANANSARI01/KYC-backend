KYC Management Backend

This is a Node.js backend application for managing KYC (Know Your Customer) information for users. It provides endpoints to manage user accounts, basic information, KYC info, GST info, and warehouse information. Documents are uploaded and stored using Cloudinary.

Project Structure & Functionality

User Table: Stores login credentials and roles (Admin/User).

BasicInfo Table: Contains basic user details like name, email, contact info, etc.

KycInfo Table: Stores KYC details including PAN information and company type.

GstInfo Table: Stores GST details along with uploaded GST documents.

WarehouseInfo Table: Stores warehouse-related information for users.

Config Table: Holds configuration data like company types for the application.

Key Features

Admin User Seeding

On running the backend server, an admin account is automatically created:

Email: admin@example.com

Password: Admin@123

Admin can log in immediately and manage users.

User Management

Admin can create users by filling their basic information.Once created, the user can log in with the credentials provided by the admin.Entries for the user also propagate automatically to basic info, KYC info, GST info, and warehouse info tables.

Document Upload

Documents (PAN/GST) are uploaded to Cloudinary.

Secure Authentication

JWT-based authentication with role-based access (Admin/User).

Database

MySQL database to store all user and KYC-related information.

⚙️ Setup & Installation

1- Clone the repository - 
2-Install dependencies - npm install
