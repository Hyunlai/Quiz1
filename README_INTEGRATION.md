# Mr. Mango Frontend — Integration Summary

This project now uses a Django API instead of sample data. The app loads products and details from the backend, and images for newly created products are served from the uploads directory. The cart, ratings, and simple admin tools for adding and deleting products are available.

Run the backend in development and confirm it is listening on http://127.0.0.1:8000.

```powershell
cd backend
py manage.py runserver
```

Run the frontend after installing dependencies.

```powershell
cd frontend
npm install
npm start
```

If images do not appear, refresh the page and confirm the backend is running. If a CORS error appears, ensure the backend allows the frontend origin. If the backend is offline, you can temporarily import data from data.js for testing.

