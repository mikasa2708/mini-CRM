# Mini CRM — Sales Pipeline & Lead Management Portal

A full-stack Customer Relationship Management (CRM) web application built to track sales leads, manage pipeline stages, and visualize conversion analytics through interactive charts.

## Key Features
- **Lead Management:** Create, edit, update, and organize sales leads across pipeline stages.
- **Interactive Analytics:** Visualized lead distribution and pipeline metrics using Recharts.
- **Lead History Tracking:** Maintain complete activity and status history for every lead.
- **Relational Database Integration:** Structured backend storage using SQL (`schema.sql`) and Node.js APIs.

## Tech Stack
- **Frontend:** React, Vite, JavaScript, CSS, Recharts
- **Backend:** Node.js, Express
- **Database:** SQL

## Project Structure
```text
mini-crm/
├── backend/       # Express server, database connection (db.js), and schema.sql
├── frontend/      # React + Vite UI components and styles
└── package.json