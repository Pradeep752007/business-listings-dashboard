# Business Listings Dashboard

A full-stack application developed for the Honeybee Digital Python Development Intern assignment.

## Overview
This project stores business listings in MySQL, provides REST APIs using FastAPI, and displays analytics through a React dashboard.

## Features
- Bulk insertion of business listings
- MySQL database integration
- Dashboard summary statistics
- City-wise analytics
- Category-wise analytics
- Source-wise analytics
- Paginated business listings
- Interactive charts
- Swagger API documentation

## Technology Stack
- Frontend: React 19, Vite, Axios, Recharts, Lucide React
- Backend: Python, FastAPI, SQLAlchemy, PyMySQL
- Database: MySQL
- Sample data: Faker

## Dataset
The project contains 600 Faker-generated synthetic sample records. These are demonstration records, not verified real-world businesses collected through live scraping.

## Project Structure
- backend/: FastAPI application and database configuration
- frontend/: React dashboard
- scraper/: Sample data generator and insertion script
- database/: MySQL database dump

## Backend Setup
Install dependencies from the project root:

    python -m pip install -r backend/requirements.txt

Create backend/.env with:

    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASSWORD=your_mysql_password
    DB_NAME=business_dashboard

Start the backend:

    cd backend
    python -m uvicorn main:app --reload

API: http://127.0.0.1:8000
Swagger: http://127.0.0.1:8000/docs

## Frontend Setup
Open another terminal:

    cd frontend
    npm install
    npm run dev

Dashboard: http://localhost:5173

## API Endpoints
- GET /
- POST /listings/bulk
- GET /listings
- GET /dashboard/summary
- GET /dashboard/cities
- GET /dashboard/categories
- GET /dashboard/sources

## Database Backup
The MySQL dump is available at database/database_dump.sql.

## Security
Database credentials are stored locally in backend/.env. Do not commit credentials or environment files to version control.
