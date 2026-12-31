# Shop Stock Management System

A full-stack inventory management web application built with **React (Vite)**, **Firebase** (Firestore, Authentication, App Check, Hosting), and **Google Gemini** via the Firebase AI Logic SDK.

## Features
- **Shopkeeper Authentication:** Protected dashboard using Firebase Email/Password sign-in.
- **Real-Time Inventory Sync:** Add, update (`+`/`-`), and delete products synced live with Cloud Firestore.
- **Summary Dashboard & Filtering:** Live cards for Total Products, Low Stock Alerts, and Total Inventory Value (`₹`), plus real-time search by name, category, or supplier and a low-stock filter.
- **AI Inventory Assistant:** Powered by `gemini-3.5-flash-lite` to analyze live stock data, flag low-stock items, and suggest restocking actions.

## Tech Stack
- **Frontend:** React, Vite, CSS
- **Backend & Database:** Firebase Firestore, Firebase Authentication, Firebase App Check, Firebase Hosting
- **AI:** Firebase AI Logic SDK (`gemini-3.5-flash-lite`)

## Run Locally
```bash
npm install
npm run dev
