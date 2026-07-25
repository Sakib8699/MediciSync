# MediSync
## Medicine & Health Tracking System

MediSync is a modern web-based healthcare management application designed to help users efficiently manage their medicines, track health progress, and stay consistent with daily wellness routines. The platform combines medicine management, health logging, reminders, and a user-friendly dashboard into a single solution.

## Why This Project?
Many people struggle to remember medicine schedules and maintain organized health records. MediSync addresses this challenge by offering a simple digital platform that supports medication adherence and personal health monitoring.

## Key Features
- Secure user authentication and access control
- Medicine management with add, update, and delete functionality
- Health tracking with visual charts and reports
- Automated reminders for medicine schedules
- Personalized dashboard for health overview

## Tech Stack
- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT, bcryptjs
- Scheduling: node-cron

## System Flow Diagram

```mermaid
flowchart TD
    A[User] --> B[Login / Signup]
    B --> C[Dashboard]

    C --> D[Add Medicine]
    C --> E[Add Health Data]

    D --> F[Store Data in Database]
    E --> F

    F --> G[Reminder System]
    F --> H[Charts & Reports]

    G --> I[Health Monitoring]
    H --> I
```

